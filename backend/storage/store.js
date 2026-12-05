const fs = require('fs');
const path = require('path');

const DATA_DIR = path.join(__dirname, '..', 'data');
const DB_PATH = path.join(DATA_DIR, 'db.json');

const SONGS = [
  {
    id: 'be-intehaan',
    title: 'Be Intehaan',
    artist: 'Atif Aslam & Sunidhi Chauhan',
    movie: 'Race 2',
    mood: 'Boundless devotion & late-night warmth',
    youtubeId: 'nPhHtahBlyI',
    lines: [
      'Suno na, kahe kya suno na... Dil mera suno na, suno zara,',
      'Be intehaan, be intehaan... Yun pyaar kar, be intehaan,',
      'Dekha karoon saari umar, tere nishaan, be intehaan...',
      'Koi kasar na rahe, meri khabar na rahe, chhoo le mujhe is qadar, be intehaan.',
    ],
    youtubeSearch: 'https://www.youtube.com/watch?v=nPhHtahBlyI',
  },
  {
    id: 'tumhi-dekho-na',
    title: 'Tumhi Dekho Naa',
    artist: 'Sonu Nigam & Alka Yagnik',
    movie: 'Kabhi Alvida Naa Kehna',
    mood: 'Soft magic & stolen glances',
    youtubeId: 'DULDIS2qlCU',
    lines: [
      'Tumhi dekho na, yeh kya ho gaya, tumhara hoon main aur tum meri...',
      'Main hairaan hoon, tumhe kya kahoon, ke din mein hui kaisi chaandani...',
      'Jaagi jaagi si hai, phir bhi khwaabon mein hai, khoyi khoyi zindagi...',
    ],
    youtubeSearch: 'https://www.youtube.com/watch?v=DULDIS2qlCU',
  },
  {
    id: 'apna-mujhe-tu-laga',
    title: 'Apnaa Mujhe Tu Lagaa',
    artist: 'Sonu Nigam',
    movie: '1920: Evil Returns',
    mood: 'Soulful pull & quiet belonging',
    youtubeId: 'KIzCpTA2p5Y',
    lines: [
      'Jaanu na main tujhme mera hissa hai kya, par ajnabi apna mujhe tu laga...',
      'Jaanu na main tujhse mera rishta hai kya, par ajnabi apna mujhe tu laga...',
    ],
    youtubeSearch: 'https://www.youtube.com/watch?v=KIzCpTA2p5Y',
  },
];

const INITIAL_DB = {
  memories: [
    {
      _id: 'mem-1',
      slug: 'birthday-star',
      title: 'The Day My Favorite Girl Was Born',
      dateLabel: '31st August 2006',
      tag: 'Birthday Queen',
      lyricQuote: 'Main hairaan hoon, tumhe kya kahoon, ke din mein hui kaisi chaandani...',
      story:
        'Before our paths ever crossed, the world became a much prettier place on 31st August 2006—the day you were born. Even now, watching you smile under evening lights feels like watching daylight sneak into my quietest hours. Every August 31st is a reminder of how lucky I am that you exist.',
      photoUrl: '/photos/08-evening-queen.jpg',
      hearts: 31,
    },
    {
      _id: 'mem-2',
      slug: 'anniversary-beginnings',
      title: 'The Day Everything Became "Us"',
      dateLabel: '20th October 2024',
      tag: 'Our Anniversary',
      lyricQuote: 'Jaanu na main tujhse mera rishta hai kya, par ajnabi apna mujhe tu laga...',
      story:
        '20th October 2024 isn’t just a date—it is the day my favorite chapter began. Somehow, you went from someone I was getting to know to the very first person I want to tell everything to, every morning and every night.',
      photoUrl: '/photos/02-close-hug.jpg',
      hearts: 20,
    },
    {
      _id: 'mem-3',
      slug: 'noodle-time-momo',
      title: 'Noodle Time, Momos & My Shyest Smile',
      dateLabel: '14th November 2024',
      tag: 'First Offline Meet',
      lyricQuote: 'Tumhi dekho na, yeh kya ho gaya, tumhara hoon main aur tum meri...',
      story:
        '14th November 2024 was the day I met Tamima offline for the very first time at Noodle Time restaurant, and that is where everything truly began. We ordered a plate of momos, and honestly, I was so shy sitting across from her that I could barely even pick one up to eat. Seeing me hesitate, she picked up a momo from the plate and fed it to me with her own hand. That one sweet gesture melted all my shyness in an instant.',
      photoUrl: '/photos/07-noodle-time-momo.jpg',
      hearts: 114,
    },
    {
      _id: 'mem-4',
      slug: 'duke-toy-bike',
      title: 'She Asked for My Duke… So I Brought Her a Bike',
      dateLabel: 'One Year Later',
      tag: 'Duke & Toy Bike',
      lyricQuote: 'Suno na, kahe kya suno na... Dil mera suno na, suno zara...',
      story:
        'After a year together, Tamima asked for my sports bike—my Duke. Even though she didn’t know how to ride one yet, she was so eager and excited to drive it herself that I couldn’t stop smiling. I promised her I would get her a bike of her own. When she finally came, expecting keys to a real Duke, I handed her a miniature toy bike instead! She didn’t get the big engine that day, but she already owned the rider—and yes, Tamima, my Duke’s keys (and the seat behind me) are always waiting for you.',
      photoUrl: '/photos/03-bougainvillea-cheeks.jpg',
      hearts: 88,
    },
    {
      _id: 'mem-5',
      slug: 'same-shirt-reunion',
      title: '14th November 2026: The Same Shirt, The Same Heart',
      dateLabel: '14th November 2026',
      tag: 'Same Shirt Reunion',
      lyricQuote: 'Dekha karoon saari umar, tere nishaan, be intehaan...',
      story:
        'On 14th November 2026, when we met again to relive our story, I put on that exact same shirt. Because some memories aren’t meant to be left behind in old chats or photo albums—they deserve to be worn close to the heart and lived all over again with the girl who once took away my shyness with a single momo.',
      photoUrl: '/photos/04-feeding-moment-same-shirt.jpg',
      hearts: 143,
    },
  ],
  notes: [
    {
      _id: 'note-1',
      author: 'Soyel',
      mood: 'Be Intehaan Mood',
      songQuote: 'Be intehaan, be intehaan... Yun pyaar kar, be intehaan.',
      message:
        'Dear Tamima, I built this whole corner of the internet just to make you blush, laugh, and remind you that out of every road my Duke could take, my favorite destination will always be right beside you.',
      createdAt: '2026-11-27T18:00:00.000Z',
    },
    {
      _id: 'note-2',
      author: 'Tamima',
      mood: 'Wanting the Real Duke',
      songQuote: 'Tumhi dekho na, yeh kya ho gaya, tumhara hoon main aur tum meri.',
      message:
        'Toy bike accepted for now, Soyel… but next ride, I am taking the real Duke and you are holding on tight behind me!',
      createdAt: '2026-11-27T18:10:00.000Z',
    },
  ],
  progress: {
    playerName: 'Tamima',
    quizScore: 0,
    quizCompleted: false,
    solvedPuzzles: [],
    unlockedSecrets: [],
    updatedAt: new Date().toISOString(),
  },
};

function ensureDb() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(DB_PATH)) {
    fs.writeFileSync(DB_PATH, JSON.stringify(INITIAL_DB, null, 2), 'utf-8');
  }
}

function readDb() {
  ensureDb();
  return JSON.parse(fs.readFileSync(DB_PATH, 'utf-8'));
}

function writeDb(data) {
  ensureDb();
  fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2), 'utf-8');
}

module.exports = {
  SONGS,
  ensureDb,
  readDb,
  writeDb,
};
