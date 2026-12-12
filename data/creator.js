/* =========================================================
   BEYOND THE EDIT (Creator page)  |  क्रिएटर पेज
   ---------------------------------------------------------
   1) CHANNELS: your YouTube, Facebook, Instagram cards.
   2) LATEST: videos/posts to show (YouTube links or images).
   3) PASSIONS: other things you love doing.
   Copy a { ... } block to add more. Delete a block to remove it.
   थप्न { ... } ब्लक कपी गर्नुहोस्, हटाउन ब्लक मेटाउनुहोस्।
   ========================================================= */

window.CREATOR = {
  intro:
    "By day I work in customer support. On my creator side, I make reels, photos and travel videos for Instagram, YouTube and Facebook. Swipe through my latest content!",

  channels: [
    {
      icon: "youtube",
      name: "YouTube",
      handle: "@JayNepal-p1k",
      text: "Shorts, edits and vlogs. New uploads regularly.",
      url: "https://www.youtube.com/@JayNepal-p1k/shorts",
      button: "Subscribe"
    },
    {
      icon: "facebook",
      name: "Facebook Page",
      handle: "ganeshb.basyal",
      text: "Reels, updates and community posts.",
      url: "https://www.facebook.com/ganeshb.basyal",
      button: "Follow"
    },
    {
      icon: "instagram",
      name: "Instagram",
      handle: "@rishiii2235",
      text: "Short reels, stories and edit previews.",
      url: "https://www.instagram.com/rishiii2235/reels/",
      button: "Follow"
    }
  ],

  // WHAT I DO: content creation job types.
  // "tab" must match a category in the slider below (or leave "" for no link).
  // नयाँ काम (role) थप्न एउटा { ... } ब्लक कपी गर्नुहोस्।
  roles: [
    { emoji: "🎬", title: "Content Creator", text: "Funny, relatable reels and shorts for Instagram, YouTube and Facebook.", tab: "Video Edits" },
    { emoji: "✂️", title: "Video Editor", text: "Cinematic edits, transitions and effects on my own reels.", tab: "Video Edits" },
    { emoji: "📸", title: "Photographer", text: "Temples, villages and everyday moments around Nepal.", tab: "Photography" },
    { emoji: "🏔️", title: "Travel Creator", text: "Himalayan views and travel reels from across Nepal.", tab: "Travel" }
  ],

  // LATEST CONTENT SLIDER (Instagram posts and reels)
  // To add one:
  //   1) Save the post's cover picture in assets/images/instagram/
  //   2) Copy the post/reel link from Instagram
  //   3) Add a line below (category: "Photography", "Video Edits" or "Travel")
  // नयाँ पोस्ट थप्न: कभर फोटो assets/images/instagram/ मा राख्नुहोस्,
  // Instagram लिंक कपी गर्नुहोस्, अनि तल एउटा लाइन थप्नुहोस्।
  // Tab buttons above the slider, in this order (the first one opens by default)
  tabs: ["Video Edits", "Photography", "Travel"],

  latest: [
    { category: "Photography", title: "Patan Temple at sunset", url: "https://www.instagram.com/p/Dguzx03kgmB/", thumb: "assets/images/instagram/Dguzx03kgmB.jpg" },
    { category: "Video Edits", title: "Unknown User: something is coming", url: "https://www.instagram.com/p/DfZbQzTpKs8/", thumb: "assets/images/instagram/DfZbQzTpKs8.jpg" },
    { category: "Photography", title: "Gaun (village) views", url: "https://www.instagram.com/p/De0x_njiVNL/", thumb: "assets/images/instagram/De0x_njiVNL.jpg" },
    { category: "Travel", title: "Himalayan", url: "https://www.instagram.com/reel/Dgei1w-J9Be/", thumb: "assets/images/instagram/Dgei1w-J9Be.jpg" },
    { category: "Travel", title: "Green hills and blue sky", url: "https://www.instagram.com/reel/DfPm2ilJ6dG/", thumb: "assets/images/instagram/DfPm2ilJ6dG.jpg" },
    { category: "Video Edits", title: "Salary day vs other days", url: "https://www.instagram.com/reel/DgkgU4TANnp/", thumb: "assets/images/instagram/DgkgU4TANnp.jpg" },
    { category: "Video Edits", title: "Night highlights", url: "https://www.instagram.com/reel/Dggz97uSJms/", thumb: "assets/images/instagram/Dggz97uSJms.jpg" },
    { category: "Video Edits", title: "When the salary is delayed", url: "https://www.instagram.com/reel/DggzZ-0pEgv/", thumb: "assets/images/instagram/DggzZ-0pEgv.jpg" },
    { category: "Video Edits", title: "Magera paune vaye", url: "https://www.instagram.com/reel/Df823cIprif/", thumb: "assets/images/instagram/Df823cIprif.jpg" },
    { category: "Video Edits", title: "Just wasting time", url: "https://www.instagram.com/reel/Df7Olj0pn84/", thumb: "assets/images/instagram/Df7Olj0pn84.jpg" },
    { category: "Video Edits", title: "Wanted Hacker: cinematic edit", url: "https://www.instagram.com/reel/DfeeYB2IJd6/", thumb: "assets/images/instagram/DfeeYB2IJd6.jpg" },
    { category: "Video Edits", title: "Unknown user detected", url: "https://www.instagram.com/reel/DfZpVYWJUsV/", thumb: "assets/images/instagram/DfZpVYWJUsV.jpg" }
  ],

  passions: [
    { emoji: "📸", title: "Photography", text: "Street and travel shots on weekends." },
    { emoji: "🏔️", title: "Travel", text: "Exploring hills, lakes and hidden spots of Nepal." },
    { emoji: "🎬", title: "Video Editing", text: "Cutting reels, adding effects and making every clip look cinematic." },
    { emoji: "✍️", title: "Content Writing", text: "Writing captions, scripts and stories for my posts and reels." }
  ]
};
