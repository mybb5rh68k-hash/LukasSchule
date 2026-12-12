// ---------- PASSIV ----------
// fill: Lücke füllen | tr: Aktiv → Passiv umformen | mc: Multiple Choice
window.PASSIVE = [
  // Simple Present Passive
  { id: 'p1', t: 'fill', tense: 'Simple Present', s: 'Haggis ___ with mashed potatoes. (often / eat)', a: ['is often eaten'] },
  { id: 'p2', t: 'fill', tense: 'Simple Present', s: 'Kilts ___ at weddings in Scotland. (wear)', a: ['are worn'] },
  { id: 'p3', t: 'fill', tense: 'Simple Present', s: 'Tartan ___ in many different colours. (make)', a: ['is made'] },
  { id: 'p4', t: 'fill', tense: 'Simple Present', s: 'The castle ___ by thousands of people every day. (visit)', a: ['is visited'] },
  { id: 'p5', t: 'fill', tense: 'Simple Present', s: 'English and Gaelic ___ in Scotland. (speak)', a: ['are spoken'] },
  { id: 'p6', t: 'fill', tense: 'Simple Present', s: 'Fireworks ___ at midnight on New Year\'s Eve. (set off)', a: ['are set off'] },
  { id: 'p7', t: 'fill', tense: 'Simple Present', s: 'This sauce ___ without meat. (make)', a: ['is made'] },
  { id: 'p8', t: 'fill', tense: 'Simple Present', s: 'Pictures of the thistle ___ everywhere in Scotland. (see)', a: ['are seen'] },
  // Simple Past Passive
  { id: 'p9', t: 'fill', tense: 'Simple Past', s: 'Dolly the sheep ___ in Scotland in 1996. (clone)', a: ['was cloned'] },
  { id: 'p10', t: 'fill', tense: 'Simple Past', s: 'The first TV pictures ___ by John Logie Baird in 1926. (show)', a: ['were shown'] },
  { id: 'p11', t: 'fill', tense: 'Simple Past', s: 'The old houses ___ many years ago. (pull down)', a: ['were pulled down'] },
  { id: 'p12', t: 'fill', tense: 'Simple Past', s: 'Penicillin ___ by Alexander Fleming in 1928. (discover)', a: ['was discovered'] },
  { id: 'p13', t: 'fill', tense: 'Simple Past', s: 'England and Scotland ___ as one country in 1707. (join)', a: ['were joined'] },
  { id: 'p14', t: 'fill', tense: 'Simple Past', s: 'The telephone ___ by Alexander Graham Bell. (invent)', a: ['was invented'] },
  { id: 'p15', t: 'fill', tense: 'Simple Past', s: 'King Edward\'s soldiers ___ by Robert the Bruce. (defeat)', a: ['were defeated'] },
  { id: 'p16', t: 'fill', tense: 'Simple Past', s: 'The new part of the castle ___ in the 12th century. (not build)', a: ['was not built'] },
  { id: 'p17', t: 'fill', tense: 'Simple Past', s: 'The bagpipe player ___ again. (never / see)', a: ['was never seen'] },
  // Present Perfect Passive
  { id: 'p18', t: 'fill', tense: 'Present Perfect', s: 'A new photo of Nessie ___ . (take)', a: ['has been taken'] },
  { id: 'p19', t: 'fill', tense: 'Present Perfect', s: 'Lots of new ships ___ in Glasgow this year. (build)', a: ['have been built'] },
  { id: 'p20', t: 'fill', tense: 'Present Perfect', s: 'All the festival tickets ___ . (already / sell)', a: ['have already been sold'] },
  { id: 'p21', t: 'fill', tense: 'Present Perfect', s: 'The monster ___ yet. (not find)', a: ['has not been found'] },
  { id: 'p22', t: 'fill', tense: 'Present Perfect', s: 'Fireworks ___ in our park. (ban)', a: ['have been banned'] },
  { id: 'p23', t: 'fill', tense: 'Present Perfect', s: 'Strange music ___ in the tunnels since then. (hear)', a: ['has been heard'] },
  { id: 'p24', t: 'fill', tense: 'Present Perfect', s: 'The narrow streets ___ \'closes\' for hundreds of years. (call)', a: ['have been called'] },
  { id: 'p25', t: 'fill', tense: 'Present Perfect', s: 'Our tests ___ yet. (not mark)', a: ['have not been marked'] },
  // Multiple Choice
  { id: 'p26', t: 'mc', tense: 'Regel', s: 'Passiv = eine Form von „be“ + …', o: ['Past Participle (3. Form)', 'Simple Past (2. Form)', 'Infinitiv', '-ing-Form'], a: 0 },
  { id: 'p27', t: 'mc', tense: 'Regel', s: 'Welche Form ist Present Perfect Passiv?', o: ['has been built', 'was built', 'is built', 'has built'], a: 0 },
  { id: 'p28', t: 'mc', tense: 'Regel', s: 'Welche Form ist Simple Past Passiv?', o: ['were sold', 'are sold', 'have been sold', 'sold'], a: 0 },
  { id: 'p29', t: 'mc', tense: 'Simple Present', s: 'Kilts ___ by many Scottish men at weddings.', o: ['are worn', 'is worn', 'are wear', 'wore'], a: 0 },
  { id: 'p30', t: 'mc', tense: 'Simple Past', s: 'The first television ___ in the 1920s.', o: ['was invented', 'is invented', 'has invented', 'invented'], a: 0 },
  { id: 'p31', t: 'mc', tense: 'by-agent', s: 'Wann benutzt man den by-agent?', o: ['Wenn wichtig ist, WER es getan hat', 'Immer, in jedem Passivsatz', 'Nur im Simple Past', 'Wenn der Täter „people“ oder „someone“ ist'], a: 0 },
  { id: 'p32', t: 'mc', tense: 'by-agent', s: 'Welcher Passivsatz ist am besten?', o: ['English is spoken in Scotland.', 'English is spoken by people in Scotland.', 'English is speaking in Scotland.', 'English spoken in Scotland.'], a: 0 },
  { id: 'p33', t: 'mc', tense: 'by-agent', s: 'The Harry Potter books were written ___ J. K. Rowling.', o: ['by', 'from', 'of', 'with'], a: 0 },
  { id: 'p34', t: 'mc', tense: 'Present Perfect', s: 'Look! My bike ___ !', o: ['has been stolen', 'has stolen', 'was steal', 'is stealing'], a: 0 },
  { id: 'p35', t: 'mc', tense: 'Zeit erkennen', s: '„The bridge has been repaired.“ – Welche Zeit?', o: ['Present Perfect Passiv', 'Simple Past Passiv', 'Simple Present Passiv', 'Present Perfect Aktiv'], a: 0 },
  { id: 'p36', t: 'mc', tense: 'Zeit erkennen', s: '„Haggis is eaten on Burns Night.“ – Welche Zeit?', o: ['Simple Present Passiv', 'Simple Past Passiv', 'Present Perfect Passiv', 'Simple Present Aktiv'], a: 0 },
  // Aktiv -> Passiv
  { id: 'p37', t: 'tr', tense: 'Simple Present', agent: false, s: 'People eat haggis on Burns Night.', a: ['Haggis is eaten on Burns Night.', 'On Burns Night haggis is eaten.'] },
  { id: 'p38', t: 'tr', tense: 'Simple Past', agent: true, s: 'Scientists cloned Dolly the sheep in 1996.', a: ['Dolly the sheep was cloned by scientists in 1996.', 'In 1996 Dolly the sheep was cloned by scientists.', 'Dolly the sheep was cloned in 1996 by scientists.'] },
  { id: 'p39', t: 'tr', tense: 'Simple Past', agent: true, s: 'John Logie Baird invented the television.', a: ['The television was invented by John Logie Baird.', 'Television was invented by John Logie Baird.'] },
  { id: 'p40', t: 'tr', tense: 'Present Perfect', agent: false, s: 'Someone has stolen my bike.', a: ['My bike has been stolen.'] },
  { id: 'p41', t: 'tr', tense: 'Simple Past', agent: false, s: 'They built the castle in the 12th century.', a: ['The castle was built in the 12th century.', 'In the 12th century the castle was built.'] },
  { id: 'p42', t: 'tr', tense: 'Simple Present', agent: true, s: 'Millions of tourists visit Edinburgh every year.', a: ['Edinburgh is visited by millions of tourists every year.', 'Every year Edinburgh is visited by millions of tourists.'] },
  { id: 'p43', t: 'tr', tense: 'Present Perfect', agent: true, s: 'The government has banned fireworks in the park.', a: ['Fireworks have been banned in the park by the government.', 'Fireworks have been banned by the government in the park.'] },
  { id: 'p44', t: 'tr', tense: 'Simple Past', agent: false, s: 'Somebody pulled down the old house.', a: ['The old house was pulled down.'] },
  { id: 'p45', t: 'tr', tense: 'Simple Present', agent: false, s: 'They sell kilts in this shop.', a: ['Kilts are sold in this shop.', 'In this shop kilts are sold.'] },
  { id: 'p46', t: 'tr', tense: 'Present Perfect', agent: true, s: 'A tourist has taken a new photo of the monster.', a: ['A new photo of the monster has been taken by a tourist.'] },
  { id: 'p47', t: 'tr', tense: 'Simple Present', agent: true, s: 'My grandma makes the best sauce.', a: ['The best sauce is made by my grandma.'] },
  { id: 'p48', t: 'tr', tense: 'Present Perfect', agent: false, s: 'People have seen many ghosts in the castle.', a: ['Many ghosts have been seen in the castle.', 'In the castle many ghosts have been seen.'] }
];

// ---------- ZEITFORMEN & KONJUGATION ----------
window.TENSES = [
  // Simple Present / Konjugation
  { id: 't1', t: 'fill', tense: 'Simple Present', s: 'My brother ___ the bagpipes every Saturday. (play)', a: ['plays'] },
  { id: 't2', t: 'fill', tense: 'Simple Present', s: 'Holly ___ meat. She\'s a vegetarian. (not like)', a: ['does not like'] },
  { id: 't3', t: 'fill', tense: 'Simple Present', s: '___ your dad work in Edinburgh? (do)', a: ['does'] },
  { id: 't4', t: 'fill', tense: 'Simple Present', s: 'She ___ to the gym twice a week. (go)', a: ['goes'] },
  { id: 't5', t: 'fill', tense: 'Konjugation', s: 'He ___ TV every evening. (watch)', a: ['watches'] },
  { id: 't6', t: 'fill', tense: 'Konjugation', s: 'My dog always ___ the ball back. (carry)', a: ['carries'] },
  { id: 't7', t: 'fill', tense: 'Konjugation', s: 'Ethan ___ two sisters. (have)', a: ['has'] },
  { id: 't8', t: 'fill', tense: 'Konjugation', s: 'We ___ tired yesterday. (be)', a: ['were'] },
  { id: 't9', t: 'fill', tense: 'Konjugation', s: 'I ___ at home last night. (be)', a: ['was'] },
  // Simple Past
  { id: 't10', t: 'fill', tense: 'Simple Past', s: 'Yesterday we ___ Edinburgh Castle. (visit)', a: ['visited'] },
  { id: 't11', t: 'fill', tense: 'Simple Past', s: 'Last summer I ___ a real kilt for the first time. (see)', a: ['saw'] },
  { id: 't12', t: 'fill', tense: 'Simple Past', s: 'We ___ to the ceilidh last night. (not go)', a: ['did not go'] },
  { id: 't13', t: 'fill', tense: 'Simple Past', s: 'Robert\'s grandma ___ four years ago. (die)', a: ['died'] },
  { id: 't14', t: 'fill', tense: 'Simple Past', s: 'At midnight they ___ lots of fireworks. (set off)', a: ['set off'] },
  { id: 't15', t: 'fill', tense: 'Simple Past', s: 'Where ___ you buy your kilt? (do)', a: ['did'] },
  { id: 't16', t: 'fill', tense: 'Simple Past', s: 'The soldiers ___ for many hours. (fight)', a: ['fought'] },
  // Present Perfect
  { id: 't17', t: 'fill', tense: 'Present Perfect', s: 'I ___ haggis. (already / eat)', a: ['have already eaten'] },
  { id: 't18', t: 'fill', tense: 'Present Perfect', s: 'She ___ to Scotland. (never / be)', a: ['has never been'] },
  { id: 't19', t: 'fill', tense: 'Present Perfect', s: 'We ___ our project. (just / finish)', a: ['have just finished'] },
  { id: 't20', t: 'fill', tense: 'Present Perfect', s: '___ haggis? (you / ever / try)', a: ['have you ever tried'] },
  { id: 't21', t: 'fill', tense: 'Present Perfect', s: 'My parents ___ in Glasgow since 2015. (live)', a: ['have lived'] },
  { id: 't22', t: 'fill', tense: 'Present Perfect', s: 'Tom ___ his homework yet. (not do)', a: ['has not done'] },
  // Past Perfect
  { id: 't23', t: 'fill', tense: 'Past Perfect', s: 'When we arrived, the train ___ . (already / leave)', a: ['had already left'] },
  { id: 't24', t: 'fill', tense: 'Past Perfect', s: 'After she ___ her homework, she went out. (finish)', a: ['had finished'] },
  { id: 't25', t: 'fill', tense: 'Past Perfect', s: 'I couldn\'t pay because I ___ my money. (lose)', a: ['had lost'] },
  { id: 't26', t: 'fill', tense: 'Past Perfect', s: 'He was tired because he ___ well. (not sleep)', a: ['had not slept'] },
  { id: 't27', t: 'fill', tense: 'Past Perfect', s: 'Before our trip we ___ a loch. (never / see)', a: ['had never seen'] },
  // Signalwörter (MC)
  { id: 't28', t: 'mc', tense: 'Signalwörter', s: '„yesterday, last week, two years ago“ → welche Zeit?', o: ['Simple Past', 'Present Perfect', 'Simple Present', 'Past Perfect'], a: 0 },
  { id: 't29', t: 'mc', tense: 'Signalwörter', s: '„already, just, yet, ever, never, since, for“ → welche Zeit?', o: ['Present Perfect', 'Simple Past', 'Simple Present', 'Past Perfect'], a: 0 },
  { id: 't30', t: 'mc', tense: 'Signalwörter', s: '„every day, usually, often, always, never“ → welche Zeit?', o: ['Simple Present', 'Simple Past', 'Present Perfect', 'Past Perfect'], a: 0 },
  { id: 't31', t: 'mc', tense: 'Signalwörter', s: 'Etwas passierte VOR etwas anderem in der Vergangenheit („before, after, by the time“) → ?', o: ['Past Perfect', 'Present Perfect', 'Simple Present', 'Simple Past'], a: 0 },
  { id: 't32', t: 'mc', tense: 'Bildung', s: 'Wie bildet man das Present Perfect?', o: ['have/has + Past Participle', 'had + Past Participle', 'did + Infinitiv', 'am/is/are + -ing'], a: 0 },
  { id: 't33', t: 'mc', tense: 'Bildung', s: 'Wie bildet man das Past Perfect?', o: ['had + Past Participle', 'have/has + Past Participle', 'was/were + Past Participle', 'did + Infinitiv'], a: 0 },
  { id: 't34', t: 'mc', tense: 'Konjugation', s: 'he/she/it im Simple Present: Woran musst du denken?', o: ['he, she, it – das -s muss mit!', 'Nichts – alle Formen sind gleich', 'Man hängt -ed an', 'Man benutzt immer „do“'], a: 0 }
];

// ---------- UNREGELMÄSSIGE VERBEN ----------
// [Infinitiv, Simple Past, Past Participle, Deutsch]
window.VERBS = [
  ['be', 'was/were', 'been', 'sein'], ['begin', 'began', 'begun', 'beginnen'], ['bring', 'brought', 'brought', 'bringen'],
  ['build', 'built', 'built', 'bauen'], ['buy', 'bought', 'bought', 'kaufen'], ['catch', 'caught', 'caught', 'fangen'],
  ['choose', 'chose', 'chosen', 'wählen'], ['come', 'came', 'come', 'kommen'], ['do', 'did', 'done', 'tun, machen'],
  ['drink', 'drank', 'drunk', 'trinken'], ['drive', 'drove', 'driven', 'fahren'], ['eat', 'ate', 'eaten', 'essen'],
  ['fall', 'fell', 'fallen', 'fallen'], ['feel', 'felt', 'felt', 'fühlen'], ['fight', 'fought', 'fought', 'kämpfen'],
  ['find', 'found', 'found', 'finden'], ['fly', 'flew', 'flown', 'fliegen'], ['forget', 'forgot', 'forgotten', 'vergessen'],
  ['get', 'got', 'got', 'bekommen'], ['give', 'gave', 'given', 'geben'], ['go', 'went', 'gone', 'gehen'],
  ['grow', 'grew', 'grown', 'wachsen, anbauen'], ['have', 'had', 'had', 'haben'], ['hear', 'heard', 'heard', 'hören'],
  ['hold', 'held', 'held', 'halten, abhalten'], ['keep', 'kept', 'kept', 'behalten'], ['know', 'knew', 'known', 'wissen, kennen'],
  ['leave', 'left', 'left', 'verlassen'], ['lose', 'lost', 'lost', 'verlieren'], ['make', 'made', 'made', 'machen'],
  ['meet', 'met', 'met', 'treffen'], ['pay', 'paid', 'paid', 'bezahlen'], ['put', 'put', 'put', 'legen, stellen'],
  ['read', 'read', 'read', 'lesen'], ['ride', 'rode', 'ridden', 'reiten, fahren'], ['run', 'ran', 'run', 'rennen'],
  ['say', 'said', 'said', 'sagen'], ['see', 'saw', 'seen', 'sehen'], ['sell', 'sold', 'sold', 'verkaufen'],
  ['send', 'sent', 'sent', 'schicken'], ['set off', 'set off', 'set off', 'zünden, aufbrechen'], ['sing', 'sang', 'sung', 'singen'],
  ['sit', 'sat', 'sat', 'sitzen'], ['sleep', 'slept', 'slept', 'schlafen'], ['speak', 'spoke', 'spoken', 'sprechen'],
  ['spend', 'spent', 'spent', 'verbringen, ausgeben'], ['stand', 'stood', 'stood', 'stehen'], ['steal', 'stole', 'stolen', 'stehlen'],
  ['stick', 'stuck', 'stuck', 'kleben, stecken'], ['swim', 'swam', 'swum', 'schwimmen'], ['take', 'took', 'taken', 'nehmen'],
  ['teach', 'taught', 'taught', 'unterrichten'], ['tell', 'told', 'told', 'erzählen'], ['think', 'thought', 'thought', 'denken'],
  ['throw', 'threw', 'thrown', 'werfen'], ['understand', 'understood', 'understood', 'verstehen'], ['upset', 'upset', 'upset', 'aus der Fassung bringen'],
  ['wear', 'wore', 'worn', 'tragen (Kleidung)'], ['win', 'won', 'won', 'gewinnen'], ['write', 'wrote', 'written', 'schreiben']
];
