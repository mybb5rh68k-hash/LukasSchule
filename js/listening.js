// Hörtexte (werden vom iPhone vorgelesen). Fragen: mc oder type (Stichwort-Prüfung)
window.LISTENING = [
  {
    id: 'l1', title: 'A tour of Edinburgh Castle', who: 'Ein Guide begrüßt eine Gruppe',
    text: `Good morning, everyone, and welcome to Edinburgh Castle. My name is Fiona and I'm your guide today. The castle stands on a big rock in the middle of the city. Every year about two million people visit the castle, so it's always busy. Please stay together, because the streets here are very narrow. First we're going to see St Margaret's Chapel. It's the oldest building in Edinburgh. It was built in the twelfth century. After that we'll go to the Great Hall. At one o'clock every day, a big gun is fired from the castle walls. But don't worry, it isn't fired on Sundays! At the end of the tour you can visit the café. There's a vegetarian option on the menu too. The tour takes about ninety minutes.`,
    q: [
      { id: 'l1a', t: 'type', q: 'Wie heißt die Stadtführerin? (Name)', a: ['fiona'] },
      { id: 'l1b', t: 'mc', q: 'How many people visit the castle every year?', o: ['about two million', 'about two thousand', 'about twelve million', 'about two hundred'], a: 0 },
      { id: 'l1c', t: 'type', q: 'What is the oldest building in Edinburgh?', a: ['margaret', 'chapel'] },
      { id: 'l1d', t: 'mc', q: 'When was it built?', o: ['in the 12th century', 'in the 20th century', 'in 1707', 'last year'], a: 0 },
      { id: 'l1e', t: 'mc', q: 'On which day is the gun NOT fired?', o: ['Sunday', 'Saturday', 'Monday', 'Friday'], a: 0 },
      { id: 'l1f', t: 'type', q: 'How long does the tour take? (in minutes)', a: ['90', 'ninety'] }
    ]
  },
  {
    id: 'l2', title: 'The music festival', who: 'Die Organisatorin spricht mit den Bands',
    text: `Hi everyone, thanks for coming. I'm Kirsty and I'm the organiser of the festival. Let me tell you what has been done so far. All the tickets have been sold online, so we're expecting about three thousand people. The big stage has been built and the sound equipment has been checked. Food and drinks have been organised too. There will be a haggis stand and a pizza van, and there's a vegetarian option for everyone who doesn't eat meat. Now, the order of the bands. The first band starts at six o'clock. Each band plays for forty-five minutes. The last band starts at ten. And at midnight, fireworks will be set off over the loch. Please don't leave any rubbish behind. Thank you!`,
    q: [
      { id: 'l2a', t: 'mc', q: 'How were the tickets sold?', o: ['online', 'at the station', 'at school', 'by phone'], a: 0 },
      { id: 'l2b', t: 'type', q: 'How many people are expected? (Zahl)', a: ['3000', '3,000', 'three thousand'] },
      { id: 'l2c', t: 'mc', q: 'What has been checked?', o: ['the sound equipment', 'the tickets', 'the fireworks', 'the pizza van'], a: 0 },
      { id: 'l2d', t: 'type', q: 'When does the first band start?', a: ['6', 'six'] },
      { id: 'l2e', t: 'mc', q: 'How long does each band play?', o: ['45 minutes', '30 minutes', '60 minutes', '90 minutes'], a: 0 },
      { id: 'l2f', t: 'type', q: 'What happens at midnight?', a: ['firework'] }
    ]
  },
  {
    id: 'l3', title: 'An invitation to a ceilidh', who: 'Ewan hinterlässt eine Sprachnachricht',
    text: `Hi Lukas, it's Ewan. Listen, there's a ceilidh in the village hall on Saturday evening and I'd love you to come! A ceilidh is a traditional Scottish party with music and dancing. Don't worry, the dances are really simple and somebody always explains them. It starts at half past seven. My dad is going to play the bagpipes, so it will be loud! You can borrow my brother's kilt if you want. Oh, and could you bring something to eat? Maybe some buns or a cake. You can take the number twenty-three bus from the station. It takes about fifteen minutes. Call me back if you can come. Bye!`,
    q: [
      { id: 'l3a', t: 'mc', q: 'Where is the ceilidh?', o: ['in the village hall', 'in the castle', 'at Ewan\'s house', 'at school'], a: 0 },
      { id: 'l3b', t: 'type', q: 'What time does it start? (z. B. 8.15)', a: ['7.30', '7:30', 'half past seven', '19.30', '19:30'] },
      { id: 'l3c', t: 'mc', q: 'Who is going to play the bagpipes?', o: ['Ewan\'s dad', 'Ewan', 'Ewan\'s brother', 'Lukas'], a: 0 },
      { id: 'l3d', t: 'type', q: 'What can Lukas borrow?', a: ['kilt'] },
      { id: 'l3e', t: 'type', q: 'Which bus number can he take?', a: ['23', 'twenty-three', 'twenty three'] },
      { id: 'l3f', t: 'mc', q: 'What should Lukas bring?', o: ['buns or a cake', 'a kilt', 'drinks', 'a CD'], a: 0 }
    ]
  },
  {
    id: 'l4', title: 'News: A new photo of Nessie?', who: 'Ein Bericht im Radio',
    text: `And now some news from the Highlands. A new photo of the Loch Ness Monster has been taken! The photo was taken last Tuesday by a tourist from Germany. She was standing near Urquhart Castle when she saw something long and dark in the water. Nessie has been searched for since nineteen thirty-four, but the monster has never been found. Loch Ness is thirty-seven kilometres long and very deep, so it's a great place to hide. Scientists from the University of Glasgow have looked at the photo. They think it shows a big fish or a piece of wood. But the tourist says: I know what I saw!`,
    q: [
      { id: 'l4a', t: 'mc', q: 'When was the photo taken?', o: ['last Tuesday', 'last Sunday', 'yesterday', 'in 1934'], a: 0 },
      { id: 'l4b', t: 'type', q: 'Where was the tourist from?', a: ['germany'] },
      { id: 'l4c', t: 'mc', q: 'Where was she standing?', o: ['near Urquhart Castle', 'in Edinburgh', 'on a boat', 'at the station'], a: 0 },
      { id: 'l4d', t: 'type', q: 'Since when has Nessie been searched for? (Jahr)', a: ['1934'] },
      { id: 'l4e', t: 'type', q: 'How long is Loch Ness? (km)', a: ['37', 'thirty-seven', 'thirty seven'] },
      { id: 'l4f', t: 'mc', q: 'What do the scientists think?', o: ['It\'s a fish or a piece of wood.', 'It\'s really Nessie.', 'The photo is from 1934.', 'It\'s a boat.'], a: 0 }
    ]
  },
  {
    id: 'l5', title: 'Podcast: Great Scottish inventions', who: 'Zwei Jugendliche in einem Schul-Podcast',
    text: `Welcome to our school podcast! Today we're talking about Scottish inventions. Did you know that lots of things were invented by Scots? First, the television. The first TV pictures were shown by John Logie Baird in London in nineteen twenty-six. Then the telephone. It was invented by Alexander Graham Bell, who was born in Edinburgh. Another important discovery was penicillin. It was discovered by Alexander Fleming in nineteen twenty-eight, and since then millions of lives have been saved. And in nineteen ninety-six, a sheep called Dolly was cloned by scientists near Edinburgh. She was the first animal that was cloned from an adult cell. Pretty cool, right? See you next week!`,
    q: [
      { id: 'l5a', t: 'type', q: 'Who showed the first TV pictures?', a: ['baird'] },
      { id: 'l5b', t: 'mc', q: 'Where were the first TV pictures shown?', o: ['in London', 'in Edinburgh', 'in Glasgow', 'in New York'], a: 0 },
      { id: 'l5c', t: 'mc', q: 'Where was Alexander Graham Bell born?', o: ['in Edinburgh', 'in London', 'in Glasgow', 'in the USA'], a: 0 },
      { id: 'l5d', t: 'type', q: 'What was discovered in 1928?', a: ['penicillin', 'penicilin'] },
      { id: 'l5e', t: 'type', q: 'What was the name of the cloned sheep?', a: ['dolly'] },
      { id: 'l5f', t: 'mc', q: 'When was the sheep cloned?', o: ['1996', '1926', '1928', '2006'], a: 0 }
    ]
  }
];
