addTest(14, {
  L: [
    { title: 'Looking after a cat', topic: 'Телефонный разговор', intro: 'You will hear a telephone conversation between a man who is going on holiday and a woman who looks after pets.', who: { Sitter: 'a', Owner: 'g' },
      script: `Sitter: Hello, Paws at Home, this is Kim.
Owner: Hi, Kim. I got your number from the vet. I’m going away, and I need someone to look after my cat.
Sitter: Lovely. I’ll just note down a few things. What’s your name?
Owner: Simon Ashdown. That’s A, S, H, D, O, W, N.
Sitter: And your address?
Owner: 52 Tower Street. It’s the house with the red door.
Sitter: 52 Tower Street. And when are you away?
Owner: From the eighth to the seventeenth of August.
Sitter: From the eighth to the seventeenth. That’s fine. What’s the cat’s name?
Owner: She’s called Biscuit.
Sitter: Like the thing you have with tea? How sweet. And how old is she?
Owner: She’s fourteen, so she’s quite an old lady.
Sitter: Fourteen. Is she healthy?
Owner: She has a tablet every morning for her heart. You can hide it in a bit of cheese. She never notices.
Sitter: Cheese, not fish?
Owner: She used to have it with fish, but she’s worked that one out.
Sitter: Clever cat! How often does she eat?
Owner: Twice a day. The food’s in the cupboard under the stairs. Please don’t give her any milk, whatever she tells you. It makes her ill.
Sitter: No milk. Does she go outside?
Owner: Yes, she’s got her own little door. But I’d like you to lock it at night, because there’s a fox about.
Sitter: I’ll do that. So shall I come once a day or twice?
Owner: Twice, please. How much do you charge?
Sitter: It’s nine pounds a visit, or sixteen pounds a day if I come twice.
Owner: Sixteen a day. That’s good.
Sitter: And I can water your plants too, if you like. There’s no extra charge.
Owner: That’d be great. There are only a few, in the bathroom.
Sitter: Fine. How will I get in?
Owner: My neighbour has a key. She’s called Mrs Doyle, and she’s at number 54.
Sitter: Good. And if there’s an emergency?
Owner: I’ll be in Norway, on a boat, so the phone won’t always work. The best person to ring is my brother. I’ll send you his number.
Sitter: Perfect. I always like to meet the animals first. Could I come round one evening? Would Wednesday be OK?
Owner: Wednesday’s fine, after six.
Sitter: I’ll be there at half past six. I’m looking forward to meeting Biscuit.`,
      g: [['gap', 'Form completion', 'Paws at Home: customer form', 'ONE WORD AND/OR A NUMBER', ['Name: Simon {Ashdown}', 'Address: 52 {Tower} Street', 'Dates: 8 to {17|17th} August', 'Name of cat: {Biscuit}', 'Age of cat: {14|fourteen}', 'Tablet every morning, hidden in some {cheese}', 'Must not be given {milk}', 'Cat’s door must be locked at {night}', 'Price for two visits a day: £{16|sixteen}', 'In an emergency, call the owner’s {brother}'],
        ['A-S-H-D-O-W-N.', '«52 Tower Street».', '«From the eighth to the seventeenth of August».', 'Как печенье к чаю.', '«She’s fourteen».', '«You can hide it in a bit of cheese». Рыбу она уже раскусила.', '«Please don’t give her any milk».', '«I’d like you to lock it at night».', '£9 за один визит, «sixteen pounds a day if I come twice».', '«The best person to ring is my brother». Соседка только хранит ключ.']]] },
    { title: 'A botanical garden', topic: 'Экскурсия', intro: 'You will hear a guide welcoming visitors to a botanical garden.', who: { Guide: 'r' },
      script: `Good morning, and welcome to the Larkfield Botanical Garden. I’m Jonathan, and I’m one of the gardeners here.
The garden was founded in 1759. It wasn’t meant to be beautiful at all. It belonged to the university, and it was used for growing plants for medicine. Students of medicine had to be able to recognise two hundred of them. It was opened to the public only in 1840, and that was when they put in the flower beds and the paths.
Today we’ve got about eight thousand kinds of plant. Our oldest tree is a mulberry, planted in 1762. It fell over in a storm about a hundred years ago, but it went on growing lying down, and it still produces fruit every August. Do have a look at it.
Most people come to see our giant water lily. Its leaves are more than two metres wide, and they can carry the weight of a small child. Each flower opens for only two nights. The first night it’s white, and the second night it’s pink. We’re expecting one to open this evening, so we’re staying open until ten o’clock instead of six. There’s no charge for that, but the greenhouse is small, so you may have to wait your turn.
We’re often asked how we keep the plants healthy. We used to spray them with chemicals. Then for a while we introduced ladybirds, but they all flew away. These days we’ve got a family of small birds from Asia living in the greenhouse, and they eat the insects for us. Please close the doors behind you, or we’ll lose them.
You’re welcome to sit on the grass and to take photographs. What we ask is that you don’t pick anything, not even a leaf that’s fallen on the ground. Some of our plants are poisonous, and we once had a visitor who made a salad.
If you’d like to take something home, there’s a shop where we sell young plants that we’ve grown ourselves. The seeds in the shop come from another company, but the plants are ours.
Let me help you to find your way. The gate where we’re standing is at the bottom of your map. In the middle there’s a big round fountain.
The water lily house is on the left-hand side, about halfway up, level with the fountain.
The medicine garden is the oldest part. It’s right at the top of the map, in the middle, against the old wall.
The mulberry tree is on the right as you come in, in the corner nearest the gate. You can’t miss it, it’s lying down.
The Japanese garden is the quietest place. You’ll find it in the top left-hand corner.
And the shop is between the gate and the fountain, so you’ll go past it on your way out. Have a lovely morning.`,
      g: [['mc', [
        ['Why was the garden created?', ['to provide a public park', 'to teach medical students', 'to grow fruit'], 'B', '«it was used for growing plants for medicine. Students of medicine had to be able to recognise two hundred of them».'],
        ['What is unusual about the mulberry tree?', ['It no longer produces fruit.', 'It grows in a horizontal position.', 'It was brought from another garden.'], 'B', '«It fell over… but it went on growing lying down».'],
        ['What will be different this evening?', ['The garden will close later.', 'Visitors will have to pay extra.', 'The greenhouse will be closed.'], 'A', '«we’re staying open until ten o’clock instead of six».'],
        ['How are insects controlled at present?', ['with chemicals', 'with other insects', 'with birds'], 'C', '«a family of small birds from Asia… eat the insects for us».'],
        ['What are visitors asked not to do?', ['walk on the grass', 'pick up leaves', 'use cameras'], 'B', '«don’t pick anything, not even a leaf that’s fallen on the ground».']]],
        ['map', 'Fountain', [['water lily house', 'D', '«on the left-hand side, about halfway up».'], ['medicine garden', 'B', '«right at the top of the map, in the middle».'], ['mulberry tree', 'H', '«on the right as you come in, in the corner nearest the gate».'], ['Japanese garden', 'A', '«in the top left-hand corner».'], ['shop', 'G', '«between the gate and the fountain».']]]] },
    { title: 'Making a documentary', topic: 'Два студента', intro: 'You will hear two film students, Maya and Jack, talking about a short documentary they are making.', who: { Jack: 'r', Maya: 'b' },
      script: `Jack: Hi, Maya. I’ve watched everything we filmed last week. We’ve got nearly six hours.
Maya: Six hours! And the film’s only allowed to be twelve minutes long. What did you think of it?
Jack: The pictures are great. The clockmaker’s hands, the light in the workshop. But the sound’s terrible in places.
Maya: I was afraid of that. All those clocks ticking.
Jack: No, I like the ticking. It’s the traffic outside. You can’t hear what he’s saying.
Maya: Could we ask him to say it again?
Jack: It wouldn’t be natural. I think we should put the words on the screen in those parts.
Maya: OK, subtitles. Now, we need to decide what the film’s really about. At first I thought it was about clocks.
Jack: Me too. How they work. But the most powerful moment’s when he says that nobody wants to learn the trade.
Maya: Yes. When he retires, two hundred years of knowledge will go with him. That’s our film.
Jack: So how do we begin? I thought of an old photograph of his grandfather in the shop.
Maya: Every documentary begins with an old photograph. What about complete darkness, and just the sound of the clocks?
Jack: Oh, I like that. And then he opens the shutters, and you see them.
Maya: Perfect. Let’s go through the other scenes, and decide what to do with them. The interview with his daughter.
Jack: She’s lovely, but it goes on too long. She says the same thing three times. We should cut it down to about a minute.
Maya: Agreed. The scene in the church tower, where he repairs the big clock?
Jack: That’s our best material. We could use it at the end, as he climbs down the stairs.
Maya: Good. I’d move it to the end, then. And the visit to the museum?
Jack: It doesn’t add anything. The director of the museum talks about himself all the time.
Maya: Then let’s drop it completely. What about the customer with the broken watch?
Jack: She was so happy when it worked again. But she hasn’t signed the form.
Maya: You’re joking! We can’t use it without her permission. I’ll call her tomorrow.
Jack: And there’s the bit where he’s having his lunch and doesn’t say anything.
Maya: I love that. I wouldn’t touch it. It shows how alone he is.
Jack: Yes, leave it just as it is. What about music?
Maya: My brother could write us something for the piano.
Jack: I’d prefer no music at all. The clocks are the music.
Maya: You’re right, actually. And a voice explaining everything?
Jack: No. Let him tell his own story. What we do need is a title.
Maya: I’ve been thinking about that. What about The Last Hour?
Jack: That’s brilliant. OK, when’s it got to be ready?
Maya: The competition closes on the thirtieth. But Professor Lind wants to see it a week before, so the twenty-third.
Jack: Then we’d better start cutting tonight.`,
      g: [['mc', [
        ['What is the problem with the sound?', ['There is noise from the street.', 'The clocks are too loud.', 'The clockmaker speaks too quietly.'], 'A', '«It’s the traffic outside». Тиканье Джеку нравится.'],
        ['What will be the main subject of the film?', ['how clocks work', 'a skill that is being lost', 'the history of a family'], 'B', '«nobody wants to learn the trade… That’s our film».'],
        ['How will the film begin?', ['with an old photograph', 'with music', 'with a dark screen'], 'C', '«complete darkness, and just the sound of the clocks».']]],
        ['match', 'Matching', 'What do the students decide to do with each scene? Choose the correct answer, A–G.', 'Decisions', ['film it again', 'remove it', 'make it shorter', 'leave it unchanged', 'add music to it', 'put it at the end', 'ask for permission to use it'], [['interview with the daughter', 'C', '«We should cut it down to about a minute».'], ['church tower', 'F', '«I’d move it to the end, then».'], ['museum', 'B', '«let’s drop it completely».'], ['customer', 'G', '«she hasn’t signed the form… I’ll call her tomorrow».'], ['lunch', 'D', '«leave it just as it is».']]],
        ['two', 'Which TWO things will the film include?', ['piano music', 'words on the screen', 'the sound of clocks', 'a voice explaining the story', 'an old photograph'], 'BC', 'Субтитры там, где плохо слышно, и тиканье часов: «The clocks are the music».']] },
    { title: 'The typewriter', topic: 'Лекция', intro: 'You will hear part of a lecture about the history of the typewriter.', who: { Lecturer: 'g' },
      script: `Good afternoon. Look at the keyboard in front of you. The top row of letters begins Q, W, E, R, T, Y. Have you ever asked yourselves why? To answer that, we have to go back to the typewriter.
People had been trying to build a writing machine since the early eighteenth century, and there were at least fifty different attempts. Several of the early ones were intended to help blind people. An Italian, Pellegrino Turri, built one for a countess who’d lost her sight. The machine itself has disappeared, but some of her letters survive.
The first one to be a commercial success was invented in Milwaukee in the United States by Christopher Sholes. He was a newspaper editor, and what he’d been working on originally was a machine for printing numbers on the pages of books. A friend asked him why it shouldn’t print letters too. In 1873 he sold the rights to Remington, a company which made guns. The American Civil War had ended a few years earlier, and they were looking for something else to produce. They also made sewing machines, and the first Remington typewriter looked rather like one. It was decorated with painted flowers, and you moved the paper by pressing a pedal with your foot.
It could only write in capitals, and the person typing couldn’t see what they’d written, because the letters were printed on the underside of the roller. The author Mark Twain bought one at once, but he complained that it was ruining his morals, because it made him want to swear.
Now, that keyboard. The usual explanation is that the letters were arranged to slow people down, so that the metal arms wouldn’t hit each other and get stuck. It’s a good story, but there’s not much evidence for it. If you wanted to keep common pairs apart, you wouldn’t put E next to R. Two researchers in Japan have suggested another reason. Some of the first users were telegraph operators, who had to write down messages in Morse code very quickly, and the arrangement may have developed to suit them. The honest answer is that nobody’s sure.
What’s certain is that it stuck. In the 1930s August Dvorak designed a keyboard that he said was faster and less tiring. It had all the vowels under the left hand. But by then millions of people had learned the old one, and nobody wanted to start again. Economists often use this as an example of how a standard can survive even if it isn’t the best. I should add that they also disagree about whether Dvorak’s was really much better.
The most important effect of the typewriter was on people. In 1870 only a small percentage of office workers in America were women. By 1930 it was more than half, and nearly all typists were female. The work was better paid than a job in a factory, and for many it was a first step towards independence. On the other hand, they were rarely promoted, and most were expected to leave when they got married.
The last big factory making office typewriters was in India, and it stopped production around 2009. But they haven’t quite disappeared. There are collectors, of whom the actor Tom Hanks is probably the best known. And in 2013 it was reported that a Russian security service had ordered twenty new ones. The reason was simple. A typewriter can’t be hacked.`,
      g: [['gap', 'Note completion', 'The typewriter', 'ONE WORD ONLY', ['# Early machines', 'Some were designed for people who were {blind}', '# Sholes and Remington', 'Sholes first wanted to print {numbers} on pages', 'Remington was known for making {guns}', 'The first model was decorated with {flowers}', 'It printed only {capitals|capital}', '# The keyboard', 'It may have been developed to suit {telegraph} operators', 'Dvorak’s design put the {vowels} under the left hand', '# Social effects', 'Typists earned more than women working in a {factory}', 'They were rarely {promoted}', '# Today', 'Typewriters are valued for security because they cannot be {hacked}'],
        ['«Several of the early ones were intended to help blind people».', '«a machine for printing numbers on the pages of books».', '«a company which made guns».', '«decorated with painted flowers».', '«It could only write in capitals».', '«Some of the first users were telegraph operators».', '«It had all the vowels under the left hand».', '«better paid than a job in a factory».', '«they were rarely promoted».', '«A typewriter can’t be hacked».']]] },
  ],
  R: [
    { title: 'A Clean Story', topic: 'История вещей',
      text: `The chemistry of soap is simple and very old. When fat or oil is heated with an alkali, a substance that can be obtained from the ashes of plants, the two combine to form something quite different from either. One end of a soap molecule is attracted to water and the other to grease. In a basin of water, thousands of them surround each speck of dirt with their greasy tails pointing inwards, lift it off the skin and allow it to be rinsed away. In the same manner they pull apart the outer layer of many viruses, which is why twenty seconds of hand washing is so effective.

A Babylonian clay tablet from about 2200 BC gives a recipe that uses water, alkali and oil, though it seems to have been intended for cleaning wool rather than people. A popular legend claims that soap is named after a Mount Sapo near Rome, where fat from sacrificed animals ran down with the ashes into the river Tiber and helped women with their washing. No such mountain is known, and the word is probably Celtic or Germanic. The Romans, although devoted to bathing, cleaned themselves by rubbing the body with oil and scraping it off with a curved piece of metal. The writer Pliny mentions soap only as something used by the Gauls to colour their hair.

It was in the Islamic world that hard, pleasant-smelling soap was first made in large quantities, from olive oil. Aleppo, in Syria, was famous for it, and still is. The skill reached Spain and Italy, and by the late Middle Ages Marseille, Venice and Castile were exporting soap to the rest of Europe. In the north, where olives do not grow, it was made from animal fat, and it smelled accordingly. It was mostly used for clothes.

Between about 1500 and 1800, Europeans in fact bathed less than their ancestors had. Public baths were closed because of disease, and doctors taught that hot water opened the skin and let illness in. A gentleman showed that he was clean by changing his linen shirt. Louis XIV is said to have taken only a handful of baths in his life, although he was rubbed every morning with scented cloths.

What brought soap into every house was a combination of science, taxes and advertising. Alkali from plants was expensive, and in 1791 the French chemist Nicolas Leblanc found a way of making it from common salt. He was given a factory by the Duke of Orléans, lost it in the Revolution, and died in poverty, but his process was used for a century, although it filled the air around the works with acid. In Britain, soap had been taxed since 1712. The tax was so strictly enforced that the lids of soap-boiling pans were locked at night by officials to prevent secret production. When it was removed in 1853, sales rose sharply.

In the 1880s a grocer from the north of England, William Lever, had the idea of selling soap not in long bars, from which the shopkeeper cut a piece, but in small tablets, each wrapped in paper and bearing the name Sunlight. He spent enormous sums on advertising. His success allowed him to build a village for his workers near Liverpool, with gardens, a school and an art gallery. There was another side to the business. The palm oil that it required came from West Africa and the Belgian Congo, where many of those who gathered it were forced to work.

Meanwhile the discovery of bacteria had given people a new reason to wash. In 1847, before the discovery was made, a Hungarian doctor in Vienna, Ignaz Semmelweis, had ordered his students to wash their hands in a solution of chlorine before touching women in childbirth. Deaths in his ward fell from about eighteen in a hundred to two. His colleagues, unable to accept that they had been carrying death on their own fingers, rejected his advice, and he ended his life in an asylum. Two decades later he was shown to have been right.

Washing the hands with soap is still among the cheapest ways of saving lives. The World Health Organization considers that it can reduce the number of cases of diarrhoea, a leading killer of small children, by about a third. Yet around two billion people have no soap and water at home.`,
      g: [['tf', [
        ['Soap can damage the outer layer of some viruses.', 'T', '«they pull apart the outer layer of many viruses».'],
        ['The Babylonian recipe was probably meant for washing the body.', 'F', '«for cleaning wool rather than people».'],
        ['The Romans normally washed themselves with soap.', 'F', 'Они натирались маслом и соскребали его.'],
        ['Soap from northern Europe was cheaper than soap from Marseille.', 'N', 'Сказано, что она плохо пахла, а о цене ничего нет.'],
        ['Leblanc became rich because of his invention.', 'F', '«died in poverty».'],
        ['Semmelweis’s method reduced the number of deaths.', 'T', 'Смертность упала с 18 до 2 из ста.']]],
        ['gap', 'Note completion', 'Soap through the ages', 'ONE WORD ONLY', ['Alkali for soap was first obtained from the {ashes} of plants', 'Aleppo: soap was made from {olive} oil', '16th–18th centuries: rich men stayed clean by changing their {shirt|shirts}', 'Leblanc made alkali from {salt}', 'Before 1853 a high {tax} was paid on soap in Britain', 'Lever sold soap in small tablets wrapped in {paper}', 'He depended on {palm} oil from Africa'],
          ['«can be obtained from the ashes of plants».', '«from olive oil. Aleppo… was famous for it».', '«by changing his linen shirt».', '«found a way of making it from common salt».', '«The tax was so strictly enforced… When it was removed in 1853».', '«in small tablets, each wrapped in paper».', '«The palm oil that it required came from West Africa».']]] },
    { title: 'Night Flyers', topic: 'Биология летучих мышей',
      text: `A| In the 1790s the Italian priest and scientist Lazzaro Spallanzani hung threads with small bells across a dark room and released some bats. They flew between the threads without ringing a single bell. He then blinded some of the animals and found, to his astonishment, that it made no difference. When a Swiss colleague blocked their ears, however, they crashed into everything. Spallanzani concluded that bats could in some way see with their ears. As he could not explain how, and as the animals seemed to be perfectly silent, his conclusion was laughed at and then forgotten.

B| The answer had to wait until 1938, when Donald Griffin, a student at Harvard, carried a cage of bats to a physicist who had built a device for detecting sounds too high for human beings to hear. The room turned out to be full of noise. A bat in flight sends out a stream of short, extremely loud cries and listens for the echoes. From the delay it knows how far away an object is, and from small differences between its two ears it can tell the direction. When it closes in on an insect, the cries come faster and faster until there are as many as two hundred in a second. Griffin called it echolocation.

C| Some insects have found ways of defending themselves. Certain moths have simple ears tuned to the voices of bats, and when they hear one they drop to the ground or fly in wild loops. Tiger moths go further and answer with clicks of their own. In one species these clicks have been shown to confuse the bat’s sonar. In others they serve as a warning that the moth tastes unpleasant. The bats, in turn, have not stood still. The barbastelle hunts with a voice so quiet that moths do not notice it until it is too late.

D| There are more than fourteen hundred species of bat, about a fifth of all mammals, and they are far more varied than is generally supposed. The smallest, from Thailand, weighs about two grams. The largest, the flying foxes, have wings that stretch over a metre and a half, rely mainly on their eyes and eat fruit. Only three species drink blood. These live in Latin America, and they are surprisingly generous. A vampire bat that has failed to find a meal for two nights will starve, and it is often fed by a neighbour, especially one that it has fed in the past.

E| Their usefulness to us is seldom recognised. A colony of Mexican free-tailed bats near San Antonio, Texas, containing some fifteen million animals, eats many tonnes of insects on a summer night, including the moths whose caterpillars damage cotton and maize. In the tropics bats pollinate flowers and spread the seeds of hundreds of kinds of tree. Without them there would be few durians on sale in the markets of South-East Asia, and wild agave, the relative of the plant from which tequila is made, would be in difficulty.

F| What happens when they disappear was shown in North America after 2006. A fungus, probably brought from Europe on the boots or equipment of a visitor to a cave, began to grow on the skin of sleeping bats. It woke them in the middle of winter, when there was nothing to eat, and they died of hunger. Millions were lost. In a study published in 2024 the economist Eyal Frank found that farmers in the affected counties had increased their use of insecticides by almost a third in order to replace the work of the bats, and that the number of babies dying in those counties had also risen.

G| Bats have an image problem, made worse by their connection with disease. They do carry a large number of viruses, some of them dangerous to people, apparently without becoming ill themselves. Scientists are keen to learn how, since bats also live extraordinarily long for animals of their size, some for more than forty years. But the viruses usually reach us when we cut down the forests in which bats live, or catch them for food. In cities that have learned to love them, the results have been happier. In Austin, Texas, crowds gather every summer evening to watch more than a million bats pour out from under a bridge.`,
      g: [['head', ['A great range of sizes and diets', 'A dangerous image, and how to improve it', 'Hearing the unheard', 'The high price of losing bats', 'How bats care for their young', 'Services that people overlook', 'An early experiment that nobody believed', 'Attack, defence and counter-attack', 'Why bats sleep in caves'], [['A', 'vii', 'Опыты Спалланцани: «his conclusion was laughed at and then forgotten».'], ['B', 'iii', 'Прибор уловил звуки, которых человек не слышит.'], ['C', 'viii', 'Мотыльки защищаются, а летучие мыши отвечают новыми приёмами.'], ['D', 'i', 'От двух граммов до полутора метров в размахе; фрукты, кровь.'], ['E', 'vi', '«Their usefulness to us is seldom recognised».'], ['F', 'iv', 'Гриб убил миллионы, и фермеры стали тратить больше химикатов.'], ['G', 'ii', '«Bats have an image problem…», а в Остине их полюбили.']]],
        ['two', 'Which TWO of the following statements about bats are made in the passage?', ['All bats depend on echolocation to find food.', 'Vampire bats sometimes share food.', 'Most species live in Latin America.', 'Bats may live for a long time compared with animals of the same size.', 'Bats usually become ill from the viruses that they carry.'], 'BD', '«it is often fed by a neighbour» и «bats also live extraordinarily long for animals of their size». Летучие лисицы полагаются на глаза, поэтому A неверно.'],
        ['gap', 'Sentence completion', '', 'ONE WORD ONLY', ['Spallanzani used threads with {bells} to test how bats fly in the dark.', 'A bat learns the distance of an object by listening to {echoes}.', 'The disease of 2006 was caused by a {fungus} that grew on the skin of bats.', 'After the bats had died, farmers used more {insecticides}.'], ['«hung threads with small bells across a dark room».', '«listens for the echoes. From the delay it knows how far away an object is».', '«A fungus… began to grow on the skin of sleeping bats».', '«had increased their use of insecticides by almost a third».']]] },
    { title: 'Can Money Buy Happiness?', topic: 'Экономика счастья',
      text: `In 1974 the American economist Richard Easterlin drew attention to a puzzle. Within any one country, he found, rich people are on average happier than poor people. That surprised nobody. Yet when a whole country grows richer over a long period, its people do not seem to become any happier. Incomes in the United States had risen considerably since the war, and the answers that people gave when asked about their happiness had hardly moved.

Easterlin’s explanation was that what counts is not how much we have but how much we have in comparison with others. If everyone in the street buys a larger car, no one feels that he has gone up in the world. There is also the matter of habit. A new kitchen gives great pleasure for a few weeks and is then merely the kitchen. Economists, whose profession rests on the assumption that more is better, were understandably reluctant to agree. In 2008 Betsey Stevenson and Justin Wolfers examined figures from many more countries and argued that there was no paradox at all. Richer countries were happier than poor ones, and growing richer did help. Easterlin replied that they had confused short periods with long ones. The exchange continued until his death at the age of ninety-eight, and it has still not been settled to everyone’s satisfaction.

A related question is whether there is a point beyond which money no longer matters. In 2010 Daniel Kahneman and Angus Deaton, both winners of the Nobel Prize, reported that among Americans the experience of daily happiness rose with income up to about seventy-five thousand dollars a year and then stopped. The figure was repeated everywhere, and at least one employer is known to have raised the pay of all his staff to match it. In 2021 a younger researcher, Matthew Killingsworth, who had collected more than a million reports from people’s telephones at random moments of the day, found no such limit. Happiness went on rising.

What followed is, to my mind, the most cheering part of the story. Instead of quarrelling in public, Kahneman and Killingsworth agreed to work together, with a third scientist, Barbara Mellers, as a referee. In 2023 they published the answer. For most people, happiness continues to rise with income. But there is an unhappy minority, about fifteen or twenty per cent, for whom it rises only up to a certain point and then stays where it is. The writers suggest that the troubles from which these people suffer, such as heartbreak, bereavement or depression, are of a kind that money can relieve only to a limited extent. I wish that more disagreements in public life could be resolved in the same manner.

We should not overlook, however, how small the effect is. To move up by the same amount on the scale of happiness, one needs not the same number of additional dollars each time but the same percentage. An extra thousand means a great deal to a cleaner and nothing whatever to a banker. And the difference that is made by doubling one’s income turns out to be smaller than the difference between an ordinary weekday and a weekend. Other things weigh more heavily. Unemployment makes people unhappy far beyond the loss of their wages. Loneliness is worse. A study at Harvard that has followed the same families since 1938 found that the people who were most satisfied with their relationships at the age of fifty were the healthiest at eighty.

How we spend may matter as well as how much. Elizabeth Dunn and her colleagues gave people in the street a small sum in the morning and told them to spend it either on themselves or on somebody else by the end of the day. In the evening those who had given the money away were the happier group. There is also evidence that people who pay others to do jobs they dislike, and so buy time, are more content than those who buy things. Not all of these findings have been equally easy to repeat, and they should be held lightly.

Should governments then aim at happiness instead of growth? Bhutan has done so officially for decades, though it does not come near the top of any international table. I am in favour of measuring how people feel, since what is not counted tends to be forgotten. But I am wary of ministers who promise to make us happy. The state cannot give anybody friends. It can see to it that nobody has to lie awake because of an unpaid bill, and for that, whatever the paradox may say, money is precisely what is needed.`,
      g: [['mc', [
        ['What puzzle did Easterlin describe?', ['Rich people are less happy than poor people.', 'Economic growth does not appear to increase happiness.', 'People do not answer questions about happiness honestly.', 'Happiness in America had fallen since the war.'], 'B', '«when a whole country grows richer… its people do not seem to become any happier».'],
        ['The writer uses the example of a kitchen to show that people', ['spend money on the wrong things.', 'compare themselves with their neighbours.', 'quickly become used to improvements.', 'enjoy their homes more than their cars.'], 'C', '«There is also the matter of habit… is then merely the kitchen».'],
        ['Why does the writer admire Kahneman and Killingsworth?', ['They settled their disagreement by working together.', 'They collected more data than anyone else.', 'They proved that money is important.', 'They admitted that they had both been wrong.'], 'A', '«Instead of quarrelling in public… agreed to work together».'],
        ['What did the 2023 study find about an unhappy minority?', ['They earn less than other people.', 'More money helps them only up to a point.', 'They do not want more money.', 'Their problems are caused by money.'], 'B', '«it rises only up to a certain point and then stays where it is».']]],
        ['yn', [
          ['The disagreement between Easterlin and his critics has been completely resolved.', 'X', '«it has still not been settled to everyone’s satisfaction».'],
          ['The same sum of money has the same effect on everyone’s happiness.', 'X', '«means a great deal to a cleaner and nothing whatever to a banker».'],
          ['People in Bhutan work fewer hours than people in other countries.', 'N', 'О рабочих часах в Бутане не сказано.'],
          ['It is useful to collect information about how happy people are.', 'Y', '«I am in favour of measuring how people feel».'],
          ['Governments can help people by reducing their financial worries.', 'Y', '«It can see to it that nobody has to lie awake because of an unpaid bill».']]],
        ['gap', 'Summary completion', 'What matters more than income', 'ONE WORD ONLY', ['Losing a job causes more unhappiness than the loss of {wages} alone, and {loneliness} has an even greater effect. Research at Harvard showed the importance of good {relationships} for health in later life. In another study, people who spent money on others felt {happier} than those who spent it on themselves. Paying other people to do unpleasant jobs, in order to gain {time}, may also help.'], ['«far beyond the loss of their wages».', '«Loneliness is worse».', '«most satisfied with their relationships at the age of fifty».', '«those who had given the money away were the happier group».', '«and so buy time, are more content».']]] },
  ],
  w1: { name: 'Рабочие часы и доход (линии)', prompt: 'The graph below shows the percentage of people in three countries who said that they were satisfied with their lives between 2000 and 2025.', chart: { kind: 'lines', unit: '%', x: ['2000', '2005', '2010', '2015', '2020', '2025'], series: [['Country A', [82, 83, 80, 84, 81, 83]], ['Country B', [48, 55, 61, 68, 66, 73]], ['Country C', [70, 68, 59, 57, 55, 52]]] } },
  w2: ['Two-part question', 'Some governments now try to measure how happy their citizens are.\n\nWhy might they want to do this? Is happiness something that a government can really improve?'],
  s: { name: 'Счастливый день', p1: ['Do you have any pets?', 'What makes you happy?', 'Can you type quickly?', 'What do you usually do in the evening?'], p2: ['Describe a day when you felt very happy.', ['when it was', 'where you were', 'what you did', 'and explain why you felt so happy.']], p3: ['Are people with a lot of money usually happier?', 'What makes people feel lonely in big cities?', 'Is it better to spend money on things or on experiences?', 'Do people work too much nowadays?'] },
});
