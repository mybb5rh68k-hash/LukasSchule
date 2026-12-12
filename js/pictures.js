// Bilder (selbst gezeichnete SVGs) mit passenden Adjektiven, Ablenkern und Muster-Geschichte
const S = (inner) => `<svg viewBox="0 0 400 260" xmlns="http://www.w3.org/2000/svg" role="img">${inner}</svg>`;

window.PICTURES = [
  {
    id: 'castle', title: 'The castle in the rain',
    svg: S(`
      <rect width="400" height="260" fill="#8d99a6"/>
      <ellipse cx="80" cy="40" rx="90" ry="30" fill="#6b7682"/><ellipse cx="260" cy="30" rx="120" ry="34" fill="#5f6a76"/><ellipse cx="380" cy="55" rx="70" ry="26" fill="#6b7682"/>
      <path d="M0 200 Q120 120 230 150 T400 170 V260 H0Z" fill="#4f7a43"/>
      <path d="M0 230 Q150 190 400 220 V260 H0Z" fill="#3e6534"/>
      <g fill="#7b7f86" stroke="#4a4d52" stroke-width="2">
        <rect x="120" y="90" width="150" height="70"/>
        <rect x="100" y="60" width="40" height="100"/><rect x="250" y="70" width="36" height="90"/>
        <path d="M100 60 h8 v-10 h8 v10 h8 v-10 h8 v10 h8 v-10 h-40z"/>
      </g>
      <g fill="#2b2d31"><rect x="112" y="80" width="10" height="16" rx="5"/><rect x="262" y="90" width="10" height="16" rx="5"/>
      <rect x="150" y="110" width="12" height="18" rx="6"/><rect x="185" y="110" width="12" height="18" rx="6"/><rect x="220" y="110" width="12" height="18" rx="6"/>
      <path d="M182 160 v-22 a13 13 0 0 1 26 0 v22z"/></g>
      <line x1="268" y1="70" x2="268" y2="34" stroke="#333" stroke-width="2"/>
      <rect x="268" y="34" width="30" height="20" fill="#005eb8"/><path d="M268 34 L298 54 M298 34 L268 54" stroke="#fff" stroke-width="4"/>
      <path d="M195 160 Q200 210 170 260" stroke="#b9a98a" stroke-width="14" fill="none"/>
      <g stroke="#dfe8f0" stroke-width="2" opacity=".8">${Array.from({ length: 40 }, (_, i) => { const x = (i * 53) % 400, y = (i * 37) % 240; return `<line x1="${x}" y1="${y}" x2="${x - 6}" y2="${y + 16}"/>`; }).join('')}</g>
      <g fill="#c0392b"><circle cx="160" cy="215" r="6"/><rect x="155" y="221" width="10" height="16"/></g>
      <path d="M150 214 q10 -16 22 0" fill="#2c3e50"/>`),
    good: ['old', 'grey', 'gray', 'big', 'large', 'dark', 'historic', 'rainy', 'wet', 'cold', 'cloudy', 'huge', 'stone', 'scary', 'gloomy', 'green', 'famous', 'high', 'tall', 'windy', 'beautiful', 'impressive', 'strong', 'lonely', 'grey'],
    bad: ['sunny', 'modern', 'tiny', 'hot', 'colourful', 'new', 'dry'],
    prompts: ['Who is the person in the red jacket?', 'Why are they going to the castle in the rain?', 'What do they find inside?', 'What happens at the end?'],
    model: `The secret door\n\nLast October my cousin Amy and I visited an old castle in Scotland. It was a cold, rainy day and the sky was dark and grey. When we arrived, the castle was closed! First we were sad, but then Amy found a small, narrow door behind a tree. We went inside. It was very quiet and dark. Suddenly we heard bagpipe music! We were really scared. After a few minutes we saw an old man in a kilt. He smiled and said, "Welcome! I'm the guide. This door is never used." Finally he showed us the whole castle. It was the best day of our holiday.`
  },
  {
    id: 'loch', title: 'Something in the loch',
    svg: S(`
      <defs><linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f6a15a"/><stop offset="1" stop-color="#fbd38d"/></linearGradient></defs>
      <rect width="400" height="260" fill="url(#sk)"/>
      <circle cx="300" cy="120" r="30" fill="#fff3c4"/>
      <path d="M0 140 L70 70 L130 130 L200 60 L280 135 L340 90 L400 130 V160 H0Z" fill="#3c5a3a"/>
      <path d="M0 150 L60 110 L120 150 L190 105 L260 150 L330 120 L400 150 V165 H0Z" fill="#2f4a2e"/>
      <rect y="160" width="400" height="100" fill="#2d5f7e"/>
      <g stroke="#fff3c4" stroke-width="3" opacity=".7"><line x1="275" y1="175" x2="325" y2="175"/><line x1="285" y1="190" x2="315" y2="190"/><line x1="290" y1="205" x2="310" y2="205"/></g>
      <g fill="#2e7d4f" stroke="#1d5534" stroke-width="2">
        <path d="M90 200 q20 -30 40 0z"/><path d="M140 200 q20 -26 40 0z"/>
        <path d="M60 200 q-4 -60 -24 -70 q-14 -4 -16 10 q10 2 22 8 q8 14 4 52z"/>
      </g>
      <circle cx="28" cy="134" r="3" fill="#111"/>
      <g stroke="#bde0f0" stroke-width="2" fill="none" opacity=".8"><path d="M50 205 q40 6 90 0"/><path d="M130 205 q30 5 60 0"/></g>
      <g transform="translate(300 215)"><path d="M-30 0 h60 l-10 14 h-40z" fill="#8b5a2b"/><line x1="0" y1="0" x2="0" y2="-34" stroke="#333" stroke-width="2"/><path d="M0 -34 l22 26 h-22z" fill="#fff"/><circle cx="-10" cy="-8" r="6" fill="#f2c94c"/></g>`),
    good: ['calm', 'quiet', 'beautiful', 'mysterious', 'strange', 'green', 'long', 'big', 'huge', 'scary', 'friendly', 'peaceful', 'deep', 'dark', 'orange', 'warm', 'lonely', 'small', 'surprised', 'shocked', 'blue', 'amazing', 'magical', 'wild'],
    bad: ['noisy', 'crowded', 'snowy', 'messy', 'modern', 'rainy', 'boring'],
    prompts: ['Who is in the boat?', 'What does the person see?', 'How do they feel?', 'Does anybody believe them?'],
    model: `My meeting with Nessie\n\nLast summer I went fishing on Loch Ness with my grandpa. It was a warm and quiet evening and the sky was orange. Grandpa was asleep, so I was alone. Suddenly the water moved. Then I saw a long, green neck and a small head with black eyes! I was so surprised that I dropped my phone into the loch. The monster looked at me for a few seconds. It looked friendly, not scary. After that it disappeared into the deep, dark water. When Grandpa woke up, I told him everything. He laughed and said, "Nessie has never been seen by anybody in our family!" But I know what I saw.`
  },
  {
    id: 'party', title: 'Fireworks at midnight',
    svg: S(`
      <rect width="400" height="260" fill="#0f1f45"/>
      <circle cx="350" cy="40" r="16" fill="#f4f1de"/><circle cx="357" cy="35" r="14" fill="#0f1f45"/>
      <g fill="#fff">${Array.from({ length: 22 }, (_, i) => `<circle cx="${(i * 71) % 400}" cy="${(i * 29) % 110}" r="1.4"/>`).join('')}</g>
      ${[[90, 60, '#ff5d8f'], [200, 45, '#ffd166'], [300, 85, '#4cc9f0']].map(([x, y, c]) => `<g stroke="${c}" stroke-width="3" stroke-linecap="round">${Array.from({ length: 12 }, (_, i) => { const a = i * Math.PI / 6; return `<line x1="${x + Math.cos(a) * 10}" y1="${y + Math.sin(a) * 10}" x2="${x + Math.cos(a) * 34}" y2="${y + Math.sin(a) * 34}"/>`; }).join('')}</g>`).join('')}
      <rect x="40" y="140" width="170" height="90" fill="#8a5a3c"/><path d="M30 142 L125 95 L220 142z" fill="#5b3a29"/>
      <g fill="#ffd166"><rect x="60" y="160" width="30" height="26"/><rect x="160" y="160" width="30" height="26"/></g>
      <rect x="108" y="180" width="34" height="50" fill="#3a2418"/>
      <circle cx="125" cy="118" r="12" fill="#fff"/><line x1="125" y1="118" x2="125" y2="109" stroke="#222" stroke-width="2"/>
      <rect y="230" width="400" height="30" fill="#24365e"/>
      <g>${[[250, '#e63946'], [290, '#2a9d8f'], [330, '#f4a261'], [365, '#e9c46a']].map(([x, c], i) => `<g transform="translate(${x} 200)"><circle cy="-22" r="9" fill="#f1c27d"/><path d="M-10 -12 h20 l4 26 h-28z" fill="${c}"/><path d="M-8 14 l-6 18 M8 14 l6 18" stroke="#222" stroke-width="4"/><path d="M-10 -8 l-14 ${i % 2 ? -14 : 10} M10 -8 l14 ${i % 2 ? 10 : -14}" stroke="#f1c27d" stroke-width="4"/></g>`).join('')}</g>`),
    good: ['happy', 'loud', 'noisy', 'colourful', 'colorful', 'bright', 'exciting', 'dark', 'fun', 'cold', 'busy', 'beautiful', 'cheerful', 'excited', 'late', 'traditional', 'musical', 'amazing', 'great', 'wonderful', 'crazy', 'lively', 'starry'],
    bad: ['quiet', 'boring', 'sad', 'sunny', 'empty', 'lonely', 'rainy'],
    prompts: ['What are the people celebrating?', 'Who is the narrator with?', 'What goes wrong?', 'How does the night end?'],
    model: `New Year in Scotland\n\nLast year we spent New Year's Eve in a small village in Scotland. In the evening there was a ceilidh in the old village hall. The music was loud and the dances were simple, so everybody joined in. My little brother was really excited. At midnight we all ran outside because the fireworks were set off. The sky was dark, but suddenly it was bright and colourful. Then my brother started to cry – he had lost his new hat! We looked everywhere. Finally an old man in a kilt found it next to the door. We said thank you, sang a traditional song together and went home happy and tired.`
  },
  {
    id: 'dinner', title: 'Haggis for dinner',
    svg: S(`
      <rect width="400" height="260" fill="#f3e3c3"/>
      <rect x="0" y="0" width="400" height="80" fill="#c94f3d"/><g fill="#a63b2c">${Array.from({ length: 10 }, (_, i) => `<rect x="${i * 40}" y="0" width="12" height="80"/>`).join('')}</g><rect y="34" width="400" height="10" fill="#1f4e79" opacity=".6"/>
      <rect y="80" width="400" height="180" fill="#8b5a2b"/>
      <ellipse cx="200" cy="175" rx="140" ry="62" fill="#fff" stroke="#ddd" stroke-width="3"/>
      <ellipse cx="200" cy="175" rx="110" ry="46" fill="#f7f7f7"/>
      <ellipse cx="170" cy="168" rx="46" ry="28" fill="#6d3b1f"/><path d="M140 160 q30 -14 60 0" stroke="#4a2511" stroke-width="3" fill="none"/>
      <ellipse cx="245" cy="160" rx="34" ry="20" fill="#fff6d5"/><ellipse cx="240" cy="190" rx="30" ry="16" fill="#f08a24"/>
      <g stroke="#fff" stroke-width="3" fill="none" opacity=".9"><path d="M160 130 q-8 -12 0 -24 q8 -12 0 -24"/><path d="M185 128 q-8 -12 0 -24 q8 -12 0 -24"/></g>
      <rect x="345" y="110" width="26" height="60" rx="4" fill="#cfe8f7" opacity=".9"/><rect x="345" y="140" width="26" height="30" fill="#7fb3d5" opacity=".8"/>
      <rect x="40" y="120" width="10" height="90" rx="3" fill="#bbb"/><rect x="60" y="120" width="10" height="90" rx="3" fill="#bbb"/>`),
    good: ['hot', 'warm', 'brown', 'traditional', 'tasty', 'delicious', 'yummy', 'disgusting', 'strange', 'big', 'scottish', 'orange', 'white', 'soft', 'healthy', 'unhealthy', 'interesting', 'typical', 'spicy', 'heavy', 'fresh', 'full', 'steaming'],
    bad: ['cold', 'vegetarian', 'sweet', 'tiny', 'empty', 'blue', 'frozen'],
    prompts: ['Where is the narrator eating?', 'What do they think haggis is made of?', 'What do they find out?', 'Would they eat it again?'],
    model: `The mystery dinner\n\nLast spring I stayed with a host family in Edinburgh. On my first evening my host mum put a big, hot plate in front of me. There was something brown on it, with mashed potatoes and orange vegetables. "This is haggis," she said. "It's a traditional Scottish dish." It smelled strange, but I was hungry, so I tried it. It was actually really tasty! After dinner I asked how it was made. When she told me, I nearly fell off my chair. Haggis is made with sheep's heart and other things from inside a sheep! But you know what? I had a second plate the next day.`
  },
  {
    id: 'piper', title: 'The piper in the close',
    svg: S(`
      <rect width="400" height="260" fill="#cfd8dc"/>
      <path d="M0 0 H150 L175 260 H0Z" fill="#8d6e63"/><path d="M400 0 H250 L225 260 H400Z" fill="#a1887f"/>
      <g fill="#4e342e">${[30, 90].map(x => [30, 100, 170].map(y => `<rect x="${x}" y="${y}" width="30" height="40"/>`).join('')).join('')}${[300, 350].map(x => [30, 100, 170].map(y => `<rect x="${x}" y="${y}" width="28" height="40"/>`).join('')).join('')}</g>
      <rect x="150" y="0" width="100" height="40" fill="#e3eef5"/>
      <path d="M160 260 L175 120 H225 L240 260Z" fill="#9e9e9e"/>
      <g stroke="#7a7a7a" stroke-width="1">${Array.from({ length: 8 }, (_, i) => `<line x1="${168 - i}" y1="${140 + i * 16}" x2="${232 + i}" y2="${140 + i * 16}"/>`).join('')}</g>
      <g transform="translate(200 150)">
        <circle cy="-48" r="12" fill="#f1c27d"/><path d="M-12 -56 h24 v-8 h-24z" fill="#1b1b1b"/>
        <path d="M-14 -36 h28 v34 h-28z" fill="#1b1b1b"/>
        <path d="M-16 -2 h32 l4 26 h-40z" fill="#c62828"/>
        <g stroke="#1a237e" stroke-width="3"><line x1="-10" y1="-2" x2="-12" y2="24"/><line x1="0" y1="-2" x2="0" y2="24"/><line x1="10" y1="-2" x2="12" y2="24"/><line x1="-18" y1="10" x2="18" y2="10"/></g>
        <path d="M-8 24 v26 M8 24 v26" stroke="#eee" stroke-width="6"/>
        <ellipse cx="18" cy="-30" rx="14" ry="10" fill="#2e7d32"/>
        <g stroke="#3e2723" stroke-width="3"><line x1="22" y1="-38" x2="30" y2="-70"/><line x1="28" y1="-36" x2="42" y2="-64"/><line x1="16" y1="-38" x2="18" y2="-66"/><line x1="8" y1="-28" x2="-4" y2="-46"/></g>
      </g>
      <g fill="#263238" font-size="22" font-family="serif"><text x="250" y="80">♪</text><text x="120" y="70">♫</text><text x="270" y="120">♪</text></g>`),
    good: ['narrow', 'old', 'loud', 'traditional', 'tall', 'high', 'dark', 'proud', 'red', 'colourful', 'musical', 'historic', 'scottish', 'grey', 'gray', 'small', 'busy', 'quiet', 'famous', 'stone', 'cool', 'talented', 'lonely'],
    bad: ['wide', 'modern', 'sunny', 'silent', 'huge', 'empty', 'new'],
    prompts: ['Who is the piper?', 'Why is he playing in the narrow street?', 'Who listens to him?', 'What happens next?'],
    model: `The ghost piper\n\nLast weekend my friend Max and I were walking through the old streets of Edinburgh. It was late, and the close was dark and narrow. Suddenly we heard loud bagpipe music. At the end of the street we saw a tall man in a red kilt. He was playing a traditional song. We were scared, but we went closer. Then the music stopped and the man disappeared! The next day we told a guide about it. She smiled and said, "A piper was sent into the tunnels under the castle hundreds of years ago. He was never seen again." Max and I just looked at each other.`
  },
  {
    id: 'room', title: 'The messy room',
    svg: S(`
      <rect width="400" height="260" fill="#fbe9a6"/>
      <rect y="190" width="400" height="70" fill="#7aa6c2"/>
      <rect x="30" y="40" width="70" height="90" fill="#e76f51" transform="rotate(-6 65 85)"/><rect x="40" y="52" width="50" height="40" fill="#264653" transform="rotate(-6 65 85)"/>
      <rect x="300" y="30" width="70" height="70" fill="#87ceeb" stroke="#fff" stroke-width="6"/><line x1="335" y1="30" x2="335" y2="100" stroke="#fff" stroke-width="4"/>
      <rect x="200" y="130" width="180" height="60" fill="#2a9d8f"/><rect x="200" y="115" width="40" height="30" rx="6" fill="#fff"/><path d="M240 130 q60 -10 140 0 v20 h-140z" fill="#e9c46a"/>
      <g><rect x="60" y="200" width="44" height="10" fill="#d62828" transform="rotate(12 80 205)"/><rect x="120" y="215" width="40" height="8" fill="#003049" transform="rotate(-18 140 219)"/><rect x="40" y="225" width="36" height="9" fill="#f77f00"/></g>
      <path d="M150 195 l40 -6 l10 22 l-44 8z" fill="#3a86ff"/><path d="M230 205 q20 -14 40 4 q-6 18 -38 10z" fill="#ff006e"/>
      <rect x="290" y="208" width="60" height="16" fill="#c08552"/><circle cx="305" cy="216" r="4" fill="#d62828"/><circle cx="330" cy="214" r="4" fill="#d62828"/>
      <g transform="rotate(20 160 150)"><line x1="160" y1="190" x2="160" y2="120" stroke="#333" stroke-width="4"/><path d="M142 120 h36 l-8 -24 h-20z" fill="#ffbe0b"/></g>
      <circle cx="100" cy="245" r="10" fill="#fff" stroke="#333" stroke-width="2"/><path d="M92 245 h16 M100 237 v16" stroke="#333"/>`),
    good: ['messy', 'untidy', 'colourful', 'colorful', 'small', 'chaotic', 'dirty', 'bright', 'cosy', 'cozy', 'crazy', 'funny', 'busy', 'yellow', 'awful', 'terrible', 'full', 'lazy', 'comfortable'],
    bad: ['tidy', 'clean', 'empty', 'dark', 'historic', 'narrow', 'quiet'],
    prompts: ['Whose room is this?', 'Why is it so messy?', 'Who comes to visit?', 'What happens when they see the room?'],
    model: `The big surprise\n\nLast Friday was a terrible day. My room was really messy. There were clothes, books and an old pizza box on the floor. My mum always tells me to tidy up, but I never do it. In the afternoon the doorbell rang. It was my new friend Jamie from school! I was so stressed out. First I tried to push everything under the bed. Then I hid the pizza box behind the curtain. When Jamie came in, he looked around and laughed. "My room looks exactly like this!" he said. After that we played video games for two hours. In the evening I finally tidied my room. Well, almost.`
  }
];

// Großer Adjektiv-Wortschatz zum Prüfen eigener Antworten
window.ADJECTIVES = `able afraid amazing angry annoyed awful bad beautiful best big black blue bored boring brave bright brilliant brown busy calm careful cheap cheerful chaotic clean clear clever cloudy cold colourful colorful comfortable cool cosy cozy crazy crowded cruel curious cute dangerous dark deep delicious different difficult dirty disgusting dry dull early easy empty enormous excellent excited exciting expensive famous fantastic far fast fat fine foggy free fresh friendly frightened frozen full fun funny gentle giant gloomy golden good gorgeous great green grey gray grumpy happy hard healthy heavy helpful high historic hot huge hungry ill impolite important impressive interesting kind large late lazy lively little lonely long loud lovely lucky magical mean messy modern musical mysterious narrow nasty natural near nervous new nice noisy old orange peaceful perfect pink plain pleased polite poor popular pretty proud purple quick quiet rainy rare red relaxed rich romantic round rude sad safe salty scared scary scottish secret serious shiny shocked short shy silent silly simple sleepy slow small smart snowy soft sorry spicy starry steaming stone strange stressed strong stupid successful sunny super surprised sweet talented tall tasty terrible thick thin thirsty tidy tiny tired traditional typical ugly unfriendly unhappy unhealthy untidy unusual upset useful warm weak weird wet white wide wild windy wonderful worried yellow young yummy laid-back narrow official technical bossy necessary possible beautiful`.split(/\s+/);
