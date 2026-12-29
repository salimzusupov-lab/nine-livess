// Server side of the AI checks, run by Vercel at /api/ai.
// The key lives only in the ANTHROPIC_API_KEY environment variable. The browser sends answers, never prompts,
// so nobody can use this address as a free general-purpose Claude.
import Anthropic from '@anthropic-ai/sdk';
import '../js/prompts.js';

export const config = { maxDuration: 300 };

const PER_HOUR = 20; // per visitor; a first barrier only, because each server instance counts separately
const seen = new Map();

const str = (x, max) => typeof x === 'string' && x.length <= max;
const CHECK = {
  writing: d => typeof d.one === 'boolean' && str(d.prompt, 2000) && str(d.text, 8000) && d.text.trim() !== '' && (d.chart == null || JSON.stringify(d.chart).length <= 4000),
  speaking: d => Array.isArray(d.items) && d.items.length > 0 && d.items.length <= 20 && d.items.every(q => q && [1, 2, 3].includes(q.part) && str(q.q, 400) && str(q.a, 3000)),
  part: d => ['R', 'L'].includes(d.sk) && str(d.topic, 80) && ['5', '6', '7', '8'].includes(d.level),
};
const fail = (status, code) => Response.json({ code }, { status });

function tooMany(ip) {
  const now = Date.now(), list = (seen.get(ip) || []).filter(t => now - t < 36e5);
  if (list.length >= PER_HOUR) return true;
  if (seen.size > 5000) seen.clear();
  seen.set(ip, [...list, now]);
  return false;
}

// The page asks this first, to know whether to show the AI buttons.
export function GET() {
  return Response.json({ ai: !!process.env.ANTHROPIC_API_KEY }, { headers: { 'Cache-Control': 'no-store' } });
}

export async function POST(req) {
  if (!process.env.ANTHROPIC_API_KEY) return fail(503, 'not_granted');
  let from = ''; try { from = new URL(req.headers.get('origin')).host; } catch { }
  if (!from || from !== req.headers.get('host')) return fail(403, 'forbidden');

  let body; try { body = JSON.parse(await req.text()); } catch { return fail(400, 'bad_request'); }
  const { kind, data } = body || {};
  if (!Object.hasOwn(CHECK, kind) || !data || !CHECK[kind](data)) return fail(400, 'bad_request');
  if (tooMany(req.headers.get('x-real-ip') || 'unknown')) return fail(429, 'rate_limited');

  try {
    const client = new Anthropic();
    const msg = await client.beta.messages.stream({
      model: process.env.AI_MODEL || 'claude-opus-5-6',
      max_tokens: 16000,
      output_config: { effort: 'medium' },
      betas: ['server-side-fallback-2026-07-01'],
      fallbacks: 'default', // if a safety filter declines by mistake, another model answers
      messages: [{ role: 'user', content: PROMPTS[kind](data) }],
    }).finalMessage();
    if (msg.stop_reason !== 'end_turn') { console.error('AI stopped:', msg.stop_reason); return fail(502, 'failed'); }
    return Response.json({ text: msg.content.filter(b => b.type === 'text').map(b => b.text).join('') });
  } catch (x) {
    if (x instanceof Anthropic.AuthenticationError) { console.error('ANTHROPIC_API_KEY is not accepted'); return fail(503, 'not_granted'); }
    if (x instanceof Anthropic.RateLimitError) { console.error('Claude API rate limit'); return fail(429, 'rate_limited'); }
    if (x instanceof Anthropic.APIError) { console.error('Claude API error', x.status, x.message); return fail(502, 'failed'); }
    console.error(x); return fail(500, 'failed');
  }
}
