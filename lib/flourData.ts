export interface FlourProduct {
  id: string;
  name: string;
  type: string;
  grainType: string;
  shortDescription: string;
  purpose: string[];
  nutrition: {
    protein: number;
    fiber: number;
    carbs: number;
    energyKcal: number;
  };
  partner?: {
    name: string;
    shopUrl: string;
    logoUrl?: string;
  };
}

export const FLOURS: FlourProduct[] = [
  {
    id: "niro-orkisz-00",
    name: "Bio Mąka Orkiszowa Typ 00",
    type: "Typ 00",
    grainType: "Orkisz",
    shortDescription:
      "Delikatna, drobno mielona ekologiczna mąka orkiszowa do długiej fermentacji. Idealna do cienkiej, chrupiącej pizzy rzymskiej i neapolitańskiej.",
    purpose: ["Pizza 24–72h", "Focaccia", "Bułeczki drożdżowe", "Makaron domowy"],
    nutrition: {
      protein: 13.5,
      fiber: 2.8,
      carbs: 71.0,
      energyKcal: 356,
    },
    partner: {
      name: "NIRO BIO",
      shopUrl: "https://sklep.niro-bio.pl/bio-maka-orkiszowa-typ-00-1000-g-nowosc,3,1195,1971",
      logoUrl: "/partners/niro-bio.png",
    },
  },
  {
    id: "niro-orkisz-650",
    name: "Ekologiczna Biała Mąka Orkiszowa Typ 650",
    type: "Typ 650",
    grainType: "Orkisz",
    shortDescription:
      "Wszechstronna mąka chlebowa i bułkowa. Dobrze utrzymuje gazy fermentacyjne przy zachowaniu łagodnego, lekko orzechowego smaku.",
    purpose: ["Bułki śniadaniowe", "Tapas", "Chleby mieszane", "Wypieki codzienne"],
    nutrition: {
      protein: 13.0,
      fiber: 3.4,
      carbs: 70.2,
      energyKcal: 354,
    },
    partner: {
      name: "NIRO BIO",
      shopUrl: "https://sklep.niro-bio.pl/bio-maka-orkiszowa-biala-typ-650-1000-g,3,1195,310",
      logoUrl: "/partners/niro-bio.png",
    },
  },
  {
    id: "niro-orkisz-700",
    name: "Ekologiczna Biała Mąka Orkiszowa Typ 700",
    type: "Typ 700",
    grainType: "Orkisz",
    shortDescription:
      "Gładka mąka orkiszowa o świetnej elastyczności glutenu. Doskonała baza pod ciasta na blachę, pizzę Detroit i puszyste bułeczki.",
    purpose: ["Pizza na blasze", "Bułki codzienne", "Ciasto drożdżowe", "Naleśniki"],
    nutrition: {
      protein: 13.2,
      fiber: 3.6,
      carbs: 69.8,
      energyKcal: 352,
    },
    partner: {
      name: "NIRO BIO",
      shopUrl: "https://sklep.niro-bio.pl/bio-maka-orkiszowa-biala-gladka-typ-700-1000g,3,1195,1599",
      logoUrl: "/partners/niro-bio.png",
    },
  },
  {
    id: "niro-orkisz-2000",
    name: "Bio Mąka Orkiszowa Typ 2000 (Pełny Przemiał)",
    type: "Typ 2000",
    grainType: "Orkisz",
    shortDescription:
      "Mielona na tradycyjnych żarnach wolnoobrotowych z całego ziarna orkiszu. Bogata w błonnik, witaminy z grupy B i minerały z zarodka.",
    purpose: ["Chleby pełnoziarniste", "Pinsa rzymska", "Zakwas", "Spody niskie IG"],
    nutrition: {
      protein: 14.2,
      fiber: 9.8,
      carbs: 62.5,
      energyKcal: 342,
    },
    partner: {
      name: "NIRO BIO",
      shopUrl: "https://sklep.niro-bio.pl/bio-maka-orkiszowa-z-pelnego-swiezego-przemialu,3,1195,1042",
      logoUrl: "/partners/niro-bio.png",
    },
  },
  {
    id: "niro-owsiana-2000",
    name: "Bio Mąka Owsiana Typ 2000 (Pełny Przemiał)",
    type: "Typ 2000",
    grainType: "Owies",
    shortDescription:
      "Aksamitna, lekko słodka mąka z pełnego ziarna owsa. Wnosi wilgotność do miękiszu oraz beta-glukany wspierające metabolizm.",
    purpose: ["Dodatek do chlebów", "Placki i racuchy", "Wypieki śniadaniowe", "Ciastka"],
    nutrition: {
      protein: 12.6,
      fiber: 9.4,
      carbs: 60.4,
      energyKcal: 368,
    },
    partner: {
      name: "NIRO BIO",
      shopUrl: "https://sklep.niro-bio.pl/bio-maka-owsiana-pelny-przemial-400-g,3,1368,1246",
      logoUrl: "/partners/niro-bio.png",
    },
  },
  {
    id: "niro-plaskurka-2000",
    name: "Bio Mąka z Płaskurki (Pełny Przemiał)",
    type: "Typ 2000",
    grainType: "Płaskurka",
    shortDescription:
      "Jedno z najstarszych zbóż świata o głębokim, miodowo-orzechowym aromacie. Ceniona za prostszą strukturę białek i wysoką zawartość minerałów.",
    purpose: ["Chleby rzemieślnicze", "Mieszanki do pizzy", "Makaron", "Bułki rustykalne"],
    nutrition: {
      protein: 14.5,
      fiber: 8.9,
      carbs: 63.0,
      energyKcal: 344,
    },
    partner: {
      name: "NIRO BIO",
      shopUrl: "https://sklep.niro-bio.pl/bio-maka-z-plaskurki-z-pelnego-swiezego-przemialu,3,1316,1297",
      logoUrl: "/partners/niro-bio.png",
    },
  },
  {
    id: "niro-samopsza-2000",
    name: "Bio Mąka z Samopszy (Pełny Przemiał)",
    type: "Typ 2000",
    grainType: "Samopsza",
    shortDescription:
      "Pierwotna pszenica diploidalna (14 chromosomów) o delikatnym glutenie, naturalnej luteinie i złocistym kolorze miękiszu.",
    purpose: ["Pizza lekkostrawna", "Bułki dla wrażliwych jelit", "Chleby na zakwasie"],
    nutrition: {
      protein: 15.1,
      fiber: 8.2,
      carbs: 63.8,
      energyKcal: 348,
    },
    partner: {
      name: "NIRO BIO",
      shopUrl: "https://sklep.niro-bio.pl/bio-maka-z-samopszy-400-g,3,1317,1300",
      logoUrl: "/partners/niro-bio.png",
    },
  },
  {
    id: "niro-pradawna-mieszanka",
    name: "Bio Mąka Pradawna Pszenica (Mieszanka 3 Zbóż)",
    type: "Pełny przemiał",
    grainType: "Mieszanka",
    shortDescription:
      "Zbalansowana kompozycja pradawnych odmian zbóż ze świeżego przemiału żarnowego. Łączy walory smakowe z niskim indeksem glikemicznym.",
    purpose: ["Pizza na blasze", "Chleby codzienne", "Focaccia", "Bułki śniadaniowe"],
    nutrition: {
      protein: 14.0,
      fiber: 8.8,
      carbs: 63.2,
      energyKcal: 345,
    },
    partner: {
      name: "NIRO BIO",
      shopUrl: "https://sklep.niro-bio.pl/bio-maka-pradawna-pszenica-pelnoziarnista-1000-g,3,1317,1730",
      logoUrl: "/partners/niro-bio.png",
    },
  },
  {
    id: "niro-zytnia-2000",
    name: "Bio Mąka Żytnia Typ 2000 (Pełny Przemiał)",
    type: "Typ 2000",
    grainType: "Żyto",
    shortDescription:
      "Fundament tradycyjnego piekarstwa. Wysoka zawartość pentozanów i błonnika spowalnia wchłanianie glukozy i buduje wilgotny miękisz.",
    purpose: ["Chleb żytnio-orkiszowy", "Zakwas żytni", "Dodatek do pizzy i pinsy"],
    nutrition: {
      protein: 9.8,
      fiber: 13.5,
      carbs: 61.0,
      energyKcal: 325,
    },
    partner: {
      name: "NIRO BIO",
      shopUrl: "https://sklep.niro-bio.pl/bio-maka-zytnia-z-pelnego-swiezego-przemialu-100,3,1196,1091",
      logoUrl: "/partners/niro-bio.png",
    },
  },
];