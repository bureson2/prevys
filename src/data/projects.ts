import type { Project } from "@/types/site";

// Pracovní názvy a lokální obrázky budou později nahrazeny obsahem z CMS.
export const projects: Project[] = [
  {
    id: "copywriterka-brna",
    title: "Copywriterka z Brna",
    category: "Zakázková výšivka",
    images: [
      {
        src: "/images/alfa1.webp",
        alt: "Detail černé tašky s plastickou výšivkou Copywriterka z Brna",
      },
      {
        src: "/images/beta1.webp",
        alt: "Celkový pohled na černou tašku s výšivkou Copywriterka z Brna",
      },
    ],
  },
  {
    id: "baracnicky-prapor",
    title: "Baráčnický prapor",
    category: "Tradiční motiv",
    images: [
      {
        src: "/images/alfa2.webp",
        alt: "Vyšívaný baráčnický prapor s domem a květinovými ornamenty",
      },
      {
        src: "/images/beta2.webp",
        alt: "Detail barevné květinové výšivky na baráčnickém praporu",
      },
    ],
  },
  {
    id: "tudor-cycling",
    title: "Tudor Cycling",
    category: "Výšivka na bundu",
    images: [
      {
        src: "/images/alfa3.webp",
        alt: "Černá bunda Tudor Pro Cycling Team s vyšitými nášivkami",
      },
      {
        src: "/images/beta3.webp",
        alt: "Zadní strana černé bundy s velkou červeno-bílou výšivkou",
      },
    ],
  },
  {
    id: "folklorni-kosile",
    title: "Folklorní košile",
    category: "Krojová výšivka",
    images: [
      {
        src: "/images/alfa4.webp",
        alt: "Detail rukávu bílé košile s červeno-modrou folklorní výšivkou",
      },
      {
        src: "/images/beta4.webp",
        alt: "Sada bílých košil s červeno-modrými folklorními motivy",
      },
    ],
  },
  {
    id: "paprika-restaurant",
    title: "Paprika restaurant",
    category: "Firemní textil",
    images: [
      {
        src: "/images/alfa5.webp",
        alt: "Černá taška Paprika restaurant s bílým logem a modrými motýly",
      },
      {
        src: "/images/beta5.webp",
        alt: "Detail plastických modrých motýlů vyšitých na černé tašce",
      },
    ],
  },
  {
    id: "pzn-rybarsky-merch",
    title: "PZN rybářský merch",
    category: "Značkový merch",
    images: [
      {
        src: "/images/alfa6.webp",
        alt: "Černá mikina s oranžovo-šedou výšivkou rybářského motivu PZN",
      },
      {
        src: "/images/beta6.webp",
        alt: "Sada černého oblečení a čepice s oranžovou výšivkou PZN",
      },
    ],
  },
];
