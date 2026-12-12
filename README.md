# Ganesh Basel · Portfolio Website

A multi-page website for Ganesh Basel (Rishi), content creator from Nepal.
Plain HTML, CSS and JavaScript, with no build step, so it runs on **GitHub Pages** for free.

**Pages:** Home · About · Portfolio · Creator Side (creator page) · Contact

---

## 📁 Folder map | फोल्डर नक्सा

```
index.html              Home page
about.html              About page
portfolio.html          Portfolio page
creator-side.html    Creator page (YouTube, Facebook, Instagram, passions)
contact.html            Contact page

data/                   ← EDIT THESE to change content  (सामग्री यहाँ बदल्ने)
  site.js               name, bio, skills, email, social links
  creator.js            Creator Side: channels, what I do, latest content, passions
  resume.js             Portfolio page: work experience, education, skills, resume PDF

assets/
  images/               ← put PICTURES here  (फोटो यहाँ राख्ने)
    profile/            your photos (hero, about, favicon)
    instagram/          cover pictures for the Instagram slider
    creator/            pictures for the creator page
  videos/               ← put VIDEOS here (.mp4)  (भिडियो यहाँ राख्ने)

css/style.css           colours and design
js/main.js              the engine (you normally don't touch it)
```

You almost never need to open the `.html` files. Change the small files in `data/` and add media to `assets/`.

---

## ➕ Add work experience (Portfolio page)

1. Open `data/resume.js`.
2. Copy one `{ ... },` block inside `experience` and paste it at the top.
3. Change `role`, `company`, `period` and the `points`.

## ➕ नयाँ काम थप्ने (Portfolio पेज)

1. `data/resume.js` खोल्नुहोस्।
2. `experience` भित्रको एउटा `{ ... },` ब्लक कपी गरेर सुरुमा पेस्ट गर्नुहोस्।
3. `role`, `company`, `period` र `points` बदल्नुहोस्।

## ➕ Add Instagram content (Creator Side page)

1. Save the post's cover picture in `assets/images/instagram/` (e.g. `my-reel.jpg`).
2. Open `data/creator.js` and add a line in `latest`:

```js
{ category: "Travel", title: "Pokhara trip", url: "https://www.instagram.com/reel/XXXX/", thumb: "assets/images/instagram/my-reel.jpg" },
```

`category` must be `"Photography"`, `"Video Edits"` or `"Travel"` (or a new word, which makes a new tab).
**नेपाली:** कभर फोटो `assets/images/instagram/` मा राख्नुहोस्, अनि `data/creator.js` को `latest` मा माथिको जस्तै एउटा लाइन थप्नुहोस्। quotes `" "` र comma `,` नछुटाउनुहोस्।

## ✏️ Other common edits | अरू सजिला परिवर्तन

| I want to change… | Open this file |
|---|---|
| Name, hero text, bio, About info boxes, skill bars (`skillBars`, 0–100), tools | `data/site.js` |
| Email, phone, social media links | `data/site.js` → `phone`, `email`, `socials` |
| WhatsApp number that gets contact form messages | `data/site.js` → `whatsapp` (country code, numbers only, e.g. `9779704599038`) |
| YouTube / Facebook / Instagram cards | `data/creator.js` → `channels` |
| Latest content slider (Instagram posts/reels) | `data/creator.js` → `latest`: save the cover picture in `assets/images/instagram/`, paste the Instagram link, and pick "Photography", "Video Edits" or "Travel" |
| Extra passions (gaming, travel…) | `data/creator.js` → `passions` |
| Home page banner picture and short About text | `data/site.js` → `heroImage`, `aboutShort` |
| My photos | put them in `assets/images/profile/` and update `heroImage` / `aboutImage` in `data/site.js` |
| Work experience, education, resume PDF | `data/resume.js` (PDF goes in `assets/docs/`) |
| Colours | top of `css/style.css` (`--red`, `--bg` …) |

- **Contact form:** visitors fill it in, press *Send on WhatsApp*, and WhatsApp opens with the message ready to send to Ganesh. No sign-up or server needed.
- **सम्पर्क फारम:** भर्ने मान्छेको म्यासेज सिधै WhatsApp मा तयार भएर खुल्छ, Send थिचेपछि Ganesh को नम्बरमा आउँछ।
- To hide a social icon, make its `url` empty: `url: ""`.
- सोसल मिडिया आइकन लुकाउन `url: ""` खाली राख्नुहोस्।
- Placeholder pictures end in `.svg`. Replace them with your own `.jpg` / `.png` / `.webp` and update the path.

**Tips:** keep pictures under ~500 KB and videos small (GitHub's limit is 100 MB per file). For long videos, upload to YouTube and use `type: "youtube"`.
फोटो सानो (५०० KB भन्दा कम) राख्नुहोस्। ठूलो भिडियो YouTube मा राखेर लिंक मात्र हाल्नुहोस्।

---

## 🚀 Live site

**https://ganeshbasel27.github.io/**

This repo is named `ganeshbasel27.github.io`, so GitHub Pages serves it at that address.
To turn Pages on (only needed once): **Settings → Pages → Deploy from a branch → `main` / `(root)` → Save**.

**Update the site:** edit a file on GitHub (pencil icon ✏️ → change → *Commit changes*), or *Add file → Upload files* for new photos/videos. The live site updates in 1–2 minutes.
**वेबसाइट अपडेट गर्न:** GitHub मै फाइल खोलेर ✏️ थिचेर बदल्नुहोस् र *Commit changes* गर्नुहोस्, वा नयाँ फोटो/भिडियो *Add file → Upload files* बाट हाल्नुहोस्। १–२ मिनेटमा वेबसाइटमा देखिन्छ।

## 💻 Preview on your computer

Just double-click `index.html`. Everything works offline except the Google font and YouTube videos.
कम्प्युटरमा हेर्न `index.html` मा double-click गर्नुहोस्।

## ➕ Adding a new page (advanced)

1. Copy `about.html` to `new-page.html` and change the content inside `<main>`.
2. In `js/main.js`, add `{ href: "new-page.html", label: "New Page" }` to the `PAGES` list at the top. The menu and footer update on every page.
