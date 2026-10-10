
export const projects = [
  {
    slug: "countflows",
    number: "01",
    name: "CountFlows",
    kind: "SEO & Writing Platform",
    description:
      "A content-focused writing and text analysis platform featuring useful tools for writers, students, and SEO professionals.",
    longDescription:
      "CountFlows is a production website focused on accessible writing and text utilities. My work includes product development, publishing SEO-focused content, deploying the website, and improving search discoverability.",
    url: "https://countflows.com",
    github: "https://github.com/Umair-coder185/Countflow",
    color: "green",
    featured: true,
    stack: [
      "JavaScript",
      "Web Development",
      "Technical SEO",
      "Cloudflare",
      "Google AdSense"
    ],
    highlights: [
      "Live production website",
      "AdSense approved (developer reported)",
      "42 published articles (developer reported)",
      "600K impressions and 4K clicks (developer reported)",
      "SEO, AEO and GEO implementation"
    ],
    challenge:
      "Build a useful text-tools platform that can attract organic traffic while maintaining a simple and accessible user experience.",
    solution:
      "Developed practical writing utilities, built supporting informational content and worked on search visibility, website deployment and ongoing improvements.",
    outcome:
      "The developer reports AdSense approval, approximately 600K search impressions and 4K clicks. These figures should be updated using verified analytics before public publication."
  },
  {
    slug: "mousetester",
    number: "02",
    name: "MouseTester",
    kind: "Interactive Web Utility",
    description:
      "A browser-based platform for testing mouse clicks and input interactions.",
    longDescription:
      "MouseTester focuses on interactive mouse-testing tools with a straightforward experience for users who want to inspect their mouse inputs.",
    url: "https://clickmousetest.com",
    github: "https://github.com/Umair-coder185",
    color: "blue",
    featured: true,
    stack: [
      "JavaScript",
      "Interactive UI",
      "Web Tools",
      "Responsive Design"
    ],
    highlights: [
      "Live utility platform",
      "Interactive mouse testing",
      "Browser-based user experience"
    ],
    challenge:
      "Make mouse input testing accessible through an uncomplicated browser interface.",
    solution:
      "Created an interactive web-tool experience that allows users to test their mouse inputs directly in a browser.",
    outcome:
      "A publicly accessible mouse-testing website. Detailed engagement and performance metrics have not been verified."
  },
  {
    slug: "perfcalcpro",
    number: "03",
    name: "PerfCalcPro",
    kind: "Performance Calculator Platform",
    description:
      "An interactive calculation platform focused on gaming-related performance estimates.",
    longDescription:
      "PerfCalcPro is a web-based calculator platform that helps visitors explore gaming hardware and performance-related estimates.",
    url: "https://perfcalcpro.com",
    github: "https://github.com/Umair-coder185",
    color: "purple",
    featured: true,
    stack: [
      "Web Development",
      "Calculators",
      "Interactive UI",
      "SEO"
    ],
    highlights: [
      "Live calculator website",
      "Interactive estimation tools",
      "Search-focused content structure"
    ],
    challenge:
      "Present technical performance calculations in a clear and approachable web interface.",
    solution:
      "Built a tool-oriented experience with an emphasis on ease of use and practical results.",
    outcome:
      "A publicly accessible calculator platform. Numerical performance claims have not been independently verified."
  },
  {
    slug: "luxe-store",
    number: "04",
    name: "Luxe Store",
    kind: "Full-Stack eCommerce",
    description:
      "A full-stack eCommerce application built using Next.js, MongoDB and Stripe.",
    longDescription:
      "Luxe Store is an eCommerce development project demonstrating storefront interfaces, application architecture and payment integration.",
    url: null,
    github: "https://github.com/Umair-coder185/luxe-store",
    color: "orange",
    featured: true,
    stack: [
      "Next.js",
      "React",
      "MongoDB",
      "Stripe",
      "JavaScript"
    ],
    highlights: [
      "Full-stack application architecture",
      "MongoDB integration",
      "Stripe integration",
      "eCommerce development"
    ],
    challenge:
      "Develop an eCommerce application connecting a storefront with backend services and payment functionality.",
    solution:
      "Implemented a Next.js application using MongoDB and Stripe as part of the full-stack technology stack.",
    outcome:
      "A portfolio development project demonstrating full-stack eCommerce skills. Public production availability is not confirmed."
  }
];

export const skillGroups = [
  {
    title: "Full-Stack Engineering",
    description: "Modern application development",
    skills: [
      "Next.js",
      "React",
      "JavaScript",
      "TypeScript",
      "Node.js",
      "MongoDB",
      "REST APIs",
      "Stripe"
    ]
  },
  {
    title: "Search & Growth",
    description: "Building for discoverability",
    skills: [
      "Technical SEO",
      "On-Page SEO",
      "AEO",
      "GEO",
      "Search Console",
      "Content Strategy",
      "Core Web Vitals"
    ]
  },
  {
    title: "Deployment & Delivery",
    description: "From code to production",
    skills: [
      "Git",
      "GitHub",
      "Vercel",
      "Cloudflare",
      "Hosting Migration",
      "Responsive Design",
      "Deployment"
    ]
  }
];

export function getProject(slug) {
  return projects.find((project) => project.slug === slug);
}
