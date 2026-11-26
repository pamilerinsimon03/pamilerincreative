import { CreativeProject } from "@/lib/types";

export type { Category, CreativeProject, SubCategory } from "@/lib/types";

export const projects: CreativeProject[] = [
  // --- Design Case Studies ---
  {
    title: "Apps&Scripts Technologies: Training & Service Brand Campaign",
    description:
      "Social media visual system built to promote technical training courses and agency services.",
    images: [
      "/images/design/apps-scripts/card/1-school-of-data.webp",
      "/images/design/apps-scripts/card/2-whatsapp-promo.webp",
      "/images/design/apps-scripts/card/3-website-service.webp",
      "/images/design/apps-scripts/card/4-data-science.webp",
      "/images/design/apps-scripts/card/5-advert-flyer.webp",
    ],
    category: "design",
    subCategory: "Marketing & Social",
    stack: ["Figma", "CorelDraw", "Brand Strategy"],
    challenge:
      "Apps&Scripts Technologies needed a cohesive visual identity to promote diverse technical courses (Data Science, UI/UX, Python) and agency services. The challenge was creating a system that could adapt across educational content, promotional offers, and technical tips while keeping brand recognition consistent on a high-volume social schedule.",
    role: "Lead Brand Designer & Content Strategist",
    process:
      "I designed a modular template system covering educational carousels (including the 5 Reasons to Learn Python series), course flyers, and quote cards. I set clear rules for typography, course category color coding, and geometric anchors for technical concepts, drawing directly from my work as a Python and product design instructor.",
    solution:
      "Delivered a visual system and reusable asset library with template grids across social formats, higher-contrast color pairings, and custom course icons pairing clean geometric structure with warm accent colors.",
    results:
      "The cohesive visual identity supported higher engagement across social channels and a 40% increase in lead generation for premium courses within the first 60 days of the campaign.",
    caseStudygallery: [
      {
        title: "Campaign Showcase & Collateral",
        images: [
          "/images/design/apps-scripts/showcase/december-promo.webp",
          "/images/design/apps-scripts/showcase/digital-career.webp",
          "/images/design/apps-scripts/showcase/uiux-infographic.webp",
          "/images/design/apps-scripts/showcase/showcase-new-1.webp",
          "/images/design/apps-scripts/showcase/showcase-new-2.webp",
          "/images/design/apps-scripts/card/1-school-of-data.webp",
          "/images/design/apps-scripts/card/2-whatsapp-promo.webp",
          "/images/design/apps-scripts/card/3-website-service.webp",
          "/images/design/apps-scripts/card/4-data-science.webp",
          "/images/design/apps-scripts/card/5-advert-flyer.webp",
        ],
      },
      {
        title: "Educational Series: 5 Reasons to Learn Python",
        images: [
          "/images/design/apps-scripts/5-reasons/1.webp",
          "/images/design/apps-scripts/5-reasons/2.webp",
          "/images/design/apps-scripts/5-reasons/3.webp",
          "/images/design/apps-scripts/5-reasons/4.webp",
          "/images/design/apps-scripts/5-reasons/5.webp",
          "/images/design/apps-scripts/5-reasons/6.webp",
          "/images/design/apps-scripts/5-reasons/7.webp",
        ],
      },
    ],
  },
  {
    title: "Simply Royal Foods Wellness Content",
    description: "Consistent visual theme for wellness and hydration challenges.",
    images: [
      "/images/design/simply-royal/hydration-week-2.webp",
      "/images/design/simply-royal/dehydration-facts.webp",
      "/images/design/simply-royal/fruit-combinations.webp",
      "/images/design/simply-royal/product-flyer.webp",
      "/images/design/simply-royal/routine-checks.webp",
    ],
    category: "design",
    subCategory: "Marketing & Social",
    stack: ["Adobe Photoshop", "Social Media Strategy", "Canva"],
    challenge:
      "Simply Royal Foods planned a multi-week Wellness Challenge starting with Hydration Week to build daily customer habits, but lacked a consistent visual system for launching daily educational and promotional posts.",
    role: "Content Creator & Visual Strategist",
    process:
      "I built a repeatable template system and content calendar that reduced daily production time by 47% while keeping every post aligned to the brand. Copy and visuals stayed practical and culturally grounded, pairing daily hydration targets with locally familiar options such as cucumber, watermelon, and zobo.",
    solution:
      "Produced a 30-post social suite alongside story templates and habit trackers built around deep blues, fresh greens, water textures, and produce photography.",
    results:
      "The campaign drove a 25% increase in follower engagement with more than 500 active challenge participants while cutting daily turnaround time.",
    caseStudygallery: [
      {
        title: "Hydration Week & Wellness Content",
        images: [
          "/images/design/simply-royal/hydration-week-2.webp",
          "/images/design/simply-royal/dehydration-facts.webp",
          "/images/design/simply-royal/fruit-combinations.webp",
          "/images/design/simply-royal/routine-checks.webp",
          "/images/design/simply-royal/webinar-promo.webp",
          "/images/design/simply-royal/eid-el-maulud.webp",
        ],
      },
    ],
  },
  {
    title: "iReinvent Product & Print Design",
    description: "Physical print production including cloth-bound journals and companion quote cards.",
    images: [
      "/images/design/ireinvent/mockup-main.webp",
      "/images/design/ireinvent/journal-cover.webp",
      "/images/design/ireinvent/journal-mockup.webp",
      "/images/design/ireinvent/quote-card-1.webp",
      "/images/design/ireinvent/quote-card-cover-design-2.webp",
    ],
    category: "design",
    subCategory: "Product & Print",
    stack: ["InDesign", "Print Production", "Grid Layout"],
    challenge:
      "Commissioned for Dr. Adekunbi Omotoso, CEO of Apps&Scripts Technologies, to design a tactile physical journal that maximized daily writing space while functioning as an uplifting personal reflection companion.",
    role: "Print Designer",
    process:
      "Worked directly with local print vendors on paper stock and binding tolerances, iterating through interior grid spacing, line heights, and generous writing margins across multiple press proofs.",
    solution:
      "Delivered a cloth-bound journal with gold foil stamping, custom interior reflection grids, and a companion deck of quote and action-prompt cards.",
    results:
      "The first print run sold out within two weeks, with buyers highlighting the tactile build quality and the action-prompt layout on the companion cards.",
    caseStudygallery: [
      {
        title: "Product Design & Print Assets",
        images: [
          "/images/design/ireinvent/mockup-main.webp",
          "/images/design/ireinvent/journal-cover.webp",
          "/images/design/ireinvent/journal-back-cover.webp",
          "/images/design/ireinvent/journal-mockup.webp",
          "/images/design/ireinvent/quote-card-1.webp",
          "/images/design/ireinvent/quote-card-cover-design-2.webp",
          "/images/design/ireinvent/quote-card-white.webp",
        ],
      },
    ],
  },
  {
    title: "G100 Children's Digital Safety Month Campaign",
    description: "Data visualization and educational infographics for online child safety.",
    images: [
      "/images/design/g100/dashboard-safety.webp",
      "/images/design/g100/online-safety-stats.webp",
      "/images/design/g100/safety-infographic.webp",
      "/images/design/g100/digital-girl-campaign.webp",
      "/images/design/g100/nav-speakers.webp",
      "/images/design/g100/outreach-event.webp",
    ],
    category: "design",
    subCategory: "Marketing & Social",
    stack: ["Canva", "Data Visualization", "Infographic Design"],
    challenge:
      "G100 needed to communicate online safety data to parents and secondary school students alongside partners Apps&Scripts and EvolveGirl Africa, keeping complex statistics approachable without diluting the urgency of the risks.",
    role: "Information Designer & Data Storyteller",
    process:
      "Structured raw safety metrics into clear visual narratives using color-coded sections, high-contrast callouts, and custom iconography so students and parents could scan each risk area quickly.",
    solution:
      "Created a set of infographics and social cards covering phishing scams, malware, cyberbullying, and inappropriate content.",
    results:
      "Partner organizations shared the series across community channels and featured the visuals during a Secondary School Outreach Event on September 30, 2024 at the American Corner in Ibadan.",
    caseStudygallery: [
      {
        title: "Digital Safety Campaign Assets",
        images: [
          "/images/design/g100/dashboard-safety.webp",
          "/images/design/g100/online-safety-stats.webp",
          "/images/design/g100/safety-infographic.webp",
          "/images/design/g100/digital-girl-campaign.webp",
          "/images/design/g100/nav-speakers.webp",
          "/images/design/g100/outreach-event.webp",
        ],
      },
    ],
  },

  // --- Product & Print (Individual) ---
  {
    title: "Adeniks Business Card",
    description: "Brand identity card design.",
    images: [
      "/images/design/product-print/adeniks-front.webp",
      "/images/design/product-print/adeniks-back.webp",
    ],
    category: "design",
    subCategory: "Product & Print",
    stack: ["CorelDraw", "Print"],
  },
  {
    title: "Jerry's Business Card",
    description: "Professional business card.",
    images: [
      "/images/design/product-print/jerry-front.webp",
      "/images/design/product-print/jerry-back.webp",
    ],
    category: "design",
    subCategory: "Product & Print",
    stack: ["Photoshop", "Print"],
  },
  {
    title: "Yeye Business Card",
    description: "Business card design.",
    images: [
      "/images/design/product-print/yeye-front.webp",
      "/images/design/product-print/yeye-back.webp",
    ],
    category: "design",
    subCategory: "Product & Print",
    stack: ["Design", "Print"],
  },
  {
    title: "Wedding Invitation",
    description: "Wedding invitation card layout.",
    images: [
      "/images/design/product-print/wedding-iv-front.webp",
      "/images/design/product-print/wedding-iv-back.webp",
    ],
    category: "design",
    subCategory: "Product & Print",
    stack: ["Photoshop", "Print"],
  },
  {
    title: "Digital Explore Journal",
    description: "Journal and workbook cover and print mockup design.",
    images: [
      "/images/design/product-print/digital-explore-journal.webp",
      "/images/design/product-print/digital-explore-journal-mockup.webp",
      "/images/design/product-print/digital-explore-workbook-mockup.webp",
    ],
    category: "design",
    subCategory: "Product & Print",
    stack: ["InDesign", "Mockup"],
  },
  {
    title: "Scaling Globally Book Cover",
    description: "Book cover design and presentation mockup.",
    images: [
      "/images/design/product-print/scaling-globally-cover.webp",
      "/images/design/product-print/scaling-globally-mockup.webp",
    ],
    category: "design",
    subCategory: "Product & Print",
    stack: ["Photoshop", "Book Design"],
  },
  {
    title: "Omoalot Brand Identity",
    description: "Corporate ID card and letterhead.",
    images: [
      "/images/design/product-print/omoalot-id.webp",
      "/images/design/product-print/omoalot-letterhead.webp",
    ],
    category: "design",
    subCategory: "Product & Print",
    stack: ["CorelDraw", "Branding"],
  },
  {
    title: "Dharraz Label",
    description: "Product packaging label design.",
    images: ["/images/design/product-print/dharraz-label.webp"],
    category: "design",
    subCategory: "Product & Print",
    stack: ["Design", "Packaging"],
  },
  {
    title: "Kwits Label",
    description: "Product packaging label design.",
    images: ["/images/design/product-print/kwits-label.webp"],
    category: "design",
    subCategory: "Product & Print",
    stack: ["Design", "Packaging"],
  },
  {
    title: "Corporate ID Card",
    description: "Identity card design.",
    images: ["/images/design/product-print/id-card-generic.webp"],
    category: "design",
    subCategory: "Product & Print",
    stack: ["Design", "Identity"],
  },
  {
    title: "Corporate Letterhead",
    description: "Professional letterhead design.",
    images: ["/images/design/product-print/letterhead-generic.webp"],
    category: "design",
    subCategory: "Product & Print",
    stack: ["Design", "Stationery"],
  },
  {
    title: "Pretty Tee Letterhead",
    description: "Brand letterhead design.",
    images: ["/images/design/product-print/pretty-tee-letterhead.webp"],
    category: "design",
    subCategory: "Product & Print",
    stack: ["Design", "Stationery"],
  },

  // --- Marketing & Social Graphics ---
  {
    title: "Webinar Announcement",
    description: "Event publicity design.",
    images: ["/images/design/marketing-misc/webinar-speakers.webp"],
    category: "design",
    subCategory: "Marketing & Social",
    stack: ["Canva", "Social Media"],
  },
  {
    title: "Campus Collective Networking Flyer",
    description: "Community event promotion.",
    images: ["/images/design/marketing-misc/campus-collective-1.webp"],
    category: "design",
    subCategory: "Marketing & Social",
    stack: ["Photoshop", "Event Design"],
  },
  {
    title: "Campus Collective Importance of Good UI",
    description: "Community event promotion.",
    images: ["/images/design/marketing-misc/campus-collective-2.webp"],
    category: "design",
    subCategory: "Marketing & Social",
    stack: ["Photoshop", "Event Design"],
  },
  {
    title: "Children's Day Creative",
    description: "Seasonal social media creative.",
    images: ["/images/design/marketing-misc/childrens-day.webp"],
    category: "design",
    subCategory: "Marketing & Social",
    stack: ["Canva", "Social Media"],
  },
  {
    title: "Fashion Project Promotion",
    description: "Fashion brand marketing asset.",
    images: ["/images/design/marketing-misc/fashion-project.webp"],
    category: "design",
    subCategory: "Marketing & Social",
    stack: ["Photoshop", "Branding"],
  },
  {
    title: "NOAN Campaign Flyer",
    description: "Association event publicity.",
    images: ["/images/design/marketing-misc/noan-flyer.webp"],
    category: "design",
    subCategory: "Marketing & Social",
    stack: ["CorelDraw", "Print Design"],
  },
  {
    title: "Summer Training Program",
    description: "Educational program advertisement.",
    images: ["/images/design/marketing-misc/summer-training.webp"],
    category: "design",
    subCategory: "Marketing & Social",
    stack: ["Canva", "EdTech"],
  },
  {
    title: "TalentHUB Event Flyer",
    description: "Corporate event publicity.",
    images: ["/images/design/marketing-misc/talenthub-partner.webp"],
    category: "design",
    subCategory: "Marketing & Social",
    stack: ["Photoshop", "Corporate"],
  },
  {
    title: "Tour Flyer",
    description: "Travel and tour promotion.",
    images: ["/images/design/marketing-misc/tour-flyer.webp"],
    category: "design",
    subCategory: "Marketing & Social",
    stack: ["Photoshop", "Travel"],
  },
  {
    title: "UI/UX Bootcamp Promotion",
    description: "Course enrollment flyer.",
    images: ["/images/design/marketing-misc/uiux-bootcamp.webp"],
    category: "design",
    subCategory: "Marketing & Social",
    stack: ["Figma", "Marketing"],
  },
  {
    title: "NIWIIT Event Flyer",
    description: "Promotional event graphic.",
    images: ["/images/design/marketing-misc/cf-flyer.webp"],
    category: "design",
    subCategory: "Marketing & Social",
    stack: ["Design"],
  },

  // --- Video Projects ---
  {
    title: "Commercial Edit - 'City Life'",
    description:
      "Fast-paced commercial edit for a lifestyle brand, featuring rhythmic transitions and sound design.",
    images: [
      "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?q=80&w=2000&auto=format&fit=crop",
    ],
    category: "video",
    liveUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
  },
  {
    title: "Short Form - Tech Reviews",
    description:
      "Short-form vertical cuts for TikTok and Reels focused on gadget reviews.",
    images: [
      "https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=2000&auto=format&fit=crop",
    ],
    category: "video",
    liveUrl: "https://vimeo.com/channels/staffpicks/910903328",
  },
];
