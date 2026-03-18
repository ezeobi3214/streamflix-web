// ========================================
// STREAMFLIX — Sample Data
// Mirrors the Swift Models.swift
// ========================================

const SampleData = {
  featured: {
    id: 'featured-shadow-dynasty',
    title: 'Shadow Dynasty',
    subtitle: 'Season 2 Now Streaming',
    description: 'In a world where ancient bloodlines hold unimaginable power, the Kael family must navigate political intrigue, forbidden alliances, and a rising darkness that threatens to consume everything they\'ve built. As secrets from the past resurface, loyalties are tested and the fate of the realm hangs in the balance.',
    posterIcon: 'fas fa-crown',
    gradientColors: ['#8B0000', '#1a0000'],
    rating: 9.2,
    year: 2026,
    duration: '8 Episodes',
    genres: ['Drama', 'Fantasy', 'Thriller'],
    maturityRating: 'TV-MA',
    isTrending: true,
    isNew: true,
    is4K: true,
    contentType: 'Series',
    cast: [
      { name: 'Elena Vasquez', role: 'Queen Sera Kael' },
      { name: 'Marcus Webb', role: 'Lord Darian' },
      { name: 'Anya Okafor', role: 'Captain Lyris' },
      { name: 'Jin Tanaka', role: 'Master Ren' },
      { name: 'Sarah Mitchell', role: 'Princess Nova' }
    ],
    episodes: [
      { number: 1, title: 'The Coronation', duration: '58m', description: 'A new ruler rises as old enemies plot in the shadows.' },
      { number: 2, title: 'Blood Oath', duration: '52m', description: 'An ancient pact is discovered that could change everything.' },
      { number: 3, title: 'The Siege', duration: '61m', description: 'The capital comes under attack from an unexpected foe.' },
      { number: 4, title: 'Whispers', duration: '55m', description: 'Betrayal lurks within the inner circle.' },
      { number: 5, title: 'Shattered Crown', duration: '49m', description: 'The queen faces her darkest hour.' },
      { number: 6, title: 'Rising Tide', duration: '57m', description: 'Allies emerge from the most unlikely places.' },
      { number: 7, title: 'The Reckoning', duration: '63m', description: 'Battle lines are drawn for the final confrontation.' },
      { number: 8, title: 'Dynasty', duration: '72m', description: 'The fate of the realm is decided once and for all.' }
    ]
  },

  allContent: [
    {
      id: 'neon-ronin',
      title: 'Neon Ronin',
      subtitle: 'A Cyberpunk Saga',
      description: 'In neo-Tokyo 2089, a ronin hacker battles megacorporations to uncover the truth about her erased past. Neon-soaked streets hide deadly secrets in this thrilling cyberpunk odyssey.',
      posterIcon: 'fas fa-bolt',
      gradientColors: ['#FF006E', '#1a001a'],
      rating: 8.7, year: 2025, duration: '2h 18m',
      genres: ['Action', 'Sci-Fi', 'Thriller'],
      maturityRating: 'R', isTrending: true, isNew: true, is4K: true,
      contentType: 'Movie',
      cast: [
        { name: 'Yuki Sato', role: 'Kaida' },
        { name: 'Derek Chen', role: 'Ghost' },
        { name: 'Maria Santos', role: 'Oracle' }
      ],
      episodes: null
    },
    {
      id: 'the-last-frontier',
      title: 'The Last Frontier',
      subtitle: "Earth's Final Stand",
      description: 'When an alien signal is decoded, humanity must unite or face extinction. A diverse team embarks on a mission that will determine the future of the human race.',
      posterIcon: 'fas fa-globe-americas',
      gradientColors: ['#006400', '#001a00'],
      rating: 8.4, year: 2026, duration: '6 Episodes',
      genres: ['Sci-Fi', 'Drama', 'Adventure'],
      maturityRating: 'TV-14', isTrending: true, isNew: false, is4K: true,
      contentType: 'Series',
      cast: [
        { name: 'James Porter', role: 'Commander Hayes' },
        { name: 'Priya Sharma', role: 'Dr. Meera Patel' },
        { name: 'Olaf Henriksen', role: 'Bjorn' }
      ],
      episodes: [
        { number: 1, title: 'Contact', duration: '55m', description: 'A mysterious signal changes everything.' },
        { number: 2, title: 'Assembly', duration: '48m', description: 'The team is brought together.' },
        { number: 3, title: 'Departure', duration: '52m', description: 'They leave Earth behind.' },
        { number: 4, title: 'Discovery', duration: '56m', description: 'What they find defies all expectations.' },
        { number: 5, title: 'Betrayal', duration: '50m', description: 'Trust is shattered.' },
        { number: 6, title: 'Frontier', duration: '65m', description: 'The final mission begins.' }
      ]
    },
    {
      id: 'whisper-house',
      title: 'Whisper House',
      subtitle: 'Some Secrets Never Die',
      description: 'A family moves into a Victorian mansion with a horrifying past. As they uncover the house\'s dark history, they realize the walls are listening.',
      posterIcon: 'fas fa-house-chimney',
      gradientColors: ['#191970', '#0a0a2e'],
      rating: 7.9, year: 2025, duration: '1h 52m',
      genres: ['Horror', 'Mystery', 'Thriller'],
      maturityRating: 'R', isTrending: false, isNew: true, is4K: false,
      contentType: 'Movie',
      cast: [
        { name: 'Rebecca Holloway', role: 'Claire Mercer' },
        { name: 'Tom Russo', role: 'David Mercer' }
      ],
      episodes: null
    },
    {
      id: 'ember-ash',
      title: 'Ember & Ash',
      subtitle: 'Love in the Ruins',
      description: 'In a post-apocalyptic world, two survivors from rival factions fall in love while searching for the mythical safe zone known as Eden.',
      posterIcon: 'fas fa-fire',
      gradientColors: ['#FF4500', '#1a0800'],
      rating: 8.1, year: 2026, duration: '2h 05m',
      genres: ['Romance', 'Drama', 'Adventure'],
      maturityRating: 'PG-13', isTrending: true, isNew: false, is4K: true,
      contentType: 'Movie',
      cast: [
        { name: 'Luna Clarke', role: 'Ember' },
        { name: 'Kai Nakamura', role: 'Ash' },
        { name: 'Victor Obi', role: 'Sage' }
      ],
      episodes: null
    },
    {
      id: 'code-zero',
      title: 'Code Zero',
      subtitle: 'The Hack That Changed the World',
      description: 'Based on real events: a team of whistleblower hackers exposes the largest government surveillance program in history.',
      posterIcon: 'fas fa-shield-halved',
      gradientColors: ['#00CED1', '#001a1a'],
      rating: 8.8, year: 2025, duration: '10 Episodes',
      genres: ['Thriller', 'Crime', 'Drama'],
      maturityRating: 'TV-MA', isTrending: true, isNew: true, is4K: true,
      contentType: 'Series',
      cast: [
        { name: 'Alex Drummond', role: 'Zero' },
        { name: 'Nina Fedorov', role: 'Cipher' },
        { name: 'Ray Baptiste', role: 'Architect' }
      ],
      episodes: [
        { number: 1, title: 'Breach', duration: '47m', description: 'The first hack reveals a terrifying truth.' },
        { number: 2, title: 'Ghost Protocol', duration: '44m', description: 'They go underground.' },
        { number: 3, title: 'Firewall', duration: '51m', description: 'The government fights back.' },
        { number: 4, title: 'Leak', duration: '46m', description: 'The world learns the truth.' },
        { number: 5, title: 'Hunted', duration: '53m', description: 'The team is scattered.' }
      ]
    },
    {
      id: 'laughing-stock',
      title: 'Laughing Stock',
      subtitle: 'Comedy Special',
      description: 'Stand-up legend Ricky Fontaine delivers his most personal and hilarious special yet.',
      posterIcon: 'fas fa-masks-theater',
      gradientColors: ['#FFD700', '#1a1500'],
      rating: 7.5, year: 2026, duration: '1h 15m',
      genres: ['Comedy'],
      maturityRating: 'TV-14', isTrending: false, isNew: true, is4K: false,
      contentType: 'Movie',
      cast: [{ name: 'Ricky Fontaine', role: 'Himself' }],
      episodes: null
    },
    {
      id: 'planet-unknown',
      title: 'Planet Unknown',
      subtitle: 'A Journey Beyond',
      description: 'Award-winning documentary exploring the most extreme and mysterious environments on Earth.',
      posterIcon: 'fas fa-mountain-sun',
      gradientColors: ['#228B22', '#0a1a0a'],
      rating: 9.0, year: 2025, duration: '6 Episodes',
      genres: ['Documentary', 'Adventure'],
      maturityRating: 'PG', isTrending: true, isNew: false, is4K: true,
      contentType: 'Documentary',
      cast: [{ name: 'David Harlow', role: 'Narrator' }],
      episodes: [
        { number: 1, title: 'The Abyss', duration: '52m', description: 'Descending into the deepest oceans.' },
        { number: 2, title: 'Frozen Kingdoms', duration: '48m', description: 'Life at the extremes of cold.' },
        { number: 3, title: 'Hidden Caves', duration: '50m', description: 'Exploring untouched underground worlds.' }
      ]
    },
    {
      id: 'ronin-academy',
      title: 'Ronin Academy',
      subtitle: 'Honor. Courage. Destiny.',
      description: 'At a secret academy in the mountains of Japan, young warriors train in ancient arts while battling modern-day threats.',
      posterIcon: 'fas fa-hand-fist',
      gradientColors: ['#DC143C', '#1a0008'],
      rating: 8.6, year: 2026, duration: '12 Episodes',
      genres: ['Animation', 'Action', 'Fantasy'],
      maturityRating: 'TV-14', isTrending: false, isNew: true, is4K: true,
      contentType: 'Anime',
      cast: [
        { name: 'Hiro Takeshi', role: 'Kenji (voice)' },
        { name: 'Sakura Ito', role: 'Yuki (voice)' }
      ],
      episodes: [
        { number: 1, title: 'Initiation', duration: '24m', description: 'A new student arrives at the academy.' },
        { number: 2, title: 'First Blood', duration: '24m', description: 'The trials begin.' },
        { number: 3, title: 'Shadow Arts', duration: '24m', description: 'Hidden techniques are revealed.' },
        { number: 4, title: 'The Tournament', duration: '24m', description: 'Students face off in combat.' }
      ]
    },
    {
      id: 'midnight-heist',
      title: 'Midnight Heist',
      subtitle: 'One Night. One Chance.',
      description: 'Six strangers with unique skills are recruited for an impossible heist: steal a priceless artifact from the world\'s most secure vault.',
      posterIcon: 'fas fa-moon',
      gradientColors: ['#4B0082', '#0a0020'],
      rating: 8.3, year: 2025, duration: '2h 22m',
      genres: ['Action', 'Thriller', 'Crime'],
      maturityRating: 'R', isTrending: true, isNew: false, is4K: true,
      contentType: 'Movie',
      cast: [
        { name: 'Sofia Rodriguez', role: 'The Architect' },
        { name: 'Liam Chase', role: 'The Ghost' },
        { name: 'Amara Diallo', role: 'The Hacker' },
        { name: 'Chen Wei', role: 'The Muscle' }
      ],
      episodes: null
    }
  ],

  continueWatching: [
    { contentIndex: 0, progress: 0.65, episode: null },
    { contentIndex: 1, progress: 0.30, episode: 3 },
    { contentIndex: 4, progress: 0.80, episode: 7 },
    { contentIndex: 8, progress: 0.45, episode: null }
  ],

  getContentRows() {
    return [
      {
        title: 'Trending Now',
        icon: 'fas fa-fire',
        items: this.allContent.filter(c => c.isTrending)
      },
      {
        title: 'New Releases',
        icon: 'fas fa-sparkles',
        items: this.allContent.filter(c => c.isNew)
      },
      {
        title: 'Top Rated',
        icon: 'fas fa-star',
        items: [...this.allContent].sort((a, b) => b.rating - a.rating)
      },
      {
        title: 'Movies',
        icon: 'fas fa-film',
        items: this.allContent.filter(c => c.contentType === 'Movie')
      },
      {
        title: 'Series',
        icon: 'fas fa-tv',
        items: this.allContent.filter(c => c.contentType === 'Series')
      },
      {
        title: 'Action & Thriller',
        icon: 'fas fa-bolt',
        items: this.allContent.filter(c => c.genres.includes('Action') || c.genres.includes('Thriller'))
      }
    ];
  },

  getContinueWatching() {
    return this.continueWatching.map(cw => ({
      content: this.allContent[cw.contentIndex],
      progress: cw.progress,
      episode: cw.episode
    }));
  }
};
