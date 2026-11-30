export type PhilosophyCard = {
  num: string;
  icon: string;
  tag: string;
  title: string;
  text: string;
};

export type TeamMember = {
  name: string;
  role: string;
  img: string;
  linkedin: string;
};

export const stats = [
  { target: 3, suffix: "+", label: "YEARS OF CRAFT" },
  { target: 21, suffix: "+", label: "PRODUCTS DELIVERED" },
  { target: 98, suffix: "%", label: "CLIENT RETENTION" },
];

export const philosophyCards: PhilosophyCard[] = [
  {
    num: "01",
    icon: "◉",
    tag: "FRONTIER",
    title: "Innovation",
    text: "Always exploring better ways to solve problems through uncharted tech paradigms, fluid interactions, and intelligent generative systems.",
  },
  {
    num: "02",
    icon: "♧",
    tag: "CULTURE",
    title: "Collaboration",
    text: "Bringing people, disciplines, and technical ambition together to co-create without friction, ego, or dogmatic assumptions.",
  },
  {
    num: "03",
    icon: "◇",
    tag: "DISCIPLINE",
    title: "Excellence",
    text: "Creating meaningful experiences through obsessive attention to micro-typography, sub-millisecond motion, and uncompromising architectural clean code.",
  },
  {
    num: "04",
    icon: "∞",
    tag: "LONGEVITY",
    title: "Growth",
    text: "Building robust digital ecosystems and design systems that scale effortlessly with enterprises without shedding their human resonance.",
  },
];

export const team: TeamMember[] = [
  {
    name: "Mahendra Variya",
    role: "Founder & CEO",
    img: "/img/mahender.png",
    linkedin:
      "https://www.linkedin.com/in/mahendra-variya-789a6881?utm_source=share_via&utm_content=profile&utm_medium=member_android",
  },
  {
    name: "Hardik Mandaviya",
    role: "CTO & Co-founder",
    img: "/img/hardik.png",
    linkedin:
      "https://www.linkedin.com/in/hardik-mandaviya?utm_source=share_via&utm_content=profile&utm_medium=member_android",
  },
  {
    name: "Venkatesh Iyer",
    role: "Strategic Business Consultant",
    img: "/img/Venkatesh.jpeg",
    linkedin:
      "https://www.linkedin.com/in/venkatesh-iyer-12570b26?utm_source=share_via&utm_content=profile&utm_medium=member_android",
  },
  {
    name: "Dhiral Patel",
    role: "Sr. WordPress & Shopify Developer",
    img: "/img/Dhiral.jpg",
    linkedin:
      "https://www.linkedin.com/in/dhiral-patel-05242b1a8?utm_source=share_via&utm_content=profile&utm_medium=member_android",
  },
  {
    name: "Pratik Bharadva",
    role: "Full Stack Developer",
    img: "/img/Pratik.jpg",
    linkedin:
      "https://www.linkedin.com/in/pratik-bharadva-7208b5252?utm_source=share_via&utm_content=profile&utm_medium=member_android",
  },
  {
    name: "Fenil Ambaliya",
    role: "Jr. Developer",
    img: "/img/Fenil.jpg",
    linkedin:
      "https://www.linkedin.com/in/fenil-ambaliya-2144713a0?utm_source=share_via&utm_content=profile&utm_medium=member_android",
  },
];
