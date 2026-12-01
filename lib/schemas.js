
const BASE_URL = "https://arshadqadri.site";

export const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${BASE_URL}/#website`,
  name: "Arshad Qadri Portfolio",
  url: `${BASE_URL}/`,
  description:
    "Official portfolio of Arshad Qadri, a Frontend Developer specializing in React.js and Next.js.",
  inLanguage: "en",
  publisher: {
    "@id": `${BASE_URL}/#person`,
  },
};

export const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": `${BASE_URL}/#person`,
  name: "Arshad Qadri",
  url: `${BASE_URL}/`,
  jobTitle: "Frontend Developer",
  description:
    "Frontend Developer specializing in React.js, Next.js, JavaScript, and modern web technologies.",
  knowsAbout: [
    "React.js",
    "Next.js",
    "JavaScript",
    "TypeScript",
    "HTML",
    "CSS",
    "Frontend Development",
    "Web Development",
    "SEO",
  ],
  sameAs: [
    // Add your social profile URLs here
    // "https://github.com/your-username",
    // "https://www.linkedin.com/in/your-profile/",
  ],
};

export const profilePageSchema = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  "@id": `${BASE_URL}/#profilepage`,
  url: `${BASE_URL}/`,
  name: "Arshad Qadri - Frontend Developer Portfolio",
  mainEntity: {
    "@id": `${BASE_URL}/#person`,
  },
};

export const portfolioSchema = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  "@id": `${BASE_URL}/#portfolio`,
  url: `${BASE_URL}/`,
  name: "Arshad Qadri - Projects Portfolio",
  description:
    "Explore projects and work by Arshad Qadri, specializing in React.js and Next.js development.",
  isPartOf: {
    "@id": `${BASE_URL}/#website`,
  },
};
