// BTS & Prabhas Inspiration datasets mapped to uploaded photos in public/images/bts/
// Styled for the Chocolate + Old Book & Aged Paper Palette

export const BTS_MEMBERS = [
  {
    id: 'prabhas',
    name: 'Prabhas',
    title: 'The Rebel Star & Ultimate Strength',
    accentColor: '#B8955A',
    badgeColor: '#24150F',
    textColor: '#FFF9ED',
    quote: 'Courage is not the absence of fear, but the triumph over it.',
    longQuote: 'When you set your mind on a massive goal, stay dedicated through every trial. Dedication and patience turn impossibility into destiny.',
    trait: 'Unshakeable Dedication & Courage',
    bgPattern: 'linear-gradient(135deg, #FFF9ED 0%, #B8955A 100%)',
    photoUrl: '/images/bts/prabhas.jpg'
  },
  {
    id: 'rm',
    name: 'RM',
    title: 'The Leader & Dreamer',
    accentColor: '#F3E8D0',
    badgeColor: '#B8955A',
    textColor: '#211711',
    quote: 'Think it. Start it. Build it.',
    longQuote: 'The world changes when you change your perspective. Write down your vision and take one quiet step forward today.',
    trait: 'Visionary & Deep Mind',
    bgPattern: 'linear-gradient(135deg, #FFF9ED 0%, #F3E8D0 100%)',
    photoUrl: '/images/bts/rm.jpg'
  },
  {
    id: 'jin',
    name: 'Jin',
    title: 'The Heart & Warmth',
    accentColor: '#E5D7C2',
    badgeColor: '#C8B294',
    textColor: '#211711',
    quote: 'Take care of yourself while chasing your dreams.',
    longQuote: 'Your effort is for you to know, but remember to praise yourself for coming this far today.',
    trait: 'Self-Love & Joy',
    bgPattern: 'linear-gradient(135deg, #F3E8D0 0%, #E5D7C2 100%)',
    photoUrl: '/images/bts/jin.jpg'
  },
  {
    id: 'suga',
    name: 'SUGA',
    title: 'The Silent Flame',
    accentColor: '#C8B294',
    badgeColor: '#654532',
    textColor: '#FFF9ED',
    quote: 'Quiet progress is still progress.',
    longQuote: 'Don\'t let anyone break your pace. Even small, silent steps move you across mountains.',
    trait: 'Resilience & Focus',
    bgPattern: 'linear-gradient(135deg, #E8DED0 0%, #C8B294 100%)',
    photoUrl: '/images/bts/suga.jpg'
  },
  {
    id: 'jhope',
    name: 'j-hope',
    title: 'The Sunshine & Energy',
    accentColor: '#F3E8D0',
    badgeColor: '#B8955A',
    textColor: '#211711',
    quote: 'Keep your light on.',
    longQuote: 'Hope is a decision you make every single morning. Bring your brightest energy into today.',
    trait: 'Positivity & Passion',
    bgPattern: 'linear-gradient(135deg, #FFF9ED 0%, #F3E8D0 100%)',
    photoUrl: '/images/bts/jhope.jpg'
  },
  {
    id: 'jimin',
    name: 'Jimin',
    title: 'The Grace & Dedication',
    accentColor: '#E5D7C2',
    badgeColor: '#B8955A',
    textColor: '#211711',
    quote: 'Be proud of every small step.',
    longQuote: 'You don\'t have to reach the final peak today. Be gentle with yourself and appreciate every single stride.',
    trait: 'Elegance & Compassion',
    bgPattern: 'linear-gradient(135deg, #F3E8D0 0%, #E5D7C2 100%)',
    photoUrl: '/images/bts/jimin.jpg'
  },
  {
    id: 'v',
    name: 'V',
    title: 'The Free Spirit & Soul',
    accentColor: '#C8B294',
    badgeColor: '#654532',
    textColor: '#FFF9ED',
    quote: 'Take your time. You\'re still becoming.',
    longQuote: 'Art takes time. Your life is your masterpiece, so paint it at your own steady, beautiful rhythm.',
    trait: 'Uniqueness & Warmth',
    bgPattern: 'linear-gradient(135deg, #E8DED0 0%, #C8B294 100%)',
    photoUrl: '/images/bts/v.jpg'
  },
  {
    id: 'jungkook',
    name: 'Jungkook',
    title: 'The Golden Determination',
    accentColor: '#B8955A',
    badgeColor: '#3A2117',
    textColor: '#FFF9ED',
    quote: 'Keep going. You’re closer than you think.',
    longQuote: 'Never stop learning and pushing limits. Your future self will look back and thank you for taking action today.',
    trait: 'Passion & Growth',
    bgPattern: 'linear-gradient(135deg, #F3E8D0 0%, #B8955A 100%)',
    photoUrl: '/images/bts/jk.jpg'
  }
];

export const PRABHAS_PHOTOS = [
  { id: 'p1', url: '/images/bts/prabhas.jpg', title: 'Prabhas ✦ Rebel Star Courage' },
  { id: 'p2', url: '/images/bts/prabhas2.jpg', title: 'Prabhas ✦ Unshakeable Focus' },
  { id: 'p3', url: '/images/bts/prabhas3.jpeg', title: 'Prabhas ✦ Dedication & Greatness' }
];

export const BTS_GROUPS = [
  { id: 'g1', url: '/images/bts/bts_group1.jpg', title: 'Together in Music & Hope ✦' },
  { id: 'g2', url: '/images/bts/bts_group2.jpg', title: 'Youth & Eternal Memories 📖' },
  { id: 'g3', url: '/images/bts/bts_group3.jpg', title: 'Light & Stage ✨' },
  { id: 'g4', url: '/images/bts/bts_group4.jpg', title: '7 Hearts as One 🤎' },
  { id: 'g5', url: '/images/bts/bts_group5.jpg', title: 'Forever Young & Strong ✦' }
];

export const getMemberById = (id) => {
  return BTS_MEMBERS.find(m => m.id === id) || BTS_MEMBERS[0];
};

export const getRandomMember = () => {
  const index = Math.floor(Math.random() * BTS_MEMBERS.length);
  return BTS_MEMBERS[index];
};
