export type FaqItem = {
  num: string;
  accent: string;
  q: string;
  a: string;
};

export const faqs: FaqItem[] = [
  {
    num: "01",
    accent: "#6B4EFF",
    q: "My website is not ranking well in search results. What do I do?",
    a: "If users aren’t clicking, buying, or staying, your UX is broken. We craft research-led, conversion-focused, and visually stunning experiences that make them want to.",
  },
  {
    num: "02",
    accent: "#C6F432",
    q: "Users say my website doesn’t load fast enough",
    a: "A slow site kills conversions. We design and optimize for blazing-fast speed that keeps users hooked.",
  },
  {
    num: "03",
    accent: "#111111",
    q: "My app isn’t getting enough downloads.",
    a: "Your app deserves more downloads. Stand out with seamless UX, high performance, and smart growth strategies that make people hit install.",
  },
  {
    num: "04",
    accent: "#6B4EFF",
    q: "How do I make my app more user-friendly?",
    a: "Remove friction. Clear navigation, sharp hierarchy, and real-user testing make every tap feel obvious.",
  },
  {
    num: "05",
    accent: "#E5322D",
    q: "How do I make transitions smoother on my app/website?",
    a: "Smooth transitions need smart animations, fast performance, and seamless interactions. Nail these, and users stay hooked.",
  },
  {
    num: "06",
    accent: "#6B4EFF",
    q: "My website often crashes when it has a surge of traffic.",
    a: "Your site crashes under traffic spikes because it’s not built to scale. Optimize hosting, implement caching, and use a robust backend to handle the load.",
  },
];
