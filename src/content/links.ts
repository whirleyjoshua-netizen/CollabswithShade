// Everything on the link-in-bio home page (/). Edit this file to change it.

export type LinkIcon = "briefcase" | "file" | "book" | "bag" | "tag" | "play" | "amazon" | "heart" | "mail" | "star";

export type HubLink = {
  label: string;
  note?: string; // small line under the label
  href: string;
  icon: LinkIcon;
  highlight?: boolean; // lavender button instead of white, for the one that matters most right now
};

export type DiscountCode = {
  brand: string;
  code: string;
  deal: string; // e.g. "15% off your first order"
  url: string; // the brand's shop
};

export const links = {
  avatar: "/images/shade-avatar-green.jpg",
  intro: "Mom of three (and one on the way!) sharing motherhood, eczema life, and the things we actually love.",

  // The big card at the top.
  portfolio: {
    title: "My Portfolio",
    caption: "UGC work, brand collabs & stats",
    href: "/portfolio",
    photo: "/images/shade-family-cutout.png",
  },

  amazon: { label: "My Amazon storefront", note: "Our favorites, all in one place", href: "https://www.amazon.com/shop/shademomodu?tag=folashademomo-20", icon: "amazon" } satisfies HubLink,

  // Shown in the "Discount codes" dropdown. Add one line per code, e.g.
  // { brand: "Chilli Swim", code: "SHADE15", deal: "15% off your order", url: "https://..." },
  // Kept in alphabetical order by brand.
  codes: [
    { brand: "BioRay", code: "SHADE10", deal: "Save on your order", url: "https://bioray-inc.myshopify.com?aff=1428" },
    { brand: "Chilli Swim", code: "SHADE10", deal: "10% off your order", url: "https://chilliswim.com/?sca_ref=12804378.mgu495bjjXMASiR" },
    { brand: "Dino Bars", code: "SHADE20", deal: "20% off your order", url: "https://dinobars.com/products/variety-pack-try-them-all?ref=shade&utm_source=shademomodu&utm_medium=INSTAGRAM&utm_campaign=evergreen_base+program" },
    { brand: "Dr. Greenlife Organics", code: "SHADEMOMODU", deal: "10% off your order", url: "https://drgreenlifeorganics.com/?ref=ziriivlr" },
    { brand: "Little Buddha", code: "SHADE30", deal: "30% off your order", url: "https://shoplittlebuddha.com/collections/bamboo-rompers" },
    { brand: "NeilMed", code: "SHADEM5", deal: "5% off your entire order, one use per customer", url: "https://shop.neilmed.com/SHADEM5" },
    { brand: "Ready. Set. Food!", code: "SHADE15", deal: "15% off your order", url: "https://readysetfood.com/SHADE15" },
    { brand: "RYZE", code: "SHADEMOMODU15", deal: "15% off your order", url: "https://get.aspr.app/SH2BN5" },
  ] as DiscountCode[],
};
