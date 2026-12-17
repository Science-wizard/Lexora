import type { ReadingPassage, Exercise } from '../types'

export const READINGS: ReadingPassage[] = [
  {
    id: 'r-a1', title: 'Maya and the Lost Key', author: 'Lexora Graded Readers', level: 'A1 · Beginner', minutes: 3, kind: 'Beginner Story',
    blurb: 'A gentle first story: names, places and simple past actions.',
    paragraphs: [
      'Maya lives in a small house near the sea. Every morning she walks to school with her brother, Leo. They like the smell of the sea and the sound of the birds.',
      'One Monday, Maya cannot find her house key. She searches her bag, her pockets and her desk. “Where is it?” she says. Leo helps her. They look in the kitchen and under the table.',
      'At last, Leo sees something small and silver near the door. “Look!” he says. Maya smiles. “Thank you, Leo. You are a good brother.”',
    ],
    glossary: { searches: 'looks for something carefully', silver: 'a shiny grey-white metal; here, bright like silver', smiles: 'shows happiness with her mouth' },
    questions: [
      { id: 'ra1', kind: 'mcq', prompt: 'Why can Maya not open the door at first?', options: ['She lost her key', 'The door was locked by Leo', 'She forgot her bag'], answer: 'She lost her key', explanation: 'The story says she cannot find her house key and searches for it.', tag: 'reading' },
      { id: 'ra2', kind: 'mcq', prompt: 'Who finds the key?', options: ['Maya', 'Leo', 'A teacher'], answer: 'Leo', explanation: '“Leo sees something small and silver near the door.”', tag: 'reading' },
    ],
  },
  {
    id: 'r-a2', title: 'A Letter to a Friend', author: 'Lexora Graded Readers', level: 'A2 · Elementary', minutes: 4, kind: 'Everyday Writing',
    blurb: 'A personal letter in the present and past — friendly, clear English.',
    paragraphs: [
      'Dear Sofia, I hope you are well. Last weekend I visited my grandparents in the countryside. Their garden is full of flowers, and my grandmother makes the best lemon cake in the world.',
      'We walked in the fields every morning and cooked together in the afternoon. I took many photographs. I am sending you three of them with this letter.',
      'Write soon and tell me about your new school. Are the teachers kind? Do you still play volleyball? I miss you very much. With love, Ana',
    ],
    glossary: { countryside: 'land outside cities, with fields and farms', photographs: 'pictures taken with a camera', miss: 'to feel sad because someone is far away' },
    questions: [
      { id: 'ra3', kind: 'mcq', prompt: 'What did Ana do last weekend?', options: ['She stayed in the city', 'She visited her grandparents', 'She took an exam'], answer: 'She visited her grandparents', explanation: '“Last weekend I visited my grandparents in the countryside.”', tag: 'reading' },
      { id: 'ra4', kind: 'fill', prompt: 'What does Ana send with the letter? (three …)', answer: 'photographs', accepted: ['photographs', 'photos'], explanation: '“I am sending you three of them” — them = photographs.', tag: 'reading' },
    ],
  },
  {
    id: 'r-b1', title: 'The City That Planted a Forest', author: 'Lexora Essays', level: 'B1 · Intermediate', minutes: 5, kind: 'Informational Article',
    blurb: 'A mill town becomes a garden — cause, result and the perfect aspect in action.',
    paragraphs: [
      'Twenty years ago, the town of Millfield was famous for its factories and its grey, polluted river. The air smelled of smoke, and few people walked in the streets after dark.',
      'Then the council made a brave decision. Instead of building another factory, it planted a forest. Volunteers — schoolchildren, grandmothers, retired workers — dug holes and planted two thousand young trees along the river.',
      'Today the forest has grown into something remarkable. Birds have returned, children play under the trees, and the water is clean enough for fish. Millfield has not become rich, but its people say they have become proud again.',
    ],
    glossary: { polluted: 'dirty and harmful to nature', council: 'the local government group that makes decisions for a town', remarkable: 'unusual and impressive' },
    questions: [
      { id: 'rb1', kind: 'mcq', prompt: 'What did the council decide to do instead of a factory?', options: ['Build a forest', 'Clean the river only', 'Close the town'], answer: 'Build a forest', explanation: '“Instead of building another factory, it planted a forest.”', tag: 'reading' },
      { id: 'rb2', kind: 'mcq', prompt: '“Birds have returned” suggests the environment…', options: ['is still polluted', 'has improved', 'has not changed'], answer: 'has improved', explanation: 'Present perfect “have returned” = result visible now: a cleaner environment.', tag: 'reading' },
    ],
  },
  {
    id: 'r-b2', title: 'Why We Remember Stories, Not Lists', author: 'Lexora Magazine', level: 'B2 · Upper-Intermediate', minutes: 6, kind: 'Essay',
    blurb: 'An argumentative essay on memory, narrative and meaning.',
    paragraphs: [
      'Ask a room of adults to memorise ten random words, and most will forget half of them within the hour. Tell the same room a story that happens to contain those words, and nearly everyone will recall them a week later. The difference is not intelligence; it is architecture.',
      'A list presents information as isolated bricks. A story gives those bricks a building: a character who wants something, obstacles that rise against her, and a resolution that rewards attention. Memory, it turns out, is less a warehouse than a theatre — we retain what we have watched unfold.',
      'This has consequences far beyond the classroom. Public health campaigns that rely on statistics alone rarely change behaviour, whereas a single vivid narrative can shift attitudes overnight. Data informs, but story persuades. The wise communicator, therefore, does not choose between them: she anchors her evidence in narrative, giving facts a human face and a reason to be remembered.',
    ],
    glossary: { obstacles: 'things that block progress', resolution: 'the way a story finally ends or argument settles', vivid: 'bright and clear, easy to picture', anchors: 'fixes firmly in place' },
    questions: [
      { id: 'rb3', kind: 'mcq', prompt: 'The writer’s main claim is that people…', options: ['remember stories better than isolated facts', 'forget almost everything', 'prefer statistics to narratives'], answer: 'remember stories better than isolated facts', explanation: 'The whole essay contrasts lists (forgotten) with stories (recalled a week later).', tag: 'reading' },
      { id: 'rb4', kind: 'mcq', prompt: '“Memory is less a warehouse than a theatre” means memory…', options: ['stores items separately', 'works by watching events unfold', 'is completely unreliable'], answer: 'works by watching events unfold', explanation: 'The metaphor: we retain what we have “watched unfold” in narrative.', tag: 'reading' },
      { id: 'rb5', kind: 'fill', prompt: 'According to paragraph 3, data alone rarely changes…', answer: 'behaviour', accepted: ['behaviour', 'behavior'], explanation: '“Public health campaigns that rely on statistics alone rarely change behaviour.”', tag: 'reading' },
    ],
  },
  {
    id: 'r-c1', title: 'From “A Modest Proposal” — On Irony', author: 'After Jonathan Swift (1741, public domain)', level: 'C1 · Advanced', minutes: 6, kind: 'Satire · Study Text',
    blurb: 'Swift’s famous satirical voice, with a short guided reading. Public-domain study excerpt.',
    paragraphs: [
      'It is a melancholy object to those, who walk through the streets of the town, or ride in the country, to behold the streets, the roads, and cabin windows crowded with mothers and their children, asking every passenger for an almshouse.',
      'I have already computed the charge of breeding a child of able body, male or female, upon a scale with the burthen the publick must bear… I shall now therefore humbly propose my own thoughts, which I hope will not be liable to the least objection.',
      'The irony is total: Swift proposes something monstrous in the calm voice of an economist, forcing the reader to feel the cruelty of treating human beings as figures in a ledger. The true target is not the poor, but the cold arithmetic that ignores them.',
    ],
    glossary: { melancholy: 'sad and gloomy', behold: 'to see or watch', burthen: 'old spelling of burden — a heavy load', compute: 'to calculate, work out by numbers', almshouse: 'a charitable house for the poor', satire: 'writing that uses humour to criticise' },
    questions: [
      { id: 'rc1', kind: 'mcq', prompt: 'Swift’s calm, logical tone while proposing something horrific creates…', options: ['irony', 'a spelling error', 'a summary'], answer: 'irony', explanation: 'The gap between reasonable tone and monstrous proposal is satirical irony.', tag: 'reading' },
      { id: 'rc2', kind: 'mcq', prompt: 'His real target is…', options: ['poor families', 'cold economic thinking that ignores people', 'farmers'], answer: 'cold economic thinking that ignores people', explanation: 'The final paragraph names it: “cold arithmetic that ignores them”.', tag: 'reading' },
    ],
  },
  {
    id: 'r-c2', title: 'The Moment of Being', author: 'After Virginia Woolf — Original Study Passage', level: 'C2 · Proficient', minutes: 7, kind: 'Literary Prose · Study Text',
    blurb: 'An original passage in a Woolfian vein on consciousness and the instant.',
    paragraphs: [
      'It is only in certain instants, when the mind — loosened from habit, unguarded, let us say, for a breath — receives the shock of the world entire, that we become, for once, awake to our own being. The rest is cotton wool: the non-being, the smooth days on which nothing strikes clear.',
      'A sudden sight, a stranger’s face framed for a second in a doorway, the taste of summer rain on a platform — such shocks, gathered and examined, form “moments of being”. They are not the stuff of chronicle; they are the stuff of life, though life, in its ordinary hours, conceals them under layers of the trivial.',
      'To write, then, is to reverse the process: to strip the cotton wool thread by thread, to return the mind to the instant when it saw. Whether the prose succeeds is another matter. It must, at least, refuse the smoothness of the unexamined day.',
    ],
    glossary: { unguarded: 'not protected, open and undefended', instants: 'very brief moments', chronicle: 'a factual list of events, a record', trivial: 'small, unimportant, ordinary', strip: 'to remove layer by layer' },
    questions: [
      { id: 'rc3', kind: 'mcq', prompt: '“Cotton wool” in this passage symbolises…', options: ['winter clothing', 'the muffled, unexamined ordinary days', 'soft beds'], answer: 'the muffled, unexamined ordinary days', explanation: '“The rest is cotton wool: the non-being, the smooth days…” — habit muffles awareness.', tag: 'reading' },
      { id: 'rc4', kind: 'mcq', prompt: 'For the writer, writing should…', options: ['record events factually like a chronicle', 'strip away habit to return to the moment of awareness', 'avoid all strong feelings'], answer: 'strip away habit to return to the moment of awareness', explanation: '“To strip the cotton wool thread by thread… to return the mind to the instant when it saw.”', tag: 'reading' },
    ],
  },
]

export const LISTENING_SCRIPTS = [
  { id: 'l-a1', level: 'A1', title: 'At the Café', speedNote: 'Slow, clear announcements and greetings.', script: 'Good morning. Welcome to the little café by the station. Can I help you? — Yes, please. A coffee and a cheese sandwich, please. — Of course. Would you like sugar? — No, thank you. How much is that? — Four pounds fifty, please. Thank you, and have a lovely day.', questions: [
    { id: 'l1', kind: 'mcq', prompt: 'What does the customer order?', options: ['Tea and cake', 'A coffee and a cheese sandwich', 'Soup'], answer: 'A coffee and a cheese sandwich', explanation: '“A coffee and a cheese sandwich, please.”', tag: 'listening' } as Exercise,
    { id: 'l2', kind: 'fill', prompt: 'How much does it cost? (number + pounds)', answer: 'four pounds fifty', accepted: ['four pounds fifty', '4 pounds fifty', '£4.50'], explanation: '“Four pounds fifty, please.”', tag: 'listening' } as Exercise,
  ]},
  { id: 'l-a2', level: 'A2', title: 'Asking for Directions', speedNote: 'Everyday directions with landmarks.', script: 'Excuse me, could you tell me the way to the museum? Of course. Go straight along this street, then turn left at the bank. The museum is next to the library, on your right. It is about five minutes from here. Thank you very much. You are welcome. Enjoy your visit!', questions: [
    { id: 'l3', kind: 'mcq', prompt: 'After the bank, the visitor should…', options: ['turn right', 'turn left', 'go straight'], answer: 'turn left', explanation: '“Then turn left at the bank.”', tag: 'listening' } as Exercise,
  ]},
  { id: 'l-b1', level: 'B1', title: 'A Short Announcement', speedNote: 'Station-style announcement, inference required.', script: 'Attention please. The 9:15 train to York will now depart from platform two, due to engineering work near platform one. Passengers for York should make their way to platform two immediately. We apologise for the inconvenience and thank you for your patience.', questions: [
    { id: 'l4', kind: 'mcq', prompt: 'Why is the train changing platform?', options: ['Engineering work', 'Bad weather', 'A delay'], answer: 'Engineering work', explanation: '“Due to engineering work near platform one.”', tag: 'listening' } as Exercise,
  ]},
  { id: 'l-c1', level: 'C1', title: 'A Lecture Opening', speedNote: 'Academic lecture, hedging and discourse markers.', script: 'Good morning, and welcome to the final lecture in this series on urban language. Over the past weeks, we have argued — perhaps too neatly — that cities speak with one voice. Today I want to complicate that picture. Evidence from our fieldwork suggests, rather, a chorus: competing registers, contested histories, and voices that refuse to harmonise. By the end of this lecture, I hope you will hear the city differently.', questions: [
    { id: 'l5', kind: 'mcq', prompt: 'The lecturer says the class has argued “perhaps too neatly” because…', options: ['the city actually has many competing voices', 'the fieldwork failed', 'there is no evidence'], answer: 'the city actually has many competing voices', explanation: '“A chorus: competing registers, contested histories…”', tag: 'listening' } as Exercise,
  ]},
]

export const SPEAKING_PROMPTS = [
  { level: 'A1', title: 'Introduce Yourself', prompt: 'Say your name, where you are from, and one thing you like. Use: “Hello, my name is… I am from… I like…”', model: 'Hello, my name is Ana. I am from Spain. I like reading and football.' },
  { level: 'A2', title: 'Your Yesterday', prompt: 'Tell me about yesterday, using the past simple: “Yesterday I… then I…”', model: 'Yesterday I woke up early, walked to work, and cooked pasta in the evening.' },
  { level: 'B1', title: 'Your Opinion', prompt: 'Give an opinion and a reason: “I believe… because…”', model: 'I believe public libraries are essential because they give everyone free access to knowledge.' },
  { level: 'B2', title: 'Advantages & Disadvantages', prompt: 'Discuss both sides of working from home, with discourse markers: “On the one hand… On the other hand…”', model: 'On the one hand, remote work saves commuting time. On the other hand, it can weaken team bonds.' },
  { level: 'C1', title: 'A Persuasive Opening', prompt: 'Open a persuasive speech with a rhetorical question and a strong claim.', model: 'What kind of city do we become when silence replaces conversation? I argue that public space must be reclaimed for dialogue.' },
  { level: 'C2', title: 'The Periodic Sentence', prompt: 'Build a periodic sentence: hold the main verb to the end for emphasis.', model: 'Only when the last page is turned does the novel reveal what it was about all along.' },
]

export const PRONUNCIATION = [
  { sentence: 'She sells seashells by the seashore.', target: '/ʃ/ vs /s/', tip: 'Push air for /ʃ/ (she, shell), teeth close for /s/ (sells, sea). Slow down on each “sh”.' },
  { sentence: 'The librarian carefully recorded the ancient manuscript.', target: 'Word stress', tip: 'Stress: liBRAr-ian, careFULLy, reCORded, ANcient, MANuscript. Tap the stressed beat.' },
  { sentence: 'I thought you thought I had bought the tickets.', target: 'Connected speech', tip: 'Link words: “thought_you”, “bought_the”. Schwa in “you” and “the” when hurried.' },
  { sentence: 'A vivid, serene, and meticulous scholar.', target: 'Three-word rhythm', tip: 'Equal beats: VIVid, seRENE, meTIculous. Pause slightly between adjectives.' },
]

export const WRITING_PROMPTS = [
  { id: 'w-a1', level: 'A1', title: 'Introduce Yourself', brief: 'Write your name, where you are from, what you do, and one thing you like. 40–60 words.', hints: ['I am…', 'I am from…', 'I like…', 'My favourite… is…'], model: 'My name is Leo. I am from Brazil and I am a student. I like football and music. My favourite food is pizza.' },
  { id: 'w-a2', level: 'A2', title: 'A Memorable Day', brief: 'Describe a memorable day in your life. Use past simple. 80–100 words.', hints: ['Last year…', 'First, we…', 'Then…', 'It was special because…'], model: 'Last spring we travelled to the mountains. First, the sun came out and we climbed a small hill. Then we ate lunch by a lake. It was special because my whole family was together.' },
  { id: 'w-b1', level: 'B1', title: 'Opinion Paragraph', brief: 'Should school uniforms be compulsory? Give your opinion with two reasons and a conclusion. 120–150 words.', hints: ['In my opinion…', 'Firstly…', 'Moreover…', 'In conclusion…'], model: 'In my opinion, school uniforms should not be compulsory. Firstly, they remove students’ freedom to express their identity. Moreover, many families struggle to afford specific uniforms. In conclusion, schools would do better to focus on teaching quality.' },
  { id: 'w-b2', level: 'B2', title: 'Argumentative Opening', brief: 'Write the opening paragraph of an argumentative essay on technology and attention. State your thesis clearly.', hints: ['It is widely argued that…', 'However…', 'This essay argues that…'], model: 'It is widely argued that digital technology has fragmented human attention. However, the problem lies less in the devices themselves than in the business models that profit from distraction. This essay argues that attention can be reclaimed through deliberate design and habit.' },
  { id: 'w-c1', level: 'C1', title: 'Critical Summary', brief: 'Summarise a complex issue in formal academic register. Use nominalisation and hedging.', hints: ['The evidence suggests…', 'It is widely acknowledged that…', 'A significant consequence is…'], model: 'The evidence suggests a gradual but significant shift in reading habits. It is widely acknowledged that comprehension suffers when texts are skimmed rather than studied; a direct consequence is the weakening of sustained argument.' },
  { id: 'w-c2', level: 'C2', title: 'A Philosophical Reflection', brief: 'Write a short philosophical reflection in literary prose. Use periodic sentences and precise diction.', hints: ['Only when… does…', 'What we call… is…', 'Perhaps…'], model: 'What we call silence is rarely empty. Only when habit loosens its hold does the mind hear itself think — and perhaps that hearing, fragile and brief, is the beginning of every honest sentence.' },
]

export const ERROR_CASES = [
  { id: 'e1', wrong: 'She don\'t knows how to speaks English because she have never studied it properly.', corrected: 'She doesn\'t know how to speak English because she has never studied it properly.',
    fixes: [
      { wrong: 'don\'t', right: 'doesn\'t', why: 'Third-person singular negative is “doesn’t”.' },
      { wrong: 'knows', right: 'know', why: 'After an auxiliary (doesn’t), the main verb takes base form.' },
      { wrong: 'to speaks', right: 'to speak', why: 'The infinitive uses the base form: to speak.' },
      { wrong: 'have', right: 'has', why: 'She (singular) takes “has”.' },
    ], tag: 'agreement' },
  { id: 'e2', wrong: 'I has went to London yesterday and buyed a beautiful map.', corrected: 'I went to London yesterday and bought a beautiful map.',
    fixes: [
      { wrong: 'has went', right: 'went', why: 'Past simple with “yesterday”: no auxiliary needed; go→went.' },
      { wrong: 'buyed', right: 'bought', why: 'Buy is irregular: buy→bought.' },
    ], tag: 'tenses' },
  { id: 'e3', wrong: 'If I will have money, I would buy a house near the sea.', corrected: 'If I had money, I would buy a house near the sea.',
    fixes: [
      { wrong: 'If I will have', right: 'If I had', why: 'Second conditional: past form in if-clause, would in main clause.' },
    ], tag: 'conditionals' },
  { id: 'e4', wrong: 'i live in paris since three years and i love it here.', corrected: 'I have lived in Paris for three years and I love it here.',
    fixes: [
      { wrong: 'i / paris', right: 'I / Paris', why: 'Capitalise “I” and proper places.' },
      { wrong: 'live … since three years', right: 'have lived … for three years', why: 'Duration up to now: present perfect + “for”.' },
    ], tag: 'punctuation' },
  { id: 'e5', wrong: 'The informations was very usefull for my researches.', corrected: 'The information was very useful for my research.',
    fixes: [
      { wrong: 'informations', right: 'information', why: 'Uncountable: no plural -s.' },
      { wrong: 'was', right: 'was (correct verb, wrong subject form)', why: 'Information is singular — was agrees once noun is fixed.' },
      { wrong: 'usefull', right: 'useful', why: 'Spelling: useful (one l in -ful after use).' },
      { wrong: 'researches', right: 'research', why: 'Research is uncountable here.' },
    ], tag: 'spelling' },
  { id: 'e6', wrong: 'He asked where do I live now.', corrected: 'He asked where I lived then. (reported later) — or “…where I live” if reporting the same moment.',
    fixes: [
      { wrong: 'where do I live', right: 'where I lived', why: 'Reported questions: statement order, backshifted verb.' },
    ], tag: 'reported' },
  { id: 'e7', wrong: 'She is married with a doctor and has lived in Spain since 5 years.', corrected: 'She is married to a doctor and has lived in Spain for five years.',
    fixes: [
      { wrong: 'married with', right: 'married to', why: 'Collocation: married to someone.' },
      { wrong: 'since 5 years', right: 'for five years', why: 'Duration: for. (Since + point: since 2019.)' },
    ], tag: 'prepositions' },
  { id: 'e8', wrong: 'Me and him goes to the library every days.', corrected: 'He and I go to the library every day.',
    fixes: [
      { wrong: 'Me and him', right: 'He and I', why: 'Subjects take subject pronouns, politely ordered.' },
      { wrong: 'goes', right: 'go', why: 'Compound plural subject → base verb.' },
      { wrong: 'every days', right: 'every day', why: '“Every” + singular noun.' },
    ], tag: 'pronouns' },
]

export const ASSESSMENT_BANK: Exercise[] = [
  { id: 'as1', kind: 'mcq', prompt: '“She ___ to the gym every Tuesday.”', options: ['go', 'goes', 'going'], answer: 'goes', explanation: 'Third-person singular present: goes.', tag: 'agreement' },
  { id: 'as2', kind: 'mcq', prompt: '“I have ___ my keys!” (just discovered)', options: ['lost', 'lose', 'losing'], answer: 'lost', explanation: 'Present perfect result: have lost.', tag: 'tenses' },
  { id: 'as3', kind: 'mcq', prompt: '“___ you like a cup of tea?” (polite offer)', options: ['Would', 'Shall to', 'Must'], answer: 'Would', explanation: '“Would you like…?” is the polite offer form.', tag: 'modals' },
  { id: 'as4', kind: 'fill', prompt: '“He is an ___ (honest) man.” — write “an” or “a”: ___ honest man', answer: 'an', accepted: ['an'], explanation: 'Honest begins with a vowel sound (h silent) → an honest man.', tag: 'articles' },
  { id: 'as5', kind: 'mcq', prompt: '“The report ___ yesterday.”', options: ['was published', 'published', 'publishes'], answer: 'was published', explanation: 'Past passive: was + published.', tag: 'passive' },
  { id: 'as6', kind: 'mcq', prompt: '“If she had driven carefully, she ___ crashed.”', options: ['would not have', 'will not have', 'does not'], answer: 'would not have', explanation: 'Third conditional: would have + participle.', tag: 'conditionals' },
  { id: 'as7', kind: 'fill', prompt: '“They arrived ___ the station at noon.”', answer: 'at', accepted: ['at'], explanation: 'Arrive at a place (station); arrive in a city.', tag: 'prepositions' },
  { id: 'as8', kind: 'mcq', prompt: '“This is ___ than that one.” (good)', options: ['better', 'more good', 'best'], answer: 'better', explanation: 'Comparative of good is better.', tag: 'comparison' },
  { id: 'as9', kind: 'mcq', prompt: 'Choose the synonym of “meticulous”:', options: ['careless', 'thorough', 'hurried'], answer: 'thorough', explanation: 'Meticulous = very careful and thorough.', tag: 'vocabulary' },
  { id: 'as10', kind: 'mcq', prompt: '“She said she ___ tired.” (reported)', options: ['is', 'was', 'am'], answer: 'was', explanation: 'Backshift present → past.', tag: 'reported' },
  { id: 'as11', kind: 'fill', prompt: '“I look forward ___ hearing from you.”', answer: 'to', accepted: ['to'], explanation: '“Look forward to” + gerund: to hearing.', tag: 'gerund' },
  { id: 'as12', kind: 'mcq', prompt: 'Punctuation: “After dinner ___ we walked home.”', options: ['After dinner, we walked home.', 'After dinner we walked, home.', 'After, dinner we walked home.'], answer: 'After dinner, we walked home.', explanation: 'Introductory phrase takes a comma.', tag: 'punctuation' },
  { id: 'as13', kind: 'mcq', prompt: '“Rarely ___ I seen such chaos.”', options: ['have', 'do', 'has'], answer: 'have', explanation: 'Inversion after rarely: have I seen.', tag: 'wordorder' },
  { id: 'as14', kind: 'fill', prompt: '“The cat cleaned ___.” (itself/himself)', answer: 'itself', accepted: ['itself'], explanation: 'Animals/objects take itself.', tag: 'pronouns' },
  { id: 'as15', kind: 'mcq', prompt: '“___ people attended than expected.”', options: ['Fewer', 'Less', 'Least'], answer: 'Fewer', explanation: 'People countable → fewer.', tag: 'wordorder' },
  { id: 'as16', kind: 'mcq', prompt: '“He runs ___ than his sister.”', options: ['quickly', 'more quickly', 'quick'], answer: 'more quickly', explanation: 'Adverb comparative for two-syllable adverbs: more quickly.', tag: 'comparison' },
]
