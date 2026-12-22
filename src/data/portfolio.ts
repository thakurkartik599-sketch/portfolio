import type {
  ChefProfile,
  DishItem,
  EducationItem,
  ExperienceItem,
  SkillGroup,
  TrainingItem,
} from '../types/portfolio'

export const chefProfile: ChefProfile = {
  name: 'Kartik Thakur',
  shortName: 'K. Thakur',
  role: 'Commis I — Japanese & Continental Cuisine',
  tagline: 'Cold bar, robata fire, and classical line discipline',
  headline: 'Precision at the cold bar, fire at the robata',
  subhead:
    'Over 3.5 years inside 5-star hotel and fine-dining kitchens, most recently at ADRIFT Kaya by Chef David Myers, JW Marriott New Delhi Aerocity.',
  location: 'Himachal Pradesh, India',
  availability:
    'Open to fine-dining and luxury hotel brigade roles in Australia and internationally',
  email: 'thakurkartik599@gmail.com',
  phones: ['+91 78070 88949', '+91 88949 88804'],
  cvPath: '/Kartik_Thakur_CV.pdf',
  yearsExperience: '3.5+ years',
  summary:
    'Dedicated culinary professional with over 3.5 years of 5-star hotel and fine-dining kitchen experience, specialising in Japanese and Continental cuisine across hot and cold line execution, sushi, sashimi, Izakaya, à la carte, and banquet service. Skilled in whole-fish fabrication, precision nigiri and maki preparation, robata grilling, tempura, scratch dashi and tare reductions, as well as Continental scratch stocks, mother sauces, pasta cookery, and pan-seared proteins under strict HACCP and food safety standards.',
  languages: [
    { language: 'English', level: 'Professional working proficiency' },
    { language: 'Hindi', level: 'Native' },
  ],
  heroImage: '/blender/hero_empty.webp',
}

export const dishes: DishItem[] = [
  {
    id: 'miso-black-cod',
    courseNumber: '01',
    title: 'Miso-Glazed Black Cod',
    japaneseLabel: '銀鱈西京焼',
    category: 'robata',
    station: 'Robata & hot line',
    kitchen: 'ADRIFT Kaya, JW Marriott',
    image: '/dishes/miso-black-cod.webp',
    width: 1200,
    height: 1056,
    aspect: 'square',
    featured: true,
    description:
      'Marinated fillet of black cod roasted until the sweet miso lacquer blisters and the skin crisps cleanly, plated over fresh bamboo leaf with pickled hajikame ginger shoot.',
    technique:
      'Saikyo-style miso curing followed by controlled high-heat glazing to protect delicate flaking flesh while caramelising the surface.',
    keyElements: ['Black cod', 'Caramelised miso', 'Hajikame ginger', 'Scallion', 'Sesame', 'Bamboo leaf'],
  },
  {
    id: 'robata-yakitori-trio',
    courseNumber: '02',
    title: 'Robata Yakitori Trio',
    japaneseLabel: '焼鳥三種',
    category: 'robata',
    station: 'Robata & charcoal grill',
    kitchen: 'ADRIFT Kaya, JW Marriott',
    image: '/dishes/robata-yakitori-trio.webp',
    width: 1538,
    height: 1600,
    aspect: 'square',
    featured: true,
    description:
      'Charcoal-kissed skewers of chicken momo, king oyster mushroom, and prawn glazed to order with scratch tare and finished with toasted white and black sesame.',
    technique:
      'Even skewer threading and staged basting over live charcoal heat so smoke builds aroma without scorching the tare reduction.',
    keyElements: ['Chicken momo', 'King oyster mushroom', 'Charcoal prawn', 'Scratch tare', 'Black & white sesame'],
  },
  {
    id: 'asparagus-tempura',
    courseNumber: '03',
    title: 'Crispy Asparagus Tempura',
    japaneseLabel: 'アスパラ天ぷら',
    category: 'izakaya',
    station: 'Tempura & fry',
    image: '/dishes/asparagus-tempura.webp',
    width: 1304,
    height: 1600,
    aspect: 'portrait',
    featured: true,
    description:
      'Stacked green asparagus spears encased in a shattering, pale-gold tempura lace and dusted lightly with shichimi togarashi on folded washi.',
    technique:
      'Ice-cold low-gluten batter mixed just before frying to maintain crispness and delicate airy structure right to the pass.',
    keyElements: ['Green asparagus', 'Ice-cold tempura batter', 'Shichimi togarashi', 'Washi liner'],
  },
  {
    id: 'nasu-dengaku',
    courseNumber: '04',
    title: 'Charred Nasu Dengaku',
    japaneseLabel: '茄子田楽',
    category: 'izakaya',
    station: 'Hot izakaya',
    kitchen: 'ADRIFT Kaya, JW Marriott',
    image: '/dishes/nasu-dengaku.webp',
    width: 1152,
    height: 1104,
    aspect: 'square',
    featured: true,
    description:
      'Scored eggplant blistered over flame and lacquered with savoury miso, set over whipped smoked purée with crisp garlic chips, fine scallion curls, and edible petals.',
    technique:
      'Cross-hatching allows deep miso penetration while keeping the skin crisp and the interior silky inside matte stoneware.',
    keyElements: ['Charred eggplant', 'Miso glaze', 'Smoked purée', 'Garlic chips', 'Scallion curls', 'Edible petals'],
  },
  {
    id: 'truffle-prawn-donabe',
    courseNumber: '05',
    title: 'Truffle Prawn Donabe',
    japaneseLabel: '海老トリュフ釜飯',
    category: 'donabe-mains',
    station: 'Hot line & donabe',
    kitchen: 'ADRIFT Kaya, JW Marriott',
    image: '/dishes/truffle-prawn-donabe.webp',
    width: 1176,
    height: 1168,
    aspect: 'square',
    featured: true,
    description:
      'Heated stone pot of dashi-steamed rice folded with sweet poached prawns, crowned with a soft onsen egg, shaved black truffle, scallions, and fresh mitsuba.',
    technique:
      'Precision water-to-rice ratio and gentle residual heat finish the prawns and hold the yolk fluid for tableside stirring.',
    keyElements: ['Poached prawns', 'Dashi-seasoned rice', 'Onsen egg', 'Shaved black truffle', 'Mitsuba'],
  },
  {
    id: 'duck-teriyaki-soba',
    courseNumber: '06',
    title: 'Duck Breast & Teriyaki Soba',
    japaneseLabel: '鴨蕎麦',
    category: 'donabe-mains',
    station: 'Hot line',
    kitchen: 'ADRIFT Kaya, JW Marriott',
    image: '/dishes/duck-teriyaki-soba.webp',
    width: 1408,
    height: 686,
    aspect: 'wide',
    featured: true,
    description:
      'Rosy pan-seared duck breast sliced cleanly against the grain beside glazed buckwheat soba, tart pickled cherries, crisp tempura shiso leaf, and karashi mustard.',
    technique:
      'Cold-pan skin rendering for clean golden fat release, rested carefully to keep every slice blush-pink through the center.',
    keyElements: ['Pan-seared duck breast', 'Buckwheat soba', 'Pickled cherries', 'Shiso tempura', 'Karashi & shichimi'],
  },
  {
    id: 'unagi-kabayaki-donburi',
    courseNumber: '07',
    title: 'Unagi Kabayaki Donburi',
    japaneseLabel: '鰻丼',
    category: 'donabe-mains',
    station: 'Hot line & grill',
    image: '/dishes/unagi-kabayaki-donburi.webp',
    width: 960,
    height: 1241,
    aspect: 'portrait',
    description:
      'Double-glazed freshwater eel roasted over seasoned rice with toasted white sesame, fine kinshi tamago threads, steamed broccoli, and pickled takuan.',
    technique:
      'Repeated tare brushing and brief torch-charring builds a glossy amber lacquer balanced by bright radish pickle.',
    keyElements: ['Glazed freshwater eel', 'Seasoned rice', 'Kinshi tamago', 'Takuan', 'Toasted sesame'],
  },
  {
    id: 'spicy-karaage',
    courseNumber: '08',
    title: 'Spicy Glazed Karaage',
    japaneseLabel: '辛唐揚げ',
    category: 'izakaya',
    station: 'Izakaya fry',
    image: '/dishes/spicy-karaage.webp',
    width: 1104,
    height: 1040,
    aspect: 'square',
    description:
      'Crisp marinated chicken thigh tossed in bright chili-yuzu glaze over cooling yuzu kosho emulsion, scattered with furikake, scallions, and an autumn momiji leaf.',
    technique:
      'Double-fry method preserves crunch underneath a glossy glaze without soaking the crust.',
    keyElements: ['Chicken karaage', 'Chili-yuzu glaze', 'Furikake', 'Yuzu kosho mayo', 'Momiji maple leaf'],
  },
  {
    id: 'roasted-cauliflower',
    courseNumber: '09',
    title: 'Charred Cauliflower & Yuzu',
    japaneseLabel: 'カリフラワー',
    category: 'izakaya',
    station: 'Hot izakaya',
    image: '/dishes/roasted-cauliflower.webp',
    width: 1188,
    height: 1248,
    aspect: 'square',
    description:
      'Golden-roasted cauliflower florets dressed with aromatic herb gremolata, fried curry leaves, crisp garlic chips, edible flowers, and light yuzu emulsion on hammered stoneware.',
    technique:
      'High-heat dry roasting concentrates nuttiness before finishing with acidic emulsion and fragrant fried herbs.',
    keyElements: ['Roasted cauliflower', 'Herb gremolata', 'Fried curry leaves', 'Garlic chips', 'Yuzu emulsion'],
  },
  {
    id: 'aburi-toro-uramaki',
    courseNumber: '10',
    title: 'Aburi Toro & Caviar Uramaki',
    japaneseLabel: '炙りトロ巻',
    category: 'raw-bar',
    station: 'Cold sushi bar',
    kitchen: 'ADRIFT Kaya, JW Marriott',
    image: '/dishes/aburi-toro-uramaki.webp',
    width: 1440,
    height: 658,
    aspect: 'wide',
    featured: true,
    description:
      'Inside-out roll of avocado and crab draped with fatty tuna torched lightly to release richness, capped with caviar pearls and fine curled scallion on bamboo.',
    technique:
      'Tight even uramaki compression, single-pass blade slicing wiped clean between cuts, and measured aburi torching.',
    keyElements: ['Torched fatty tuna', 'Caviar', 'Avocado', 'Crab', 'Seasoned shari', 'Scallion curls'],
  },
  {
    id: 'unagi-dragon-roll',
    courseNumber: '11',
    title: 'Unagi Dragon Roll',
    japaneseLabel: '鰻ロール',
    category: 'raw-bar',
    station: 'Cold sushi bar',
    image: '/dishes/unagi-dragon-roll.webp',
    width: 1408,
    height: 658,
    aspect: 'wide',
    description:
      'Glazed eel uramaki finished on textured black slate with dual orange and black tobiko, fine tare and kewpie ribbons, sliced scallions, and toasted sesame.',
    technique:
      'Balanced sauce striping and delicate roe layering highlight contrast in texture, sweetness, and salinity.',
    keyElements: ['Glazed unagi', 'Orange & black tobiko', 'Kewpie & tare', 'Scallions', 'Toasted sesame'],
  },
  {
    id: 'omakase-sashimi-flight',
    courseNumber: '12',
    title: 'Omakase Sashimi Flight',
    japaneseLabel: 'お造り',
    category: 'raw-bar',
    station: 'Cold sushi bar — service pass',
    kitchen: 'ADRIFT Kaya, JW Marriott',
    image: '/dishes/omakase-sashimi-flight.webp',
    width: 1600,
    height: 687,
    aspect: 'wide',
    featured: true,
    description:
      'Synchronised six-plate raw-bar pass featuring Norwegian salmon, akami tuna, and sweet botan ebi dressed over shiso leaf with hand-julienned daikon and carrot ken.',
    technique:
      'Strict raw cold-chain holding and single-pull yanagiba slicing to keep muscle fibers smooth and glossy across simultaneous tables.',
    keyElements: ['Norwegian salmon', 'Akami tuna', 'Botan ebi', 'Shiso leaf', 'Daikon & carrot ken'],
  },
  {
    id: 'hamachi-yuzu-crudo',
    courseNumber: '13',
    title: 'Hamachi Crudo in Ponzu',
    japaneseLabel: '鰤ポン酢',
    category: 'raw-bar',
    station: 'Cold raw bar',
    image: '/dishes/hamachi-yuzu-crudo.webp',
    width: 1440,
    height: 686,
    aspect: 'wide',
    description:
      'Clean slices of yellowtail resting in chilled house yuzu ponzu with delicate shaved daikon, crisp brunoise apple, and fresh citrus zest inside fluted white porcelain.',
    technique:
      'Restrained plating and balanced acidity lift the natural richness of cold-water yellowtail without masking its texture.',
    keyElements: ['Yellowtail hamachi', 'Scratch yuzu ponzu', 'Shaved daikon', 'Crisp diced apple', 'Yuzu zest'],
  },
  {
    id: 'vegetarian-nigiri-box',
    courseNumber: '14',
    title: 'Seasonal Vegetable Nigiri',
    japaneseLabel: '野菜握り',
    category: 'raw-bar',
    station: 'Cold sushi bar',
    image: '/dishes/vegetarian-nigiri-box.webp',
    width: 715,
    height: 1280,
    aspect: 'portrait',
    description:
      'Curated wooden box showcasing over a dozen seasonal plant-based nigiri—charred king oyster, asparagus, enoki, baby corn, roasted bell pepper, takuan, and crisp kappa maki.',
    technique:
      'Knife scoring, light curing, and quick flame-blistering treat each vegetable with the same discipline applied to sashimi fish.',
    keyElements: ['Charred king oyster', 'Asparagus', 'Enoki', 'Baby corn', 'Roasted pepper', 'Takuan & kappa maki'],
  },
  {
    id: 'omakase-sushi-platter',
    courseNumber: '15',
    title: 'Omakase Hinoki Platter',
    japaneseLabel: '特上盛合せ',
    category: 'raw-bar',
    station: 'Cold sushi bar',
    image: '/dishes/omakase-sushi-platter.webp',
    width: 1072,
    height: 693,
    aspect: 'landscape',
    description:
      'Celebration wooden oké arranged with salmon and ikura nigiri, sweet botan ebi with tobiko, chutoro crowned with caviar, seared scallop, and crispy enoki maki.',
    technique:
      'Consistent warm body-temperature shari weighting across high piece counts so every bite dissolves cleanly.',
    keyElements: ['Salmon & ikura', 'Botan ebi & tobiko', 'Chutoro & caviar', 'Scallop nigiri', 'Crispy enoki maki'],
  },
  {
    id: 'fresh-oysters-ice',
    courseNumber: '16',
    title: 'Oysters on Ice with Ponzu',
    japaneseLabel: '生牡蠣',
    category: 'raw-bar',
    station: 'Raw bar',
    image: '/dishes/fresh-oysters-ice.webp',
    width: 1504,
    height: 864,
    aspect: 'landscape',
    description:
      'Freshly shucked oysters on the half shell nestled in crushed ice, spooned with shallot-ponzu mignonette relish, fine scallion curls, lime, and carved cucumber.',
    technique:
      'Clean adductor release with zero shell fragments, served ice-cold with bright fermented citrus acidity.',
    keyElements: ['Half-shell oysters', 'Mignonette ponzu relish', 'Scallion curls', 'Lime', 'Carved cucumber'],
  },
  {
    id: 'spicy-tuna-crispy-rice',
    courseNumber: '17',
    title: 'Spicy Tuna Crispy Rice',
    japaneseLabel: '鮪クリスピー',
    category: 'raw-bar',
    station: 'Cold sushi bar',
    image: '/dishes/spicy-tuna-crispy-rice.webp',
    width: 1216,
    height: 686,
    aspect: 'wide',
    description:
      'Seasoned tuna tartare stacked atop warm shari on a wooden skewer cradle with airy fried kataifi, crisp jalapeño ring, pickled ginger, and a tare pipette.',
    technique:
      'Hand-diced tuna dressed right before pickup so texture stays firm against crisp pastry strands.',
    keyElements: ['Tuna tartare', 'Seasoned shari', 'Crispy kataifi', 'Jalapeño', 'Tare pipette', 'Gari'],
  },
  {
    id: 'pass-lineup-banquet',
    courseNumber: '18',
    title: 'Banquet Pass — Black Sesame',
    japaneseLabel: '盛付工程',
    category: 'pass',
    station: 'Service pass & banquet',
    image: '/dishes/pass-lineup-banquet.webp',
    width: 1216,
    height: 715,
    aspect: 'landscape',
    description:
      'Identical tasting plates aligned along the stainless pass during banquet execution—chilled portioned tofu terrine set over velvety black sesame emulsion with micro herbs.',
    technique:
      'Precision portion geometry and rapid synchronized plating built for luxury hotel banquet volume.',
    keyElements: ['Portioned tofu terrine', 'Black sesame emulsion', 'Glazed top', 'Micro herb'],
  },
]

export const experiences: ExperienceItem[] = [
  {
    id: 'adrift',
    role: 'Commis I',
    discipline: 'Japanese Cuisine & Izakaya (Hot & Cold Line)',
    property: 'JW Marriott New Delhi Aerocity',
    restaurant: 'Adrift Kaya (by Chef David Myers)',
    location: 'New Delhi, India',
    period: '15 Dec 2024 – 31 Jul 2026',
    highlight: true,
    summary:
      'Managed daily station execution across both the cold sushi/sashimi bar and hot Japanese line in a high-volume, 5-star luxury hotel dining room.',
    responsibilities: [
      'Prepared precision fish fabrication, sashimi, nigiri, maki rolls, tempura, and robata-grilled dishes to Michelin-calibre brand specifications.',
      'Maintained strict raw seafood cold-chain temperature logs, allergen controls, and FIFO inventory rotation in line with international HACCP standards.',
      'Reduced food waste through accurate prep forecasting and mentored junior commis chefs on knife care and workstation hygiene.',
    ],
  },
  {
    id: 'daiwa',
    role: 'Commis I',
    discipline: 'Japanese Cuisine',
    property: 'Hotel Daiwa Avenue 37',
    location: 'Bahadurgarh, Haryana, India',
    period: '15 Jul 2024 – 13 Dec 2024',
    summary:
      'Executed end-to-end lunch and dinner service across Japanese hot and cold sections.',
    responsibilities: [
      'Produced maki rolls, tempura, gyoza, and noodle bowls to consistent ticket times during peak dining periods.',
      'Completed daily perishable receiving checks and walk-in seafood stock audits.',
    ],
  },
  {
    id: '9191',
    role: 'Commis I',
    discipline: 'Continental Cuisine',
    property: '9191 Hospitality / Chitkara University',
    location: 'Punjab, India',
    period: '5 Apr 2024 – 5 Jul 2024',
    summary:
      'Led daily Continental hot kitchen service across à la carte and high-volume banquet production.',
    responsibilities: [
      'Prepared scratch stocks, mother sauces, pan-seared proteins, pastas, and banquet dishes.',
      'Standardised recipe batching and FIFO stock labelling to maintain consistent flavour and reduce ingredient spoilage.',
    ],
  },
  {
    id: 'savoy',
    role: 'Commis III & Culinary Job Trainee',
    discipline: 'Japanese & Continental',
    property: 'Hotel Savoy Suites',
    location: 'Manesar, Haryana, India',
    period: '1 Nov 2022 – 30 Mar 2024',
    summary:
      'Completed an intensive 6-month Japanese and Continental kitchen training programme (Nov 2022 – Apr 2023) before earning promotion to Commis III.',
    responsibilities: [
      'Trained across Japanese knife skills, raw fish preparation, sushi rolling, and Continental culinary fundamentals.',
      'Supported Japanese and Continental hot and cold line execution, dipping sauces, robata mise en place, and bulk banquet preparation.',
    ],
  },
]

export const foundationalTraining: TrainingItem[] = [
  {
    property: 'JW Marriott, Chandigarh',
    role: 'Industrial Trainee — Culinary',
    duration: 'Feb 2019 – Jun 2019',
    focus: 'Food production, banquets, butchery & cold kitchen (5-star standards)',
  },
  {
    property: 'The LaLiT Mangar, Faridabad',
    role: 'Culinary Job Trainee',
    duration: '3 Months',
    focus: 'Indian cuisine & banquets',
  },
  {
    property: 'Hotel Ajanta Continental, Dehradun',
    role: 'Vocational Kitchen Trainee',
    duration: 'Jun 2017 – Jul 2017',
    focus: 'Mise en place & hygiene',
  },
]

export const skillGroups: SkillGroup[] = [
  {
    id: 'japanese',
    code: '01',
    title: 'Japanese cuisine (Hot & cold line)',
    japaneseLabel: '和食・炉端',
    summary:
      'Full station command across raw bar precision, live charcoal grilling, tempura, and scratch stocks and reductions.',
    items: [
      'Sushi & sashimi slicing',
      'Nigiri, hosomaki & uramaki',
      'Sushi rice (shari) seasoning',
      'Kobujime curing & hay-smoking',
      'Robata charcoal grilling',
      'Tempura, gyoza & yakitori',
      'Scratch dashi, tare & ponzu',
      'Izakaya small plates',
    ],
  },
  {
    id: 'continental',
    code: '02',
    title: 'Continental cuisine (Hot & cold line)',
    japaneseLabel: '洋食・基礎',
    summary:
      'Classical hot kitchen foundations and cold pantry discipline suited to both à la carte dining and luxury banquet volume.',
    items: [
      'Pan-searing, roasting & grilling',
      'Scratch stocks & mother sauces',
      'Fresh & dry pasta cookery',
      'Cold pantry salads & dressings',
      'Plated fine-dining appetisers',
      'High-volume banquet service',
    ],
  },
  {
    id: 'butchery',
    code: '03',
    title: 'Fish fabrication & butchery',
    japaneseLabel: '魚おろし',
    summary:
      'Clean breakdown of whole seafood with disciplined yield tracking and full trim utilisation across menus.',
    items: [
      'Round & flat fish breakdown',
      'Salmon, tuna & yellowtail',
      'Portion yield control',
      'Trim utilisation & waste reduction',
    ],
  },
  {
    id: 'haccp',
    code: '04',
    title: 'Food safety & kitchen standards',
    japaneseLabel: '衛生管理',
    summary:
      'Strict documentation and station leadership aligned with international luxury hotel hygiene protocols.',
    items: [
      'International HACCP compliance',
      'Raw seafood cold-chain logging',
      'Allergen management & control',
      'FIFO inventory rotation',
      'Daily prep forecasting',
      'Junior commis mentoring',
    ],
  },
]

export const education: EducationItem[] = [
  {
    qualification: 'B.Sc. in Hotel Management',
    institution: 'Sri Sai University',
    location: 'Palampur, Himachal Pradesh',
    year: '2022',
  },
  {
    qualification: 'Intermediate (Science)',
    institution: 'Bright Sun Senior Secondary School',
    location: 'Mehre, HP',
    year: '2014',
  },
  {
    qualification: 'Matriculation',
    institution: 'Government Senior Secondary School',
    location: 'Jangal Beri, HP',
    year: '2012',
  },
]
