/* =========================================================
   SITE SETTINGS  |  साइटको मुख्य जानकारी
   ---------------------------------------------------------
   Change name, tagline, bio, email and social links here.
   यहाँ नाम, ट्यागलाइन, परिचय, इमेल र सोसल मिडिया लिंक बदल्नुहोस्।
   Only change the text inside the quotes "like this".
   ========================================================= */

window.SITE = {
  name: "Ganesh Basel",
  shortName: "GB",
  role: "Customer Support Professional · Content Creator",

  // HOME PAGE
  // Big background picture at the top of the Home page
  heroImage: "assets/images/profile/hero-bg.svg",
  heroText:
    "By day I help customers as an onsite and customer support professional. Beyond work, I create reels, photos and travel stories for Instagram, YouTube and Facebook.",
  // Short About text shown on the Home page
  aboutShort:
    "I'm a customer support professional with 16 months at DishHome Fibernet, a BBS student at Tribhuvan University, and a content creator who makes reels, photos and travel videos in my own style.",

  // About page
  aboutImage: "assets/images/profile/ganesh.jpg",
  about: [
    "Namaste! I'm Ganesh Bahadur Basel, also known as Rishi, a content creator from Jawalakhel, Lalitpur.",
    "I make reels, funny and relatable shorts, photography and travel videos, and I edit all of it myself. You can find my content on Instagram, YouTube and Facebook.",
    "Alongside creating, I'm in my third year of a Bachelor of Business Studies (BBS) at Tribhuvan University, and I worked 16 months in onsite and customer support at DishHome Fibernet."
  ],

  // Small numbers shown on the About page (change or delete lines)
  stats: [
    { number: "16", label: "Months in customer support" },
    { number: "BBS", label: "Tribhuvan University" },
    { number: "12+", label: "Reels & posts" }
  ],

  // Info boxes on the About page (label + value). Delete a line to hide it.
  info: [
    { label: "Specialty", value: "Content Creation & Reels" },
    { label: "Location",  value: "Jawalakhel, Lalitpur" },
    { label: "Email",     value: "ganeshbahadurbasel@gmail.com" },
    { label: "Phone",     value: "+977 9704599038" },
    { label: "Instagram", value: "@rishiii2235" },
    { label: "Collabs",   value: "Available", badge: true }
  ],

  // Skill bars on the About page. level = 0 to 100 (set your own numbers)
  // स्किल बार: level मा ० देखि १०० सम्म आफ्नो नम्बर राख्नुहोस्।
  skillBars: [
    { name: "Content Creation", level: 90 },
    { name: "Reels & Short Video", level: 88 },
    { name: "Video Editing", level: 85 },
    { name: "Photography", level: 80 },
    { name: "Customer Service", level: 90 },
    { name: "MS Office", level: 80 }
  ],

  // Tools / skills chips shown on the About page
  skills: [
    "CapCut", "Instagram", "YouTube", "Facebook", "Canva",
    "MS Word", "MS Excel", "MS PowerPoint"
  ],

  // Contact details (leave "" to hide a line)
  phone: "+977 9704599038",
  email: "ganeshbahadurbasel@gmail.com",
  location: "Jawalakhel, Lalitpur, Nepal",

  // Contact form messages are sent to this WhatsApp number.
  // Write it with country code, numbers only (977 = Nepal).
  // सम्पर्क फारमको म्यासेज यो WhatsApp नम्बरमा आउँछ।
  whatsapp: "9779704599038",

  // Social links: put your real link between the quotes.
  // Leave a link empty ("") to hide that icon.
  // Icons available: youtube, facebook, instagram, linkedin, tiktok, x, whatsapp, email
  socials: [
    { icon: "youtube",   label: "YouTube",   url: "https://www.youtube.com/@JayNepal-p1k/shorts" },
    { icon: "facebook",  label: "Facebook",  url: "https://www.facebook.com/ganeshb.basyal" },
    { icon: "instagram", label: "Instagram", url: "https://www.instagram.com/rishiii2235/reels/" },
    { icon: "linkedin",  label: "LinkedIn",  url: "https://www.linkedin.com/in/ganesh-bahadur-basel-171797409/" },
    { icon: "whatsapp",  label: "WhatsApp",  url: "https://wa.me/9779704599038" },
    { icon: "tiktok",    label: "TikTok",    url: "" },
    { icon: "email",     label: "Email",     url: "mailto:ganeshbahadurbasel@gmail.com" }
  ]
};
