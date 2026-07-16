export type NavigationItem = {
  label: string;
  href: `#${string}`;
};

export type ProjectImage = {
  src: `/images/${string}`;
  alt: string;
};

export type Service = {
  id: string;
  title: string;
  description: string;
  icon: "flat" | "raised" | "patch" | "flag" | "merch" | "keychain";
};

export type Project = {
  id: string;
  title: string;
  category: string;
  images: [ProjectImage, ...ProjectImage[]];
};

export type ContactDetails = {
  email: string;
  phone: string;
  phoneHref: string;
  addressLines: [string, string];
  openingHours: string;
  instagramLabel: string;
  instagramHref: string;
};
