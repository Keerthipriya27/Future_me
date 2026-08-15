// Extra daily motivational quotes & reminders

export const MOTIVATIONAL_QUOTES = [
  {
    quote: "Start messy. Improve later.",
    author: "Future Me Wisdom",
    tag: "Action"
  },
  {
    quote: "Your future doesn't need perfection. It needs consistency.",
    author: "Daily Reminder",
    tag: "Consistency"
  },
  {
    quote: "One small action can change the direction of an entire day.",
    author: "Mindset Shift",
    tag: "Focus"
  },
  {
    quote: "Keep showing up for the person you're becoming.",
    author: "Self Promise",
    tag: "Identity"
  },
  {
    quote: "The version of you sitting here today is laying the foundation for tomorrow's dreams.",
    author: "Time Capsule",
    tag: "Future Self"
  },
  {
    quote: "Progress isn't always loud. Quiet effort counts just as much.",
    author: "Gentle Reminder",
    tag: "Patience"
  },
  {
    quote: "Small wins compound into big transformations. Honor every step.",
    author: "Growth Note",
    tag: "Celebration"
  }
];

export const getRandomQuote = () => {
  const idx = Math.floor(Math.random() * MOTIVATIONAL_QUOTES.length);
  return MOTIVATIONAL_QUOTES[idx];
};
