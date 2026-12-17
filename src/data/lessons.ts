import type { Lesson, Level } from '../types'

export const LESSONS: Record<string, Lesson> = {
  // ---------- A1 ----------
  'a1-hello': {
    id: 'a1-hello', title: 'Hello — Greetings & Introducing Yourself', minutes: 6,
    concept: 'English opens with simple, ritual phrases. A greeting is not just information — it is a social key. “Hello”, “Good morning” and “How are you?” tell the other person: I see you, I am friendly, let us begin.',
    purpose: 'By the end of this lesson you can greet someone, say your name, and ask how they are — the first complete conversation in English.',
    structure: 'Greeting + “I am” + name  →  “Hello. I am Ana.”\nQuestion: “What is your name?”  Answer: “My name is Ana.”\nPolite reply: “How are you?” → “I am well, thank you.”',
    examples: ['Hello! I am Ana. What is your name?', 'Good morning, Mr Harris.', 'Nice to meet you. I am from Spain.', 'How are you? — I am fine, thank you. And you?'],
    mistakes: [
      { wrong: 'I am is Ana.', right: 'I am Ana.', why: '“I am” already contains the verb. One verb is enough.' },
      { wrong: 'What is you name?', right: 'What is your name?', why: 'We use “your” (possessive) before a noun: your name, your book.' },
    ],
    exercises: [
      { id: 'h1', kind: 'mcq', prompt: '“Hello! ___ name is Leo.”', options: ['Me', 'My', 'I'], answer: 'My', explanation: 'Before a noun (name) we need a possessive adjective: my name, your book, her house.', tag: 'pronouns' },
      { id: 'h2', kind: 'fill', prompt: 'Complete: “Nice ___ meet you.”', answer: 'to', accepted: ['to'], explanation: '“Nice to meet you” is a fixed polite phrase.', tag: 'vocabulary' },
      { id: 'h3', kind: 'mcq', prompt: 'Which is correct?', options: ['I am is from Italy.', 'I am from Italy.', 'Am I from Italy.'], answer: 'I am from Italy.', explanation: 'Subject + am/is/are + origin. “Am I…?” is a question and needs a question mark.', tag: 'verb-be' },
    ],
  },
  'a1-be': {
    id: 'a1-be', title: 'The Verb “Be” — am / is / are', minutes: 8,
    concept: 'English sentences almost always need a verb. “Be” is the most fundamental verb: it links a person to a description, a place, or a state. “She ___ a doctor.” Without “is”, the sentence has no engine.',
    purpose: 'Mastering am/is/are unlocks thousands of sentences: identities, professions, feelings, locations and descriptions.',
    structure: 'I am  •  he/she/it is  •  you/we/they are\nNegative:  I am not / she isn’t / they aren’t\nQuestion:  Are you ready?  Is she here?',
    examples: ['I am a student.', 'He is tall and kind.', 'They are in London.', 'Is this your coat?', 'We are not tired.'],
    mistakes: [
      { wrong: 'She are a teacher.', right: 'She is a teacher.', why: 'He/she/it (one person) takes “is”. You/we/they take “are”.' },
      { wrong: 'Where you live?', right: 'Where do you live?', why: 'Questions with most verbs need the helper “do”. (“Where are you?” is different — “are” is the main verb there.)' },
    ],
    exercises: [
      { id: 'b1', kind: 'mcq', prompt: '“They ___ from Brazil.”', options: ['is', 'are', 'am'], answer: 'are', explanation: '“They” is plural, so we use “are”.', tag: 'verb-be' },
      { id: 'b2', kind: 'fill', prompt: '“___ she your sister?” (question word)', answer: 'Is', accepted: ['is'], explanation: 'With verb “be”, questions invert: Is she…? Are they…?', tag: 'questions' },
      { id: 'b3', kind: 'mcq', prompt: 'Which is correct?', options: ['He don’t like tea.', 'He doesn’t likes tea.', 'He doesn’t like tea.'], answer: 'He doesn’t like tea.', explanation: 'After doesn’t, the main verb returns to its base form: like, not likes.', tag: 'agreement' },
    ],
  },
  'a1-present': {
    id: 'a1-present', title: 'The Simple Present — Habits & Facts', minutes: 9,
    concept: 'The simple present paints what is generally true: habits, routines and facts. “She drinks tea every morning.” “Water boils at 100°C.” It is the tense of the everyday world.',
    purpose: 'You will describe your daily life, routines and preferences — the core of beginner conversation.',
    structure: 'I/you/we/they + base verb  •  he/she/it + verb + -s\nShe reads.  They read.\nNegative: doesn’t / don’t + base verb',
    examples: ['I wake up at seven.', 'My father works in a hospital.', 'She studies English every day.', 'Birds sing in the morning.'],
    mistakes: [
      { wrong: 'He go to school every day.', right: 'He goes to school every day.', why: 'With he/she/it, add -s (go → goes, watch → watches).' },
      { wrong: 'She don’t speak French.', right: 'She doesn’t speak French.', why: 'Third person singular negative is “doesn’t”, not “don’t”.' },
    ],
    exercises: [
      { id: 'p1', kind: 'mcq', prompt: '“My sister ___ in Paris.”', options: ['live', 'lives', 'living'], answer: 'lives', explanation: 'He/she/it + verb-s: lives.', tag: 'agreement' },
      { id: 'p2', kind: 'fill', prompt: '“She ___ (watch) TV every evening.” — write the verb', answer: 'watches', accepted: ['watches'], explanation: 'Verbs ending in -ch add -es: watch → watches.', tag: 'tenses' },
      { id: 'p3', kind: 'order', prompt: 'Build the sentence: “always / reads / She / before bed / books”', tokens: ['always', 'reads', 'She', 'before bed', 'books'], answer: 'She always reads books before bed', explanation: 'Adverbs of frequency usually sit before the main verb: She always reads…', tag: 'wordorder' },
    ],
  },
  'a1-articles': {
    id: 'a1-articles', title: 'A, An, The — The Small Words That Point', minutes: 8,
    concept: 'Articles are tiny pointers. “A book” means one book, any book. “The book” means the specific book we both know. English listeners need these signals to build a clear picture in their minds.',
    purpose: 'Choosing a/an/the correctly makes your English sound precise rather than approximate. It is one of the most noticeable marks of fluency.',
    structure: 'a + consonant sound: a book, a university\nan + vowel sound: an apple, an hour\na/an = first mention; the = already known / unique',
    examples: ['I saw a dog in the park. The dog was brown.', 'She is an excellent teacher.', 'The sun rises in the east.', 'We stayed at a hotel near the station.'],
    mistakes: [
      { wrong: 'I am teacher.', right: 'I am a teacher.', why: 'Singular countable nouns usually need an article: a teacher, a doctor.' },
      { wrong: 'An university is here.', right: 'A university is here.', why: '“University” begins with a consonant sound /juː/, so use “a”, not “an”.' },
    ],
    exercises: [
      { id: 'a1x', kind: 'mcq', prompt: '“She ate ___ apple for lunch.”', options: ['a', 'an', 'the'], answer: 'an', explanation: '“Apple” begins with a vowel sound, so “an”.', tag: 'articles' },
      { id: 'a2x', kind: 'mcq', prompt: '“Close ___ door, please.” (the only door here)', options: ['a', 'an', 'the'], answer: 'the', explanation: 'A specific, known door in this room → “the”.', tag: 'articles' },
      { id: 'a3x', kind: 'fill', prompt: '“He is ___ engineer.”', answer: 'an', accepted: ['an'], explanation: 'Engineer begins with a vowel sound → an engineer.', tag: 'articles' },
    ],
  },
  'a1-sentences': {
    id: 'a1-sentences', title: 'Building Sentences — Subject + Verb + Object', minutes: 7,
    concept: 'Every English sentence is built on a skeleton: who does what to whom. Once you see the skeleton, you can grow any sentence — however long — without losing your way.',
    purpose: 'This pattern underlies almost all English. Master it and longer, richer sentences become easy rather than intimidating.',
    structure: 'Subject (who) + Verb (does) + Object (what)\n“The cat | chased | the mouse.”\nAdd where/when at the end: “…in the garden yesterday.”',
    examples: ['Maria reads books.', 'The children open the window.', 'We love this city.', 'He gave me a letter yesterday.'],
    mistakes: [
      { wrong: 'Yesterday I have seen a film.', right: 'Yesterday I saw a film.', why: 'Finished past time (yesterday) takes the past simple: saw.' },
      { wrong: 'I to school go every day.', right: 'I go to school every day.', why: 'English order is Subject–Verb–Object: I go to school.' },
    ],
    exercises: [
      { id: 's1', kind: 'order', prompt: 'Build: “books / reads / Anna / every week”', tokens: ['books', 'reads', 'Anna', 'every week'], answer: 'Anna reads books every week', explanation: 'Subject first, then verb, then object, then time.', tag: 'wordorder' },
      { id: 's2', kind: 'mcq', prompt: 'Which is a complete sentence?', options: ['Because she was tired.', 'She went home early.', 'After the long meeting.'], answer: 'She went home early.', explanation: 'The others are fragments — they begin a thought but never finish it.', tag: 'reading' },
    ],
  },
  'a1-everyday': {
    id: 'a1-everyday', title: 'Everyday English — Food, Time & Routines', minutes: 7,
    concept: 'Language lives in ordinary moments: ordering coffee, asking the time, describing your morning. These small exchanges are where English stops being a subject and becomes a tool.',
    purpose: 'Learn the phrase patterns for food, time, days and routines so you can handle daily situations immediately.',
    structure: '“Can I have…?” (polite request)  •  “What time is it?” → “It’s half past seven.”\nDays & months are capitalised: Monday, January.',
    examples: ['Can I have a coffee, please?', 'It is half past eight.', 'We eat lunch at one o’clock.', 'My birthday is in June.'],
    mistakes: [
      { wrong: 'I have 20 years old.', right: 'I am 20 years old.', why: 'Age uses verb “be” in English: I am 20 years old.' },
      { wrong: 'i live in paris.', right: 'I live in Paris.', why: 'Capitalise “I” always, and place names: Paris, Monday, January.' },
    ],
    exercises: [
      { id: 'e1', kind: 'mcq', prompt: 'Choose the polite request:', options: ['Give me coffee.', 'Can I have a coffee, please?', 'I want coffee now.'], answer: 'Can I have a coffee, please?', explanation: '“Can I have…?” + please is the natural polite form.', tag: 'vocabulary' },
      { id: 'e2', kind: 'mcq', prompt: '“___ birthday is in June.”', options: ['She', 'Her', 'Hers'], answer: 'Her', explanation: 'Before a noun (birthday) use the possessive adjective “her”.', tag: 'pronouns' },
    ],
  },
  // ---------- A2 ----------
  'a2-past': {
    id: 'a2-past', title: 'The Past Simple — Telling Your Story', minutes: 9,
    concept: 'The past simple seals an action in finished time. “We travelled to Rome last year.” The door is closed — the action is complete, and the story can move on.',
    purpose: 'Narrate experiences, describe yesterday, talk about your life story — essential for real conversation.',
    structure: 'Regular: verb + -ed (walked, studied)\nIrregular: go→went, see→saw, buy→bought\nQuestion: Did you…?  Negative: didn’t + base verb',
    examples: ['I bought this jacket yesterday.', 'Did you enjoy the film?', 'She didn’t come to the meeting.', 'We played football last Sunday.'],
    mistakes: [
      { wrong: 'Did you went home?', right: 'Did you go home?', why: 'After “did”, the main verb returns to base form: go, not went.' },
      { wrong: 'I have seen him yesterday.', right: 'I saw him yesterday.', why: '“Yesterday” needs past simple, not present perfect.' },
    ],
    exercises: [
      { id: 'ap1', kind: 'mcq', prompt: '“Last night we ___ a wonderful film.”', options: ['watch', 'watched', 'watches'], answer: 'watched', explanation: 'Finished past time (last night) → past simple: watched.', tag: 'tenses' },
      { id: 'ap2', kind: 'fill', prompt: '“She ___ (buy) a new bicycle yesterday.”', answer: 'bought', accepted: ['bought'], explanation: 'Buy is irregular: buy → bought.', tag: 'tenses' },
    ],
  },
  'a2-modals': {
    id: 'a2-modals', title: 'Modal Verbs — can, must, should, would', minutes: 8,
    concept: 'Modals colour a verb with attitude: ability, permission, obligation, advice. “You can go”, “You must stop”, “You should rest.” Same verb, different force.',
    purpose: 'Modals let you ask politely, give advice, state rules and make offers — social English at its most useful.',
    structure: 'modal + base verb (always!)\ncan = ability/permission • must = obligation • should = advice • would = polite/past habit',
    examples: ['Can you help me, please?', 'You must wear a seatbelt.', 'You should see a doctor.', 'Would you like some tea?'],
    mistakes: [
      { wrong: 'You must to stop.', right: 'You must stop.', why: 'After a modal, use the base verb directly — no “to”.' },
      { wrong: 'She cans speak three languages.', right: 'She can speak three languages.', why: 'Modals never take -s in the third person: she can (not cans).' },
    ],
    exercises: [
      { id: 'am1', kind: 'mcq', prompt: '“You look tired. You ___ rest.” (advice)', options: ['must to', 'should', 'can to'], answer: 'should', explanation: 'Advice → should + base verb.', tag: 'modals' },
      { id: 'am2', kind: 'fill', prompt: '“___ you help me with these bags?” (polite request)', answer: 'Can', accepted: ['can', 'could'], explanation: '“Can/Could you…?” makes a polite request.', tag: 'modals' },
    ],
  },
  // ---------- B1 ----------
  'b1-perfect': {
    id: 'b1-perfect', title: 'Present Perfect — The Bridge Between Past and Now', minutes: 10,
    concept: '“I have eaten.” The action is past, but its shadow falls on the present — perhaps you are no longer hungry. The present perfect connects a finished action to now, which is exactly why it has no time word like “yesterday”.',
    purpose: 'Experiences, recent events and unfinished time all live here: “I have visited Japan”, “She has just arrived.”',
    structure: 'have/has + past participle\nI have finished.  She has finished.\nTime words: ever, never, just, already, yet, since, for',
    examples: ['I have lost my keys. (They are still missing now)', 'Have you ever tried sushi?', 'We have lived here since 2020.', 'He hasn’t finished yet.'],
    mistakes: [
      { wrong: 'I have seen him yesterday.', right: 'I saw him yesterday.', why: 'A specific past time (yesterday) breaks the bridge to now — use past simple.' },
      { wrong: 'She has went home.', right: 'She has gone home.', why: 'Present perfect needs the past participle: go → gone.' },
    ],
    exercises: [
      { id: 'bp1', kind: 'mcq', prompt: '“I ___ my homework. I can go out now.”', options: ['finished', 'have finished', 'finishing'], answer: 'have finished', explanation: 'Result matters now (I can go out) → present perfect.', tag: 'tenses' },
      { id: 'bp2', kind: 'mcq', prompt: '“Have you ___ been to Canada?”', options: ['ever', 'yesterday', 'ago'], answer: 'ever', explanation: '“Ever” in questions asks about experience up to now.', tag: 'tenses' },
    ],
  },
  'b1-conditionals': {
    id: 'b1-conditionals', title: 'Conditionals — If This, Then That', minutes: 10,
    concept: 'Conditionals are English’s machinery for imagining. “If it rains, we will stay home” (real future). “If it rained, we would stay home” (imagined). The verb forms shift to show how real the condition feels.',
    purpose: 'Plans, promises, warnings and dreams all use conditionals. They are the grammar of possibility.',
    structure: 'Zero: If + present, present (facts)\nFirst: If + present, will + verb (real future)\nSecond: If + past, would + verb (imaginary present)',
    examples: ['If you heat ice, it melts.', 'If it rains tomorrow, we’ll cancel.', 'If I were rich, I would travel.', 'She would help if she could.'],
    mistakes: [
      { wrong: 'If I will have money, I buy it.', right: 'If I have money, I will buy it.', why: 'After “if” in a first conditional, use present simple — never “will”.' },
      { wrong: 'If I was you, I would apologise.', right: 'If I were you, I would apologise.', why: 'Formal imaginary conditionals use “were” for all persons: if I were you.' },
    ],
    exercises: [
      { id: 'bc1', kind: 'mcq', prompt: '“If she studies hard, she ___ pass.”', options: ['would', 'will', 'had'], answer: 'will', explanation: 'Real future condition → If + present, will + verb.', tag: 'conditionals' },
      { id: 'bc2', kind: 'mcq', prompt: '“If I ___ a bird, I would fly south.”', options: ['am', 'was', 'were'], answer: 'were', explanation: 'Imaginary present → past form; formal English prefers “were”.', tag: 'conditionals' },
    ],
  },
  // ---------- B2 ----------
  'b2-passive': {
    id: 'b2-passive', title: 'The Passive Voice — When the Action Matters Most', minutes: 10,
    concept: 'Sometimes the doer is unknown, obvious, or less important than the result. “The bridge was built in 1880.” The passive turns the sentence around so the thing acted upon takes centre stage.',
    purpose: 'Science, news, formal writing and polite announcements rely on the passive: “Your application has been received.”',
    structure: 'be (in the right tense) + past participle\nis built • was built • has been built • will be built\nAgent (by…) only when the doer matters.',
    examples: ['This room is cleaned every day.', 'The novel was published in 1952.', 'Mistakes were made.', 'You will be contacted soon.'],
    mistakes: [
      { wrong: 'The letter was wrote by Ana.', right: 'The letter was written by Ana.', why: 'Passive needs the past participle: write → written.' },
      { wrong: 'English is speaking here.', right: 'English is spoken here.', why: 'Passive = be + participle. “Speaking” would make English the speaker.' },
    ],
    exercises: [
      { id: 'bpa1', kind: 'mcq', prompt: '“The windows ___ yesterday.”', options: ['were cleaned', 'cleaned', 'have clean'], answer: 'were cleaned', explanation: 'Past passive: were + past participle (cleaned).', tag: 'passive' },
      { id: 'bpa2', kind: 'fill', prompt: '“My car ___ (repair) last week.”', answer: 'was repaired', accepted: ['was repaired'], explanation: 'Singular past passive: was + repaired.', tag: 'passive' },
    ],
  },
  'b2-reported': {
    id: 'b2-reported', title: 'Reported Speech — Carrying Words Across Time', minutes: 10,
    concept: '“I am tired,” she said. Later you repeat it: “She said she was tired.” The words travelled through time, so the verb shifts back — English keeps a kind of grammatical echo.',
    purpose: 'News, essays and everyday accuracy (“He said he would call”) all depend on reported speech.',
    structure: '“I will come” → he said he would come\n“I am busy” → she said she was busy\nQuestions: she asked where I lived. (no question mark, no inversion)',
    examples: ['He said he was hungry.', 'She asked if I liked tea.', 'They told us to wait.', 'Ana said she had finished.'],
    mistakes: [
      { wrong: 'She asked where do I live.', right: 'She asked where I lived.', why: 'Reported questions use statement order and backshift: I lived.' },
      { wrong: 'He said that he will come.', right: 'He said that he would come.', why: 'After past reporting verb “said”, will backshifts to would.' },
    ],
    exercises: [
      { id: 'br1', kind: 'mcq', prompt: 'He said: “I am busy.” → He said he ___ busy.', options: ['is', 'was', 'be'], answer: 'was', explanation: 'Backshift: am → was after a past reporting verb.', tag: 'reported' },
      { id: 'br2', kind: 'mcq', prompt: 'She asked: “Where do you live?” → She asked where I ___.', options: ['live', 'lived', 'do live'], answer: 'lived', explanation: 'Reported question: statement order + backshifted verb.', tag: 'reported' },
    ],
  },
  // ---------- C1 ----------
  'c1-inversion': {
    id: 'c1-inversion', title: 'Inversion — Grammar as Oratory', minutes: 11,
    concept: '“Never have I seen such beauty.” By flipping subject and auxiliary, English creates emphasis worthy of a speech. Inversion is how formal English performs emphasis instead of merely stating it.',
    purpose: 'In essays, speeches and examinations, inversion signals sophisticated control: “Not only… but also…”, “Rarely does she…”.',
    structure: 'Negative adverbial + auxiliary + subject + verb\nNever have I… • Rarely does he… • Not only did she… but she also…\nEnd: “…did she also win.” (inversion only in first clause)',
    examples: ['Never have I read a finer novel.', 'Only after months did he reply.', 'Not only was he late, he also forgot the keys.', 'Under no circumstances should you sign.'],
    mistakes: [
      { wrong: 'Never I have seen snow.', right: 'Never have I seen snow.', why: 'Fronted negative adverbial triggers inversion: auxiliary before subject.' },
      { wrong: 'Hardly had we arrived when did the phone ring.', right: 'Hardly had we arrived when the phone rang.', why: 'Inversion belongs in the “hardly” clause, not the “when” clause.' },
    ],
    exercises: [
      { id: 'ci1', kind: 'mcq', prompt: '“Rarely ___ such honesty.”', options: ['we see', 'do we see', 'we do see'], answer: 'do we see', explanation: 'Fronted “rarely” → auxiliary “do” before subject.', tag: 'wordorder' },
      { id: 'ci2', kind: 'mcq', prompt: '“Not only ___ late, he also brought no gifts.”', options: ['he was', 'was he', 'he is'], answer: 'was he', explanation: '“Not only” triggers inversion in the first clause.', tag: 'wordorder' },
    ],
  },
  'c1-register': {
    id: 'c1-register', title: 'Register & Precision — Saying It Exactly Right', minutes: 10,
    concept: 'Between “big”, “large”, “substantial” and “vast” lies meaning. Advanced English is largely the art of choosing the word whose shade matches your intention — and the structure whose formality matches your audience.',
    purpose: 'Academic and professional writing demand nominalisation, hedging and precise collocations: “investigate” not “look into” in a report.',
    structure: 'Noun-heavy for formal: “The investigation of…”\nHedging: “It appears that…”, “evidence suggests…”\nCollocation: “draw a conclusion”, “pose a threat”',
    examples: ['The findings suggest a gradual decline.', 'We conducted an investigation.', 'This poses a significant risk.', 'It is widely acknowledged that…'],
    mistakes: [
      { wrong: 'A lot of people think the thing is bad.', right: 'Many researchers consider the outcome unfavourable.', why: 'Formal register replaces vague words with precise, academic ones.' },
      { wrong: 'Do a research.', right: 'Conduct research / do research (uncountable, no “a”).', why: '“Research” is uncountable here; and “conduct” is the formal collocation.' },
    ],
    exercises: [
      { id: 'cr1', kind: 'mcq', prompt: 'Most formal (academic):', options: ['Loads of studies show…', 'Numerous studies indicate…', 'A bunch of studies say…'], answer: 'Numerous studies indicate…', explanation: '“Numerous… indicate” is precise and formal; the others are conversational.', tag: 'vocabulary' },
      { id: 'cr2', kind: 'mcq', prompt: 'Correct collocation: “___ a conclusion”', options: ['make', 'draw', 'do'], answer: 'draw', explanation: 'English collocation is “draw a conclusion”.', tag: 'vocabulary' },
    ],
  },
  // ---------- C2 ----------
  'c2-subtle': {
    id: 'c2-subtle', title: 'Subtle Distinctions — less/fewer, say/tell, raise/rise', minutes: 11,
    concept: 'At the summit, grammar becomes semantics: “fewer mistakes” but “less water”; “she said” but “she told me”. These are not pedantry — they are the difference between precision and fog.',
    purpose: 'Master countable/uncountable logic, transitivity and near-synonym shade — the marks of truly proficient English.',
    structure: 'fewer + countable • less + uncountable\nsay (something) / tell + person\nrise (no object) / raise (with object)',
    examples: ['Fewer than ten students passed.', 'There is less traffic at dawn.', 'She told him the truth.', 'Prices are rising; they raised prices.'],
    mistakes: [
      { wrong: 'Less people came today.', right: 'Fewer people came today.', why: '“People” can be counted → fewer.' },
      { wrong: 'She said me she was tired.', right: 'She told me she was tired.', why: '“Tell” must have a person after it; “say” does not.' },
    ],
    exercises: [
      { id: 'cs1', kind: 'mcq', prompt: '“___ mistakes than last time.”', options: ['Less', 'Fewer', 'Least'], answer: 'Fewer', explanation: 'Mistakes are countable → fewer.', tag: 'wordorder' },
      { id: 'cs2', kind: 'mcq', prompt: '“He ___ me that he was leaving.”', options: ['said', 'told', 'spoke'], answer: 'told', explanation: '“Tell + person” is required here: told me.', tag: 'pronouns' },
    ],
  },
  'c2-rhetoric': {
    id: 'c2-rhetoric', title: 'Rhetoric — Parallelism, Anaphora & the Periodic Sentence', minutes: 12,
    concept: '“It was the best of times, it was the worst of times.” Rhetorical structures shape not just meaning but music. Parallelism and repetition make an argument unforgettable.',
    purpose: 'For speeches, essays and literary writing: build sentences whose architecture carries the argument.',
    structure: 'Parallelism: “to read, to write, to think”\nAnaphora: repeat the opening — “We shall… We shall…”\nPeriodic: hold the verb to the end for suspense.',
    examples: ['She came, she saw, she conquered.', 'Now is the time to act; now is the time to heal.', 'What we think, we become.', 'Not what the sentence says, but what it implies…'],
    mistakes: [
      { wrong: 'She likes reading, to swim, and cooking.', right: 'She likes reading, swimming, and cooking.', why: 'Parallel structure: three gerunds in a row.' },
      { wrong: 'He is not only brave but also he is kind.', right: 'He is not only brave but also kind.', why: '“Not only… but also…” joins matching parts: brave / kind.' },
    ],
    exercises: [
      { id: 'cc1', kind: 'mcq', prompt: 'Parallel: “He enjoys ___ , painting and hiking.”', options: ['to read', 'reading', 'read'], answer: 'reading', explanation: 'Match the -ing forms: reading, painting, hiking.', tag: 'gerund' },
      { id: 'cc2', kind: 'mcq', prompt: '“Not only eloquent, she is also ___.”', options: ['wise', 'wisdom', 'is wise'], answer: 'wise', explanation: '“Eloquent” is an adjective; the parallel partner must be too: wise.', tag: 'comparison' },
    ],
  },
}

export const LEVELS: Level[] = [
  { code: 'A1', name: 'Beginner', title: 'The First Words', theme: 'Discovering English', goal: 'Introduce yourself, understand simple statements, and communicate basic personal information.',
    objectives: ['Greet and introduce yourself', 'Use am/is/are and the simple present', 'Ask basic questions', 'Handle everyday words: family, food, time, colours'],
    modules: [
      { title: 'I. Understanding English', topics: ['What is language?', 'Alphabet, vowels & consonants', 'Uppercase & lowercase', 'Basic sentence structure'], lessonId: 'a1-hello' },
      { title: 'II. Introducing Yourself', topics: ['Greetings', 'Names & nationalities', 'Subject pronouns', 'Verb “be”', 'Basic questions'], lessonId: 'a1-be' },
      { title: 'III. Everyday Grammar', topics: ['Nouns & plurals', 'Articles a/an/the', 'Possessive adjectives', 'Simple present'], lessonId: 'a1-present' },
      { title: 'IV. Everyday Life', topics: ['Family & friends', 'Food & numbers', 'Time, days & months', 'Colours & objects'], lessonId: 'a1-everyday' },
      { title: 'V. Building Sentences', topics: ['Subject + Verb + Object', 'Negatives & questions', 'WH-questions', 'Basic prepositions'], lessonId: 'a1-sentences' },
      { title: 'VI. Articles in Practice', topics: ['a / an / the', 'First mention vs known', 'Giving descriptions'], lessonId: 'a1-articles' },
    ] },
  { code: 'A2', name: 'Elementary', title: 'Building Confidence', theme: 'Making English part of everyday life', goal: 'Handle routine conversations and describe familiar situations: past events, plans, preferences.',
    objectives: ['Past simple & present continuous', 'Comparatives & superlatives', 'Modal verbs for polite requests', 'Short paragraphs and emails'],
    modules: [
      { title: 'I. Grammar Development', topics: ['Present continuous', 'Past simple', 'Future expressions', 'Countable & uncountable'], lessonId: 'a2-past' },
      { title: 'II. Sentence Expansion', topics: ['Object & possessive pronouns', 'Adverbs of frequency', 'Modal verbs', 'Imperatives'], lessonId: 'a2-modals' },
      { title: 'III. Everyday Communication', topics: ['Hobbies & experiences', 'Travel & shopping', 'Invitations & suggestions'] },
      { title: 'IV. Reading & Writing', topics: ['Short paragraphs', 'Personal emails', 'Descriptions & short stories'] },
    ] },
  { code: 'B1', name: 'Intermediate', title: 'Independent Communication', theme: 'Finding your voice', goal: 'Communicate independently in familiar situations and grasp the main points of clear standard English.',
    objectives: ['Present perfect vs past simple', 'Conditionals & passive voice', 'Relative clauses & reported speech', 'Opinion paragraphs & narration'],
    modules: [
      { title: 'I. Intermediate Grammar', topics: ['Present perfect continuous', 'Past perfect', 'First & second conditionals', 'Gerunds & infinitives'], lessonId: 'b1-perfect' },
      { title: 'II. Complex Sentences', topics: ['Relative clauses', 'Reported speech', 'Passive voice', 'Question tags'], lessonId: 'b1-conditionals' },
      { title: 'III. Vocabulary Expansion', topics: ['Personality & emotions', 'Technology & environment', 'Work, health & culture'] },
      { title: 'IV. Reading & Writing', topics: ['Newspaper articles', 'Summarisation', 'Narrative writing'] },
    ] },
  { code: 'B2', name: 'Upper Intermediate', title: 'The Art of Expression', theme: 'Thinking and communicating with sophistication', goal: 'Discuss complex topics and produce clear, detailed writing on a wide range of subjects.',
    objectives: ['Advanced passive & causatives', 'Third & mixed conditionals', 'Participle clauses & cleft sentences', 'Argumentative essays'],
    modules: [
      { title: 'I. Advanced Grammar', topics: ['Third conditional', 'Causative structures', 'Inversion introduction', 'Advanced relative clauses'], lessonId: 'b2-passive' },
      { title: 'II. Advanced Vocabulary', topics: ['Collocations & phrasal verbs', 'Idioms', 'Word families & affixes'] },
      { title: 'III. Communication', topics: ['Debating & persuasion', 'Presentations', 'Defending arguments'], lessonId: 'b2-reported' },
      { title: 'IV. Writing Mastery', topics: ['Argumentative essays', 'Reports & reviews', 'Formal correspondence'] },
    ] },
  { code: 'C1', name: 'Advanced', title: 'Advanced Mastery', theme: 'The architecture of eloquence', goal: 'Understand demanding texts, communicate spontaneously, and produce well-structured writing on complex subjects.',
    objectives: ['Advanced inversion & subjunctive', 'Nominalisation & ellipsis', 'Rhetoric: ethos, pathos, logos', 'Critical academic writing'],
    modules: [
      { title: 'I. Sophisticated Grammar', topics: ['Advanced inversion', 'Subjunctive', 'Nominalisation', 'Discourse markers'], lessonId: 'c1-inversion' },
      { title: 'II. Vocabulary Precision', topics: ['Nuanced synonyms', 'Academic vocabulary', 'Register variation'], lessonId: 'c1-register' },
      { title: 'III. Rhetoric & Eloquence', topics: ['Metaphor & irony', 'Parallelism & anaphora', 'Persuasive rhetoric'] },
      { title: 'IV. Academic English', topics: ['Research writing', 'Critical analysis', 'Synthesising evidence'] },
    ] },
  { code: 'C2', name: 'Proficient', title: 'The Master of Language', theme: 'Beyond fluency. Towards mastery.', goal: 'Understand virtually everything and express complex ideas with exceptional precision and flexibility.',
    objectives: ['Subtle semantic distinctions', 'Shakespearean & literary language', 'Advanced rhetoric & satire', 'Writing like an author'],
    modules: [
      { title: 'I. Linguistic Precision', topics: ['Ambiguity & polysemy', 'Idiomatic precision', 'Contextual interpretation'], lessonId: 'c2-subtle' },
      { title: 'II. Literary Mastery', topics: ['Shakespeare', 'Victorian & modernist literature', 'Poetry & complex prose'] },
      { title: 'III. Advanced Rhetoric', topics: ['Classical devices', 'Stylistic manipulation', 'Persuasive storytelling'], lessonId: 'c2-rhetoric' },
      { title: 'IV. Writing Like an Author', topics: ['Literary criticism', 'Philosophical essays', 'Poetry & short stories'] },
    ] },
]

export const allLessons = (): Lesson[] => Object.values(LESSONS)
