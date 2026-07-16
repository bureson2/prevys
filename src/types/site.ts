export type NavigationItem = {
  label: string;
  href: `#${string}`;
};

export type HomeSection = {
  id: "realizace" | "sluzby" | "o-nas" | "kontakt";
  eyebrow: string;
  title: string;
  description: string;
};
