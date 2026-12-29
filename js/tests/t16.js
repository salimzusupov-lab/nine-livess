addTest(16, {
  L: [
    { title: 'Joining an evening class', topic: 'Разговор на стойке', intro: 'You will hear a conversation between a woman at a college and a man who wants to join an evening class.', who: { Clerk: 'a', Man: 'r' },
      script: `Clerk: Good evening. Can I help you?
Man: Yes, please. I’d like to join an evening class. I’ve been looking at photography and pottery.
Clerk: Photography’s full, I’m sorry to say. There are still places in pottery.
Man: Then it’ll have to be pottery. I did a bit of it at school, and I loved it.
Clerk: Lovely. I’ll fill in the form for you. What’s your name?
Man: Ivor Penrose. P, E, N, R, O, S, E.
Clerk: And your postcode?
Man: It’s T, R, 7, 4, B, K.
Clerk: T, R, 7, 4, B, K. Thank you. The beginners’ class is on Mondays from seven to nine.
Man: I’m a bus driver, and I sometimes work on Monday evenings. Is there another day?
Clerk: There’s a class on Wednesdays, but that one’s in the afternoon.
Man: Wednesday afternoon would be ideal. That’s my day off.
Clerk: Good, Wednesday then. It’s from two to four, in room 16. That’s in the art building, not here.
Man: Room 16. And how long’s the course?
Clerk: Ten weeks. We have a week’s holiday in the middle.
Man: How much does it cost?
Clerk: It’s ninety-five pounds. There’s a reduction if you’re a student or over sixty.
Man: Neither, I’m afraid.
Clerk: Then it’s ninety-five. On top of that you pay for your clay. It’s about four pounds a bag, and you’ll use two or three.
Man: That’s all right. What should I wear?
Clerk: Something old. And you’ll need to bring a towel. Everything else is there.
Man: What will we make?
Clerk: You begin with a simple bowl, and by the end most people have made a teapot.
Man: A teapot! My wife will be impressed. Who teaches it?
Clerk: Mrs Rossi. R, O, double S, I. She’s got her own studio, and she’s taught here for years.
Man: Great. Can I leave my things here between classes?
Clerk: Yes, everybody has a shelf. And there’s an exhibition of students’ work in June. It’s in the town library this year.
Man: I’m not sure mine will be good enough for that!
Clerk: You’d be surprised. Now, how would you like to pay?
Man: By card. And could I have a receipt? I think my employer pays half.
Clerk: Of course. Here you are. The first class is next week, on the fifth of February.
Man: Thanks very much. Is there somewhere to get a cup of tea?
Clerk: There’s a café in the basement. It closes at eight, though, so you’d better hurry.`,
      g: [['gap', 'Form completion', 'Evening class: registration', 'ONE WORD AND/OR A NUMBER', ['Course: {pottery}', 'Name: Ivor {Penrose}', 'Job: {bus} driver', 'Day: {Wednesday|Wednesdays}, 2–4 p.m.', 'Room: {16|sixteen}, in the art building', 'Price: £{95}', 'Extra cost: {clay}', 'Bring: a {towel}', 'Teacher: Mrs {Rossi}', 'Students’ work will be shown in June in the town {library}'],
        ['На фотографию мест нет: «Then it’ll have to be pottery».', 'P-E-N-R-O-S-E.', '«I’m a bus driver».', 'По понедельникам он иногда работает, а среда выходной.', '«in room 16».', '«It’s ninety-five pounds». Скидка ему не положена.', '«On top of that you pay for your clay».', '«you’ll need to bring a towel».', 'R-O-S-S-I.', '«It’s in the town library this year».']]] },
    { title: 'A visit to an island', topic: 'Инструктаж', intro: 'You will hear a warden talking to a group of people who have just arrived on an island.', who: { Warden: 'g' },
      script: `Good morning, and well done for getting here! It can be a rough crossing. My name’s Fergus, and I’m the warden on the island of Skerrin. I’ll keep this short, because I know you’ve only got four hours before the boat goes back.
People lived here until 1931. There were never more than about a hundred of them, and they lived on fish, sheep and sea birds. You’ll often read that they were forced to leave by the government. In fact they asked to go. There’d been a very hard winter, most of the young people had already left, and there was no doctor. I think that was the main thing.
Today only two people live here, my wife and me, and even we go home from November to March. We look after the birds. In May and June there are about ninety thousand puffins on this island, which is why you’ve all come, I suppose. They make their nests in holes under the ground. So please, please stay on the paths. If you step off, you might put your foot through somebody’s roof.
Puffins aren’t afraid of people, and if you sit down quietly they may come quite close. Please don’t offer them your sandwiches. There’s another bird here, the skua, which is less friendly. If you go too near its nest, it’ll fly straight at your head. The best thing is to hold a stick up in the air, because it always goes for the highest point. You’ll find some sticks in a box by the gate.
There’s no shop here, but we do sell postcards, and you can post them on the island. They’ll have a special stamp on them. It takes about two weeks for them to arrive. The water in the tap by my house is safe to drink. There’s no signal for your phones, except sometimes at the top of the hill.
And please don’t miss the boat. If the weather changes, I’ll ring the bell, and that means that everybody has to come back at once, whatever the time is.
Now, a few places on the map. We’re at the landing place, at the bottom, in the middle. In the centre of the island is the hill.
The old village is on the west side. Follow the path to the left, and you’ll find it halfway up the coast.
The puffins are everywhere, but the best place to watch them is the cliff at the northern end, in the middle, directly behind the hill.
The lighthouse is on the north-east corner, at the top right. It’s a long walk, but the view’s wonderful.
There’s a beach where you can often see seals. It’s in the corner to the left of the landing place, at the bottom of the map.
And our house is between here and the hill. You’ll see the smoke. Knock on the door if you need anything.`,
      g: [['mc', [
        ['Why did people leave the island in 1931?', ['The government made them go.', 'Life there had become too difficult.', 'There was no more fish.'], 'B', '«In fact they asked to go»: тяжёлая зима, молодёжь уехала, врача нет.'],
        ['Why must visitors stay on the paths?', ['to protect the birds’ nests', 'to avoid getting lost', 'to keep away from the cliffs'], 'A', '«They make their nests in holes under the ground».'],
        ['How can visitors protect themselves from the skua?', ['by sitting down quietly', 'by carrying a stick above their heads', 'by giving it some food'], 'B', '«hold a stick up in the air, because it always goes for the highest point».'],
        ['What can visitors do on the island?', ['send a postcard', 'buy lunch', 'use their phones anywhere'], 'A', '«we do sell postcards, and you can post them on the island».'],
        ['What does it mean when the bell rings?', ['Lunch is ready.', 'There has been an accident.', 'Everyone must return to the boat.'], 'C', '«that means that everybody has to come back at once».']]],
        ['map', 'Hill', [['old village', 'D', '«on the west side… halfway up the coast».'], ['best place to see puffins', 'B', '«at the northern end, in the middle, directly behind the hill».'], ['lighthouse', 'C', '«on the north-east corner, at the top right».'], ['seals', 'F', '«in the corner to the left of the landing place, at the bottom of the map».'], ['warden’s house', 'G', '«between here and the hill».']]]] },
    { title: 'A study of shopping habits', topic: 'Студент и преподаватель', intro: 'You will hear a business student called Dylan discussing a survey with his supervisor, Dr Mbeki.', who: { Mbeki: 'b', Dylan: 'g' },
      script: `Mbeki: Hello, Dylan. Come and sit down. How’s your survey of shoppers going?
Dylan: Not as well as I’d hoped, Dr Mbeki. I stood outside the supermarket for two days, and only thirty-one people talked to me.
Mbeki: That’s hard work, isn’t it? What went wrong, do you think?
Dylan: I thought at first that it was the weather. But I think it was my clothes. I was wearing a suit, and people must have thought that I was selling something.
Mbeki: Ha! Very likely. Wear your university sweater next time. How long were your questions?
Dylan: It took about ten minutes.
Mbeki: Nobody with a bag of frozen food is going to stop for ten minutes. Get it down to three.
Dylan: OK. But I don’t know which questions to cut.
Mbeki: Let’s look at them together. First of all, you ask people their age.
Dylan: I need that, don’t I? I want to compare young and old.
Mbeki: You do, but don’t begin with it. People find it rude. Put it at the very end.
Dylan: Fine. Then there’s the question about income.
Mbeki: Take it out. Hardly anybody will tell you the truth, and you don’t use it in your analysis.
Dylan: Right. Question three. How often do you shop here?
Mbeki: That’s fine, but you’ve let them write anything they like. Give them four or five answers to choose from. It’ll be much easier to count.
Dylan: I see. And question four, about using their own bags?
Mbeki: Do you use your own bags in order to help the environment? Who’s going to say no to that? You’re telling them what you want to hear.
Dylan: Oh yes. I should just ask why they do it.
Mbeki: Exactly. Ask it in a neutral way. And the last one, about the self-service tills. I like that one very much. It’s short, it’s clear, and it’s about something that people have strong feelings about.
Dylan: So I can keep it as it is?
Mbeki: Yes. In fact I’d begin with it. It’ll get them talking.
Dylan: Good idea. How many people do I need altogether?
Mbeki: For what you want to do, a hundred and fifty would be enough.
Dylan: That’s a lot of standing in the cold.
Mbeki: You could go on different days. At the moment you’ve only got people who shop on a Tuesday morning. Where are the people with jobs?
Dylan: I hadn’t thought of that. So I should go in the evening as well, and at the weekend.
Mbeki: Yes. And ask the manager if you can stand inside. They’re usually quite happy, if they can see your results afterwards.
Dylan: That would be warmer!
Mbeki: Now, when’s your first chapter coming?
Dylan: I was going to finish the survey first.
Mbeki: Don’t wait. Write up what other people have found while you’re collecting your own answers. Let me have it by the end of the month.
Dylan: All right. Thank you, Dr Mbeki.`,
      g: [['mc', [
        ['What does Dylan think put people off?', ['the weather', 'his appearance', 'the place where he stood'], 'B', '«I think it was my clothes. I was wearing a suit».'],
        ['What is the problem with the people he has spoken to so far?', ['They were all of the same age.', 'They all shopped at the same time of the week.', 'They did not tell the truth.'], 'B', '«you’ve only got people who shop on a Tuesday morning».'],
        ['What does Dr Mbeki advise Dylan to do about his first chapter?', ['write it at the same time as the survey', 'write it after the survey', 'make it shorter'], 'A', '«Write up what other people have found while you’re collecting your own answers».']]],
        ['match', 'Matching', 'What should Dylan do with each question in his survey? Choose the correct answer, A–G.', 'Changes', ['make it less likely to influence the answer', 'remove it', 'explain it more clearly', 'move it to the end', 'use it at the beginning', 'offer a choice of answers', 'ask it twice'], [['age', 'D', '«Put it at the very end».'], ['income', 'B', '«Take it out».'], ['how often people shop', 'F', '«Give them four or five answers to choose from».'], ['using their own bags', 'A', '«Ask it in a neutral way».'], ['self-service tills', 'E', '«In fact I’d begin with it».']]],
        ['two', 'Which TWO other things does Dr Mbeki suggest?', ['offering people a small present', 'asking permission to work inside the shop', 'interviewing the manager', 'making the survey shorter', 'working with another student'], 'BD', '«ask the manager if you can stand inside» и «Get it down to three».']] },
    { title: 'Beavers', topic: 'Лекция', intro: 'You will hear part of a lecture about beavers and their effect on the landscape.', who: { Lecturer: 'b' },
      script: `Good afternoon. I’m going to talk today about an animal that changes the landscape more than any other, except for us, and that’s the beaver.
There are two kinds, one in North America and one in Europe and Asia. They look almost the same. A beaver’s front teeth never stop growing, and they’re orange, because they contain iron, which makes them hard enough to cut down a tree. A single animal can bring down a tree fifteen centimetres thick in less than an hour.
Why do they build dams? It’s a matter of safety. On land a beaver’s slow and clumsy, but in the water hardly anything can catch it. So it makes a pond, and in the middle of the pond it builds a house of sticks and mud, called a lodge, with a door that’s under water. The longest dam in the world is in Alberta, in Canada. It’s about eight hundred and fifty metres long, and nobody knew that it existed until 2007, when a scientist noticed it on a picture taken by a satellite.
At one time there were tens of millions of beavers. What nearly finished them was fashion. From the sixteenth to the nineteenth century every gentleman in Europe wanted a hat made from beaver fur. By 1900 there were only about twelve hundred left in the whole of Europe and Asia. When the fashion changed, and hats began to be made of silk, it probably saved them.
Since then people have been putting them back, sometimes in rather strange ways. In 1948 the state of Idaho wanted to move some beavers to a valley in the mountains that had no roads. So they put them in wooden boxes and dropped them from a plane, by parachute. Seventy-six animals made the journey, and all but one of them landed safely.
And what do they do when they arrive? They slow the water down. That matters in several ways. After heavy rain, a series of beaver ponds holds the water back, so there’s less flooding further down the river. In a dry summer the opposite happens. The ponds go on releasing water when other streams have dried up. The mud that settles in them traps chemicals from farms, so the water that comes out is cleaner. And they create a home for frogs, insects, fish and birds.
More recently, researchers have noticed something else. When they looked at pictures of forests in the west of the United States after big fires, everything was black, except for bright green strips along the streams where beavers lived. The ground there was simply too wet to burn. And other animals had used these places as a shelter.
So is everybody pleased? No. Beavers cut down fruit trees, and they flood fields and roads. For a farmer that can be expensive. But there are some quite simple answers. You can protect a tree by putting wire round it. And if a pond gets too big, you can push a pipe through the dam, so that the level goes down and the beavers don’t notice. In Bavaria, in Germany, there are volunteers who visit farmers and give them advice, and there’s a fund that pays for damage.
I think the interesting question is really about us. We’ve spent centuries making our rivers straight, tidy and fast. Beavers make them slow and messy again. Learning to live with them means learning to accept a bit of mess, and in my experience that’s harder than building a dam.`,
      g: [['gap', 'Note completion', 'Beavers', 'ONE WORD ONLY', ['# The animal', 'Its teeth are orange because they contain {iron}', 'It builds dams for its own {safety}', 'The longest dam was discovered with the help of a {satellite}', '# History', 'Beavers were hunted because their fur was used for {hats}', 'In 1948 some were dropped from a plane by {parachute}', '# Benefits', 'Ponds reduce {flooding|floods} after heavy rain', 'Mud in the ponds holds {chemicals} from farms', 'Wet areas near streams are not destroyed by {fires|fire}', '# Problems and solutions', '{Wire} can be used to protect trees', 'The level of a pond can be lowered by means of a {pipe}'],
        ['«they’re orange, because they contain iron».', '«Why do they build dams? It’s a matter of safety».', '«a picture taken by a satellite».', '«every gentleman in Europe wanted a hat made from beaver fur».', '«dropped them from a plane, by parachute».', '«so there’s less flooding further down the river».', '«traps chemicals from farms».', '«after big fires, everything was black, except for bright green strips… too wet to burn».', '«You can protect a tree by putting wire round it».', '«you can push a pipe through the dam».']]] },
  ],
  R: [
    { title: 'A Wire Across the Ocean', topic: 'История связи',
      text: `In the summer of 1857 a message could be sent by telegraph from London to Constantinople in a matter of hours, but news from New York still took about ten days to arrive, for it had to come by ship. An American paper merchant, Cyrus Field, was determined to change this. He knew nothing about electricity. He did, however, have a large fortune, having retired at the age of thirty-three, and a remarkable gift for persuading others to part with theirs.

A few underwater cables had already been laid. The first, between England and France in 1850, had lasted for only a day. A French fisherman had caught it in his net and cut off a piece, believing, it was said, that he had found a new kind of seaweed. The problem of insulation had been solved by means of gutta-percha, the hardened juice of a Malayan tree, which could be moulded when warm and did not decay in sea water. But no cable had ever been laid across more than a few hundred kilometres. The Atlantic between Ireland and Newfoundland was over three thousand kilometres wide and in places more than three kilometres deep.

Three attempts failed when the cable broke. On the fourth, in August 1858, it held. Queen Victoria exchanged greetings with President Buchanan. Her message, of ninety-eight words, took sixteen hours to transmit, because the signal was so faint and blurred. New York celebrated with fireworks, which set fire to the roof of the City Hall. Then the cable began to fail, and after about three weeks it was silent.

The blame was laid chiefly on the company’s electrician, a former surgeon named Wildman Whitehouse, who had tried to force the signals through by using two thousand volts. William Thomson, a professor at Glasgow who later became Lord Kelvin, had argued from the beginning that he was mistaken. What was needed, Thomson said, was a thicker cable, weak currents and a very sensitive instrument for detecting them. He had designed one, in which a tiny mirror moved a spot of light along a scale. A public inquiry supported him, and in the course of it engineers agreed for the first time on standard units for electrical measurement. The failure of 1858 has been called the most useful in the history of the science.

The American Civil War delayed the next attempt until 1865. The new cable weighed nearly twice as much per kilometre as the old one, and there was only one ship in the world large enough to carry the whole of it. This was the Great Eastern, designed by Isambard Kingdom Brunel to take four thousand passengers to Australia. As a passenger ship she had been a disaster. As a cable layer she was perfect. Even so, the cable snapped after two thirds of the distance and vanished into the depths. In the following year she tried again and on 27 July 1866 the end was brought ashore in the Newfoundland village of Heart’s Content. The ship then went back, searched the ocean floor with hooks for more than two weeks, found the cable that had been lost the year before and completed that one as well.

The effects were felt at once, though not by everyone. In the beginning it cost twenty pounds, about half a year’s wages for a working man, to send a message of twenty words, so that the line was used mainly by governments, newspapers and merchants. Prices of cotton in Liverpool and New York, which had often been far apart, moved closer together, since a dealer could now learn within a day what was being paid on the other side. By 1902 the cables ran right round the world.

It is often imagined that all this belongs to the past, and that messages today travel by satellite. In fact more than ninety-five per cent of the data that passes between continents goes through cables on the sea bed. There are over five hundred of them, made of glass fibres and in the deep ocean no thicker than a garden hose. About a hundred and fifty times a year one of them is broken, nearly always by a ship’s anchor or a fishing net and hardly ever, in spite of many newspaper stories, by a shark. The repair is carried out much as it was in 1866. A ship sails to the place, lowers a hook and feels about in the dark.`,
      g: [['tf', [
        ['Cyrus Field was an expert in electricity.', 'F', '«He knew nothing about electricity».'],
        ['The first cable between England and France was damaged by a fisherman.', 'T', '«A French fisherman had caught it in his net and cut off a piece».'],
        ['The Queen’s message of 1858 arrived in a few minutes.', 'F', '«took sixteen hours to transmit».'],
        ['Whitehouse was dismissed and went back to work as a surgeon.', 'N', 'Сказано, что раньше он был хирургом, а что стало потом, неизвестно.'],
        ['The Great Eastern was built to lay cables.', 'F', '«designed… to take four thousand passengers to Australia».'],
        ['At first only the rich could afford to send messages by cable.', 'T', '20 фунтов это примерно полугодовая зарплата рабочего.'],
        ['Most international data is now sent by satellite.', 'F', '«more than ninety-five per cent… goes through cables on the sea bed».']]],
        ['gap', 'Note completion', 'The Atlantic cable', 'ONE WORD ONLY', ['Insulation: the hardened juice of a {tree}', 'Thomson’s instrument used a small {mirror} and a spot of light', 'The inquiry led to standard {units} of measurement', '1866: the ship recovered the lost cable by means of {hooks}', 'Effect on trade: differences in the price of {cotton} became smaller', 'Modern cables are usually broken by fishing nets or an {anchor}'],
          ['«gutta-percha, the hardened juice of a Malayan tree».', '«a tiny mirror moved a spot of light along a scale».', '«agreed for the first time on standard units».', '«searched the ocean floor with hooks».', '«Prices of cotton in Liverpool and New York… moved closer together».', '«nearly always by a ship’s anchor or a fishing net».']]] },
    { title: 'Dinosaurs in Feathers', topic: 'Палеонтология',
      text: `A| In August 1996 a farmer in Liaoning, in the north-east of China, split open a piece of rock and found the skeleton of a small animal about the size of a chicken. It was plainly a dinosaur, with sharp teeth and a long tail. But along its back ran a dark fringe of something like down. When a photograph was passed round at a conference in New York that autumn, it caused more excitement than any of the lectures. John Ostrom, who was sixty-eight, is said to have had to sit down.

B| He had reason to be moved. In the 1860s Thomas Huxley had pointed out how closely the skeleton of the earliest known bird, Archaeopteryx, resembled that of a small dinosaur, but the idea had later been abandoned. Ostrom revived it. In 1964 he had discovered Deinonychus, a fast and lightly built hunter whose wrist was made in the same way as a bird’s. He argued that birds were descended from animals of this kind. For decades many of his colleagues had doubted it, chiefly because no one had ever found a dinosaur with feathers.

C| The Chinese animal was named Sinosauropteryx, and it was only the first of many. The rocks of Liaoning were formed about 125 million years ago from fine volcanic ash that had fallen into quiet lakes, and they preserve details that are normally lost, such as skin, the contents of stomachs and even insects’ wings. Dozens of feathered species have since been described. One of them, Yutyrannus, was nine metres long and a relative of Tyrannosaurus. Another, Microraptor, was no bigger than a crow and had long feathers on its legs as well as its arms, so that it seems to have glided on four wings.

D| Most of these animals could not possibly have flown, and that raises a question. What were the feathers for? The earliest were simple threads, like hair, which would have kept a small and active animal warm. Later ones were broader and were found on the arms and tail. They may have been used for covering eggs, as birds do. Several fossils show dinosaurs sitting on their nests with their arms spread out. Others were probably for show. Flight came last, and made use of something that had developed for different reasons.

E| For a long time textbooks informed their readers that we should never know what colour dinosaurs were. In 2010 two teams proved them wrong. Feathers get their colour partly from tiny bodies called melanosomes, and these can survive in stone. Round ones produce shades of reddish brown and long ones black. By comparing the fossils with the feathers of living birds, scientists worked out that Sinosauropteryx had been ginger, with a striped tail. Microraptor had a black shine, like a starling.

F| Such discoveries are worth a great deal of money, and that has caused difficulties. Farmers in the region can earn more from one good fossil than from years of growing maize, and some specimens are improved before they are sold. In 1999 the magazine National Geographic announced a missing link between dinosaurs and birds which turned out to have been glued together from the remains of at least two different animals. The magazine had to apologise. More recently, pieces of amber from northern Myanmar, one of which contained the feathered tail of a baby dinosaur, complete with an ant, have raised a harder question, since their sale has helped to pay for a war.

G| Not every dinosaur had feathers. Many of the largest had scales, as impressions of their skin show, and an elephant-sized animal has more need to lose heat than to keep it. But the general conclusion is no longer seriously disputed. The dinosaurs did not all die out sixty-six million years ago. One branch survived, and there are about eleven thousand species of it alive today, considerably more than there are of mammals. Anyone who doubts it need only look closely at the foot of a chicken, or into the eye of one.`,
      g: [['head', ['Problems caused by the trade in fossils', 'Living dinosaurs', 'A discovery that shocked an expert', 'How feathers can be used to date rocks', 'An old idea brought back to life', 'Evidence of colour', 'A place that preserved fine details', 'Possible purposes of early feathers', 'Why the dinosaurs died out'], [['A', 'iii', 'Острому, по рассказам, пришлось сесть.'], ['B', 'v', '«the idea had later been abandoned. Ostrom revived it».'], ['C', 'vii', 'Породы Ляонина сохранили кожу, желудки, крылья насекомых.'], ['D', 'viii', '«What were the feathers for?».'], ['E', 'vi', 'Меланосомы: рыжий динозавр с полосатым хвостом.'], ['F', 'i', 'Подделки и продажа янтаря.'], ['G', 'ii', '«One branch survived», это птицы.']]],
        ['match', 'Matching features', 'Match each statement with the correct animal, A–E.', 'Animals', ['Archaeopteryx', 'Deinonychus', 'Sinosauropteryx', 'Yutyrannus', 'Microraptor'], [['It had a tail with stripes.', 'C', '«had been ginger, with a striped tail».'], ['It probably moved through the air using both its arms and its legs.', 'E', '«it seems to have glided on four wings».'], ['It had a wrist like that of a bird.', 'B', '«whose wrist was made in the same way as a bird’s».']]],
        ['gap', 'Sentence completion', '', 'ONE WORD ONLY', ['Simple early feathers probably kept small dinosaurs {warm}.', 'The fossil announced by a magazine in 1999 had been {glued} together from different animals.', 'Many of the biggest dinosaurs were covered in {scales}.'], ['«would have kept a small and active animal warm».', '«turned out to have been glued together from the remains of at least two different animals».', '«Many of the largest had scales».']]] },
    { title: 'Are Two Thousand Heads Better Than One?', topic: 'Психология групп',
      text: `In 1906 the English scientist Francis Galton, then aged eighty-four, visited a country fair in Plymouth. An ox was on show, and for sixpence visitors could guess what it would weigh after it had been slaughtered and prepared. Galton, who had a low opinion of the intelligence of ordinary people, borrowed the tickets when the competition was over. There were 787 that he could read. He was expecting to demonstrate the foolishness of the public. The middle guess was 1,207 pounds and the true weight 1,198, an error of less than one per cent. The crowd had done better than nearly all of its members, among them, no doubt, several butchers. Galton was honest enough to publish the result.

The explanation is not mysterious. Each guess contains a little knowledge and a certain amount of error. If some people guess too high and others too low, the errors cancel out, and the knowledge remains. The effect has been demonstrated many times since, with jars of sweets, the number of jelly beans or the date of a historical event. In 2004 the journalist James Surowiecki made it famous in a book called The Wisdom of Crowds. Companies began to ask their employees to predict sales, and it became fashionable to say that the many were always wiser than the few.

Surowiecki himself had been more careful than some of his readers. A crowd is wise, he pointed out, only if certain conditions are met. Its members must have different information, and they must make up their minds independently. It is the second condition that is so easily destroyed. In 2011 a group of Swiss researchers asked students questions such as how many murders had been committed in their country in a given year. When the students answered alone, the average was good. When they were told what others had said and were permitted to change their answers, the guesses drew closer to one another but not to the truth. Worse, the students became more confident.

Anyone who has sat through a meeting will recognise this. The senior person speaks first, somebody agrees, and those who had doubts begin to wonder whether they have missed something. Nobody is lying. But ten people have in effect cast a single vote. The remedy is so simple that I am always astonished by how rarely it is used. Let everybody write down an opinion before anyone opens his mouth. It takes two minutes, costs nothing and is, I have found, greatly disliked by senior people.

There is a further complication, which is that a crowd can only average the knowledge it possesses. If nobody has any, there is nothing to average. Ask a thousand people for the population of a town of which none of them has heard, and the result will be a precise and worthless number. If, on the other hand, everybody shares the same false belief, the errors do not cancel out but add up. That is what happens when the price of houses or shares rises month after month. The crowd at the fair had looked at the ox. The crowd in a financial panic is looking only at itself.

Is it better, then, to rely on experts? The American psychologist Philip Tetlock spent twenty years collecting some twenty-eight thousand predictions from people whose profession it was to comment on politics and economics. On average they did scarcely better than chance, and the most famous were among the worst. In a later project, however, he found that a small number of ordinary volunteers were consistently good. They were not geniuses. They were curious, comfortable with numbers and, above all, willing to change their minds. When a few such people were put into a team, and encouraged to argue with one another politely, they did better still. This is perhaps the most hopeful result of all, since it suggests that discussion need not make a group stupid. It depends on whether its members want to be right or merely to agree.

One curious experiment suggests that it is possible to be a crowd all by oneself. Edward Vul and Harold Pashler asked people a set of factual questions and then, without warning, asked them the same questions again. The average of a person’s two answers was more accurate than either, and the improvement was greater if three weeks had passed. The advice to sleep on a difficult decision turns out to be sound statistics. We have more than one opinion inside us, and it is worth giving the second one time to speak.`,
      g: [['mc', [
        ['Why did Galton examine the tickets from the fair?', ['He wanted to win the competition.', 'He wanted to show how little ordinary people knew.', 'He had been asked to by the organisers.', 'He was studying farm animals.'], 'B', '«He was expecting to demonstrate the foolishness of the public».'],
        ['What does the writer say about Surowiecki’s book?', ['Some people ignored its warnings.', 'It was wrong about independence.', 'It was written for companies.', 'It repeated Galton’s mistakes.'], 'A', '«Surowiecki himself had been more careful than some of his readers».'],
        ['What happened when the students were told about other people’s answers?', ['Their answers became more accurate.', 'They refused to change their minds.', 'They felt more certain without being more correct.', 'They became less interested.'], 'C', '«the guesses drew closer to one another but not to the truth. Worse, the students became more confident».'],
        ['What does the experiment by Vul and Pashler suggest?', ['It is useful to ask ourselves the same question twice.', 'First answers are usually the best.', 'People forget facts within three weeks.', 'Groups are better than individuals.'], 'A', '«The average of a person’s two answers was more accurate than either».']]],
        ['yn', [
          ['Writing down opinions before a discussion is a good idea.', 'Y', '«The remedy is so simple…» автор прямо советует это.'],
          ['A large crowd always gives a useful answer.', 'X', 'Если никто ничего не знает, получится «a precise and worthless number».'],
          ['Famous commentators were particularly good at making predictions.', 'X', '«the most famous were among the worst».'],
          ['Good forecasters are usually highly paid.', 'N', 'О доходах хороших предсказателей не сказано.'],
          ['Discussion always reduces the quality of a group’s decisions.', 'X', '«discussion need not make a group stupid».']]],
        ['gap', 'Summary completion', 'When crowds are wise', 'ONE WORD ONLY', ['In a crowd, the {errors} made by individuals tend to cancel each other out, so that the {knowledge} remains. This works only if people have different {information} and make their decisions {independently}. It does not work in a financial {panic}, when people simply watch each other.'], ['«the errors cancel out, and the knowledge remains».', '«and the knowledge remains».', '«Its members must have different information».', '«they must make up their minds independently».', '«The crowd in a financial panic is looking only at itself».']]] },
  ],
  w1: { name: 'Покупки в интернете (столбцы)', prompt: 'The chart below shows the percentage of people in three age groups who bought four kinds of product online in one country in 2025.', chart: { kind: 'bars', unit: '%', x: ['Clothes', 'Food', 'Books', 'Furniture'], series: [['18–34', [78, 52, 49, 41]], ['35–54', [69, 47, 55, 38]], ['55+', [44, 26, 51, 19]]] } },
  w2: ['Agree or disagree', 'Important decisions are better when they are made by a group of people than by one person.\n\nTo what extent do you agree or disagree?'],
  s: { name: 'Остров или поездка', p1: ['Do you like travelling by boat?', 'Do you go shopping often?', 'Do you prefer working alone or in a group?', 'Would you like to learn a new skill?'], p2: ['Describe a journey that you remember well.', ['where you went', 'how you travelled', 'who you travelled with', 'and explain why you remember it well.']], p3: ['How has tourism changed the places that people visit?', 'Is it good to live in a very small community?', 'Why do people often agree with others even when they have doubts?', 'What makes a good leader?'] },
});
