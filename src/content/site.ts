// All of the site's words, numbers, and media live here.
// Edit this file to update the site; no other code changes needed.

export const site = {
  name: "Shade",
  fullName: "Shadé Momodu",
  tagline: "Motherhood · Lifestyle · UGC",
  email: "collabswithshade@gmail.com",
  location: "Las Vegas, NV",
  // Shown as the round buttons under the location and the oval buttons under "Let's Connect".
  // The handle shows under the name on the oval buttons only.
  socials: [
    { label: "Instagram", handle: "@shademomodu", icon: "instagram", href: "https://www.instagram.com/shademomodu/" },
    { label: "Facebook", handle: "Folashade Momodu", icon: "facebook", href: "https://www.facebook.com/folashade.momodu" },
    { label: "TikTok", handle: "@shademomodu", icon: "tiktok", href: "https://www.tiktok.com/@shademomodu" },
  ],

  hero: {
    photo: "/images/shade-family-cutout.png",
    headline: "Real moments from a real family, made for your brand.",
    bio: "I’m Shadé! Mom of three (and one on the way!), content creator, and the friend who always has something to recommend. I love creating fun, relatable content around motherhood, lifestyle, and the products, experiences, and moments worth sharing.",
  },

  // Each brand shows as a circle that links to the brand. Links go to the brand's
  // Instagram for now; swap in their website when you have it.
  // Put logos in public/images/brands/ and set logo to e.g. "/images/brands/acme.png".
  // Without a logo, the circle shows the brand's initials. Wide logos: add fit: "contain".
  brands: [
    { name: "Ocean Olive", url: "https://www.instagram.com/ocean_olive_/", logo: "/images/brands/ocean-olive.jpg" },
    { name: "Chilli Swim", url: "https://www.instagram.com/chilliswimwear/", logo: "/images/brands/chilli-swim.jpg" },
    { name: "TYMO Beauty", url: "https://www.instagram.com/tymo_fashiontech/", logo: "/images/brands/tymo.jpg" },
    { name: "Forever Little", url: "https://www.instagram.com/foreverlittledotcom/", logo: "/images/brands/forever-little.jpg" },
    { name: "Ready, Set, Food!", url: "https://www.instagram.com/readysetfood/", logo: "/images/brands/ready-set-food.jpg" },
  ],

  // The premier video, shown large with its stats (public counts from Instagram, Nov 17 2026).
  featuredVideo: {
    title: "Tell me you're an allergy mom…",
    brand: "Food allergy life",
    description:
      "A Costco food court lunch, allergy-mom style: pizza for one, packed safe snacks for the other. If you know, you know.",
    // Shown under "Where Experience Meets Impact".
    story:
      "Eczema and food allergy awareness are especially close to my heart and have become a specialty in my content creation. This simple, relatable moment of motherhood became my highest-performing reel, with over a million views from parents who could relate.",
    note: "No paid promotion. Just content that connected.",
    src: "/videos/tell-me-allergy-mom.mp4",
    poster: "/videos/tell-me-allergy-mom.jpg",
    url: "https://www.instagram.com/reel/DfqTpashb68/",
    stats: [
      // Views, likes auto-updated Dec 15 2026 (scripts/update-reel-stats.py, every 2 days).
      // The rest are from Shadé's Reel Insights, Nov 18 2026; update by hand from a new screenshot.
      { value: "1M", label: "Views" },
      { value: "534K", label: "Viewers" },
      { value: "84.8K", label: "Likes" },
      { value: "1K", label: "Reposts" },
      { value: "918", label: "Shares" },
      { value: "758", label: "Saves" },
    ],
  },

  // "Brands I've had the pleasure of working with": the brand videos, in a row.
  // Entries with an empty src show a placeholder card linking to the post.
  // Cards always show "Watch on Instagram"; views are kept here for reference only.
  brandVideos: [
    { title: "Can I really straighten my hair with water?!", category: "TYMO Beauty", views: "1.5K", url: "https://www.instagram.com/reel/DgQZ3Y7hzU0/", src: "/videos/tymo-straighten-with-water.mp4", poster: "/videos/tymo-straighten-with-water.jpg" },
    { title: "Natural hair girlies, come here!", category: "TYMO Beauty", views: "", url: "https://www.instagram.com/reel/DhBM0TyhiOS/", src: "/videos/tymo-flaight-holo.mp4", poster: "/videos/tymo-flaight-holo.jpg" },
    { title: "Little wins with sensitive skin", category: "Ocean Olive", views: "25.9K", url: "https://www.instagram.com/reel/DWotw6DgEYc/", src: "/videos/ocean-olive-little-wins.mp4", poster: "/videos/ocean-olive-little-wins.jpg" },
    { title: "The perfect eczema-friendly swimsuit doesn’t exist… or does it?", category: "Chilli Swim", views: "4.5K", url: "https://www.instagram.com/reel/Da04fFBhvM_/", src: "/videos/chilli-swim-eczema-swimsuit.mp4", poster: "/videos/chilli-swim-eczema-swimsuit.jpg" },
    { title: "Finally added Dad to the vitamin rotation", category: "First Day", views: "", url: "https://www.instagram.com/reel/DfQHvdiSoDh/", src: "/videos/first-day-dad-vitamins.mp4", poster: "/videos/first-day-dad-vitamins.jpg" },
    { title: "What I’m doing differently with baby #4", category: "Ready, Set, Food!", views: "", url: "https://www.instagram.com/reel/Dg0Qh8bBjZS/", src: "/videos/ready-set-food-early-allergens.mp4", poster: "/videos/ready-set-food-early-allergens.jpg" },
  ],

  // "No brief, just creativity": her own videos, no brand behind them.
  creativeVideos: [
    { title: "Costco snack haul: eczema & allergy mom edition", category: "Food allergy life", views: "", url: "https://www.instagram.com/reel/DfthFttJxie/", src: "/videos/costco-allergy-snacks.mp4", poster: "/videos/costco-allergy-snacks.jpg" },
    { title: "The most used item in our house", category: "Eczema journey", views: "", url: "https://www.instagram.com/reel/DfihzbCpJTr/", src: "/videos/briotech-most-used.mp4", poster: "/videos/briotech-most-used.jpg" },
    { title: "Eczema mama in the summertime", category: "Eczema journey", views: "30.4K", url: "https://www.instagram.com/reel/DWCC4NPicqe/", src: "/videos/eczema-summer.mp4", poster: "/videos/eczema-summer.jpg" },
    { title: "Allergy-friendly staples on a budget", category: "Food allergy life", views: "", url: "https://www.instagram.com/reel/DfoEsSNpEG0/", src: "/videos/sams-club-allergy-staples.mp4", poster: "/videos/sams-club-allergy-staples.jpg" },
    { title: "I'm picky about Evie's jammies", category: "Little Buddha", views: "", url: "https://www.instagram.com/reel/Df_DOLUhbK5/", src: "/videos/little-buddha-jammies.mp4", poster: "/videos/little-buddha-jammies.jpg" },
  ],

  // Photos on the purple-and-gold film strip on the contact page.
  // Put photos in public/images/film/ and list them here with their pixel size
  // (width w, height h), so each frame matches the photo's shape.
  filmPhotos: [
    { src: "/images/film/film-01.jpg", w: 960, h: 1280 },
    { src: "/images/shade-hero.jpg", w: 1152, h: 2048 },
    { src: "/images/film/film-02.jpg", w: 768, h: 628 },
    { src: "/images/film/film-03.jpg", w: 787, h: 1400 },
    { src: "/images/film/film-04.jpg", w: 787, h: 1400 },
    { src: "/images/film/film-05.jpg", w: 720, h: 1280 },
    { src: "/images/film/film-06.jpg", w: 787, h: 1400 },
    { src: "/images/film/film-07.jpg", w: 909, h: 1083 },
    { src: "/images/film/film-08.jpg", w: 694, h: 959 },
  ],

  // "My Creative Process", shown in order, left to right.
  process: [
    { title: "Get to Know It", text: "Before I create, I want to understand the brand, the product, and who it’s made for." },
    { title: "Find the Why", text: "What problem does it solve? Why would someone actually want or need it? That’s where the story starts." },
    { title: "Make It Personal", text: "I bring my personality into every video. I want viewers to feel like they’re getting an opinion from a friend, not watching another sales pitch." },
    { title: "Make It Worth Watching", text: "A strong hook, thoughtful visuals, and a relatable story that makes people want to stick around." },
  ],

  packages: [
    {
      name: "Single video",
      price: "From $150",
      features: ["1 video, 15–60 seconds", "Script & hook ideas", "1 round of revisions"],
    },
    {
      name: "Content bundle",
      price: "From $400",
      features: [
        "3 videos",
        "3 hook variations each",
        "Raw footage included",
        "2 rounds of revisions",
      ],
      featured: true,
    },
    {
      name: "Photo add-on",
      price: "From $75",
      features: ["5 lifestyle photos", "Product in real home settings", "Edited & ready to post"],
    },
  ],
};
