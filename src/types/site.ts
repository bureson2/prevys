export type NavigationItem = {
  label: string;
  href: `#${string}`;
};

export type HomeSection = {
  id: "realizace" | "sluzby";
  eyebrow: string;
  title: string;
  description: string;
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
