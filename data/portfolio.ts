export type Project = {
  name: string; // big outlined text beside the image
  url: string; // live website
  cover: string; // 1st image (cover)
  shot: string; // 2nd image: full-page screenshot, scrolls on hover
  title: string; // tagline
};

export type PortfolioPage = {
  slug: string;
  title: { first?: string; accent: string }; // accent = orange word
  breadcrumb: string; // text after "PORTFOLIO >"
  heroBg: string;
  reverseFirst: boolean; // first project: image on the right?
  projects: Project[];
};

/* ---------------- Projects (shared between pages) ---------------- */

const truewanderer: Project = {
  name: "Truewanderer",
  url: "https://truewanderer.in/",
  cover: "/img/uiux-2.jpg",
  shot: "/img/uiux-2-hover.png",
  title: "Explore The World Differently",
};

const medivoyageglobal: Project = {
  name: "Medivoyageglobal",
  url: "https://medivoyageglobal.com/",
  cover: "/img/uiux-3.png",
  shot: "/img/uiux-3-hover.png",
  title: "Quality Healthcare, Made Simple!",
};

const iaapinc: Project = {
  name: "Iaapinc",
  url: "https://iaapinc.com/",
  cover: "/img/uiux-4.png",
  shot: "/img/uiux-4-hover.png",
  title: "Smart Solutions For Growing Businesses",
};

const protogrow: Project = {
  name: "Protogrow",
  url: "https://www.protogrow.in/",
  cover: "/img/web-1.png",
  shot: "/img/web-1-hover.png",
  title: "Nutrition That Fuels Your Strength",
};

const matrixpharmacorp: Project = {
  name: "Matrixpharmacorp",
  url: "https://matrixpharmacorp.com/",
  cover: "/img/web-3.png",
  shot: "/img/web-3-hover.png",
  title: "Trusted Quality In Every Formulation",
};

const vedicana: Project = {
  name: "Vedicana",
  url: "https://vedicana.com/",
  cover: "/img/uiux-1.png",
  shot: "/img/uiux-1-hover.png",
  title: "Does your skincare speak the language of nature?",
};

const avmschools: Project = {
  name: "AVMSchools",
  url: "https://avmschools.ac.in/",
  cover: "/img/web-2.jpg",
  shot: "/img/web-2-hover.png",
  title: "Where Young Minds Learn And Grow",
};

const tag4access: Project = {
    name: "Tag4Access",
    url: "https://play.google.com/store/apps/details?id=com.tag4access.app&hl=en_IN&pli=1",
    cover: "/img/app-1.png",
    shot: "/img/app-1-hover.png",
    title: "Accessible Places, Made Easy To Find",
};

const financialCrm: Project = {
    name: "Financial CRM",
    url: "https://play.google.com/store/apps/details?id=com.tag4access.app&hl=en_IN&pli=1",
    cover: "/img/app-2.png",
    shot: "/img/app-hover-2.jpg",
    title: "Efficiency and Insight for Finance Teams",
};

const seo: Project = {
    name: "SEO",
    url: "#",
    cover: "/img/seo-1.png",
    shot: "/img/seo-hover-1.jpg",
    title: "Discover how our SEO strategies delivered real traffic and ranking results.",
};

const payperclick: Project = {
    name: "Pay Per Click",
    url: "https://play.google.com/store/apps/details?id=com.tag4access.app&hl=en_IN&pli=1",
    cover: "/img/seo-2.png",
    shot: "/img/seo-hover-2.jpg",
    title: "Explore our PPC campaigns that delivered high ROI and real results.",
};

const elevateyourliving: Project = {
    name: "Elevate Your Living",
    url: "",
    cover: "/img/PMS Cover.jpg",
    shot: "/img/PMS-hover-1.png",
    title: "Transform your space with that comfort, and durability.",
}

/* ---------------- Pages ----------------
     Order here = order of the slider on /portfolio and of the
     "Previous / Next Project" links (it loops). */

export const portfolioPages: PortfolioPage[] = [
  {
    slug: "uiux",
    title: { first: "UI/UX", accent: "Design" },
    breadcrumb: "UI/UX Design",
    heroBg: "/img/UI-UX.png",
    reverseFirst: true,
    projects: [truewanderer, medivoyageglobal, iaapinc],
  },
  {
    slug: "web",
    title: { first: "Web", accent: "Development" },
    breadcrumb: "Web Development",
    heroBg: "/img/WebDevelopment.png",
    reverseFirst: false,
    projects: [
      protogrow,
      medivoyageglobal,
      matrixpharmacorp,
      vedicana,
      truewanderer,
      iaapinc,
      avmschools,
    ],
  },
  {
    slug: "app",
    title: { first: "App", accent: "Analysis" },
    breadcrumb: "App Analysis",
    heroBg: "/img/AppDevelopment.png",
    reverseFirst: false,
    projects: [tag4access, financialCrm],
  },
  {
    slug: "seo",
    title: { first: "SEO &", accent: "Analysis" },
    breadcrumb: "SEO & Analysis",
    heroBg: "/img/SEO.png",
    reverseFirst: false,
    projects: [seo, payperclick],
  },
  {
    slug: "saas",
    title: { accent: "SaaS" },
    breadcrumb: "SaaS",
    heroBg: "/img/SaaS.png",
    reverseFirst: false,
    projects: [elevateyourliving],
  },
];

export function getPage(slug: string) {
  return portfolioPages.find((p) => p.slug === slug);
}

export function getPrevNext(slug: string) {
  const i = portfolioPages.findIndex((p) => p.slug === slug);
  const n = portfolioPages.length;
  return {
    prev: portfolioPages[(i - 1 + n) % n],
    next: portfolioPages[(i + 1) % n],
  };
}
