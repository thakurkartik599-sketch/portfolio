Build the design system, verified data layer, and core gallery/contact UI for Kartik Thakur's chef portfolio in C:\Users\Homework\orca\Portfolio-.

You strictly own and may ONLY create/edit these files:
- src/index.css
- src/data/portfolio.ts
- src/components/Navbar.tsx
- src/components/DishGallery.tsx
- src/components/CourseLightbox.tsx
- src/components/ContactSection.tsx

Do NOT touch src/App.tsx, src/types/portfolio.ts, index.html, vite.config.ts, package.json, or any files outside your list. Read src/types/portfolio.ts first and match its exact interfaces.

Design Direction (strict unslop craft — NO purple/blue gradients, NO glowing borders, NO emoji anywhere, NO uppercase tracked labels, NO italic emphasis, NO weights 700-900, NO exclamation marks, NO hype words like seamless/elevate/magic/unlock):
- World: Charred yakisugi cedar, matte Bizen stoneware, warm hinoki timber, brushed pass steel, subtle hanko vermilion accent (#c84b31).
- Palette tokens (CSS custom properties in src/index.css using Tailwind v4 @import "tailwindcss"; and @theme):
  - --bg-deep: #100f0d
  - --bg: #151412
  - --surface: #1b1916
  - --surface-raised: #24211d
  - --hairline: rgba(239, 233, 222, 0.09)
  - --text: #efe9de
  - --text-secondary: #b0a89b
  - --text-muted: #8f877b
  - --accent: #c84b31
  - --hinoki: #c29b70
- Typography: Display 'Instrument Serif', Body 'Instrument Sans', Mono 'IBM Plex Mono' (tabular-nums), Japanese quiet mark 'Shippori Mincho'. Sentence case everywhere. Weights 400 and 500 (600 rare max).
- Single easing curve everywhere: cubic-bezier(0.22, 1, 0.36, 1).
- Icons: lucide-react ONLY, size 16 or 18, strokeWidth={1.5}, muted/secondary color.
- Primary button on dark: #efe9de fill with #151412 text, 8px radius, subtle top highlight.

Verified content for src/data/portfolio.ts (use ONLY these real facts from Kartik Thakur's CV and visually verified dish photos — do not invent awards or claims):
- chefProfile:
  - name: 'Kartik Thakur'
  - shortName: 'K. Thakur'
  - role: 'Commis I — Japanese & Continental Cuisine'
  - tagline: 'Cold bar, robata fire, and classical line discipline'
  - headline: 'Precision at the cold bar, fire at the robata'
  - subhead: 'Over 3.5 years inside 5-star hotel and fine-dining kitchens, most recently at ADRIFT Kaya by Chef David Myers, JW Marriott New Delhi Aerocity.'
  - location: 'Himachal Pradesh, India'
  - availability: 'Open to fine-dining and luxury hotel brigade roles in Australia and internationally'
  - email: 'thakurkartik599@gmail.com'
  - phones: ['+91 78070 88949', '+91 88949 88804']
  - cvPath: '/Kartik_Thakur_CV.pdf'
  - yearsExperience: '3.5+ years'
  - summary: 'Dedicated culinary professional with over 3.5 years of 5-star hotel and fine-dining kitchen experience, specialising in Japanese and Continental cuisine across hot and cold line execution, sushi, sashimi, Izakaya, a la carte, and banquet service. Skilled in whole-fish fabrication, precision nigiri and maki preparation, robata grilling, tempura, scratch dashi and tare reductions, as well as Continental scratch stocks, mother sauces, pasta cookery, and pan-seared proteins under strict HACCP and food safety standards.'
  - languages: [{ language: 'English', level: 'Professional working proficiency' }, { language: 'Hindi', level: 'Native' }]
  - heroImage: '/blender/hero.webp'

- 18 verified DishItem entries in `dishes` pointing to `/dishes/<filename>` (exact filenames below):
  1. miso-black-cod.webp | raw/robata -> category 'robata', featured: true, 'Miso-Glazed Black Cod', '銀鱈西京焼', station 'Robata & hot line', kitchen 'JW Marriott — ADRIFT Kaya', keyElements: ['Black cod', 'Caramelized miso', 'Hajikame ginger', 'Scallion', 'Sesame', 'Bamboo leaf']
  2. robata-yakitori-trio.webp | category 'robata', featured: true, 'Robata Yakitori Trio', '焼鳥三種', station 'Robata & charcoal grill', keyElements: ['Chicken momo', 'King oyster mushroom', 'Charcoal-grilled prawn', 'Tare glaze', 'Black & white sesame']
  3. asparagus-tempura.webp | category 'izakaya', featured: true, 'Crispy Asparagus Tempura', 'アスパラ天ぷら', station 'Tempura & fry', keyElements: ['Green asparagus', 'Lacy ice-cold batter', 'Shichimi togarashi', 'Washi liner']
  4. nasu-dengaku.webp | category 'izakaya', featured: true, 'Charred Nasu Dengaku', '茄子田楽', station 'Hot izakaya', keyElements: ['Charred eggplant', 'Miso glaze', 'Smoked miso puree', 'Garlic chips', 'Scallion curls', 'Edible petals']
  5. truffle-prawn-donabe.webp | category 'donabe-mains', featured: true, 'Truffle Prawn Donabe', '海老トリュフ釜飯', station 'Hot line & donabe', keyElements: ['Poached prawns', 'Seasoned dashi rice', 'Onsen egg', 'Shaved black truffle', 'Mitsuba']
  6. duck-teriyaki-soba.webp | category 'donabe-mains', featured: true, 'Duck Breast & Teriyaki Soba', '鴨蕎麦', station 'Hot line', keyElements: ['Pan-seared duck breast', 'Buckwheat soba', 'Pickled cherries', 'Shiso tempura', 'Karashi & shichimi']
  7. unagi-kabayaki-donburi.webp | category 'donabe-mains', 'Unagi Kabayaki Donburi', '鰻丼', station 'Hot line & grill', keyElements: ['Glazed freshwater eel', 'Seasoned rice', 'Kinshi tamago', 'Takuan', 'Toasted sesame']
  8. spicy-karaage.webp | category 'izakaya', 'Spicy Glazed Karaage', '辛唐揚げ', station 'Izakaya fry', keyElements: ['Crispy chicken', 'Chili-yuzu glaze', 'Furikake', 'Yuzu kosho mayo', 'Momiji maple garnish']
  9. roasted-cauliflower.webp | category 'izakaya', 'Charred Cauliflower & Yuzu', 'カリフラワー', station 'Hot izakaya', keyElements: ['Roasted cauliflower', 'Herb gremolata', 'Crisp curry leaves', 'Garlic chips', 'Yuzu emulsion']
  10. aburi-toro-uramaki.webp | category 'raw-bar', featured: true, 'Aburi Toro & Caviar Uramaki', '炙りトロ巻', station 'Cold sushi bar', keyElements: ['Torched fatty tuna', 'Caviar', 'Avocado', 'Crab', 'Shari', 'Scallion curls']
  11. unagi-dragon-roll.webp | category 'raw-bar', 'Unagi Dragon Roll', '鰻ロール', station 'Cold sushi bar', keyElements: ['Glazed unagi', 'Orange & black tobiko', 'Kewpie & tare', 'Scallions', 'Toasted sesame']
  12. omakase-sashimi-flight.webp | category 'raw-bar', featured: true, 'Omakase Sashimi Flight', 'お造り', station 'Cold sushi bar — service pass', keyElements: ['Norwegian salmon', 'Akami tuna', 'Botan ebi', 'Shiso leaf', 'Daikon & carrot ken']
  13. hamachi-yuzu-crudo.webp | category 'raw-bar', 'Hamachi Crudo in Ponzu', '鰤ポン酢', station 'Cold raw bar', keyElements: ['Yellowtail hamachi', 'Scratch yuzu ponzu', 'Shaved daikon', 'Diced crisp apple', 'Yuzu zest']
  14. vegetarian-nigiri-box.webp | category 'raw-bar', 'Seasonal Vegetable Nigiri', '野菜握り', station 'Cold sushi bar', keyElements: ['Charred king oyster', 'Asparagus', 'Enoki', 'Baby corn', 'Roasted pepper', 'Takuan & kappa maki']
  15. omakase-sushi-platter.webp | category 'raw-bar', 'Omakase Hinoki Platter', '特上盛合せ', station 'Cold sushi bar', keyElements: ['Salmon & ikura nigiri', 'Botan ebi & tobiko', 'Chutoro & caviar', 'Scallop nigiri', 'Crispy enoki maki']
  16. fresh-oysters-ice.webp | category 'raw-bar', 'Oysters on Ice with Ponzu', '生牡蠣', station 'Raw bar', keyElements: ['Half-shell oysters', 'Mignonette ponzu relish', 'Scallion curls', 'Lime', 'Carved cucumber']
  17. spicy-tuna-crispy-rice.webp | category 'raw-bar', 'Spicy Tuna Crispy Rice', '鮪クリスピー', station 'Cold sushi bar', keyElements: ['Tuna tartare', 'Seasoned shari', 'Crispy kataifi', 'Jalapeno', 'Tare pipette', 'Gari']
  18. pass-lineup-banquet.webp | category 'pass', 'Banquet Pass — Black Sesame', '盛付工程', station 'Service pass & banquet', keyElements: ['Portioned tofu terrine', 'Black sesame emulsion', 'Glazed topping', 'Micro herb']

  (Write crisp, authentic, chef-voiced 1-2 sentence descriptions and technique notes for each dish. Use realistic widths/heights matching portrait ~1000x1333 or landscape ~1600x715 — we can refine exact dims later if needed.)

- `experiences` (ExperienceItem[]):
  1. JW Marriott New Delhi Aerocity — Adrift Kaya (by Chef David Myers) | Commis I | Japanese Cuisine & Izakaya (Hot & Cold Line) | New Delhi, India | 15 Dec 2024 – 31 Jul 2026 | highlight: true
  2. Hotel Daiwa Avenue 37 | Commis I | Japanese Cuisine | Bahadurgarh, Haryana, India | 15 Jul 2024 – 13 Dec 2024
  3. 9191 Hospitality / Chitkara University | Commis I | Continental Cuisine | Punjab, India | 5 Apr 2024 – 5 Jul 2024
  4. Hotel Savoy Suites | Commis III & Culinary Job Trainee | Japanese & Continental | Manesar, Haryana, India | 1 Nov 2022 – 30 Mar 2024
  (Include exact verified responsibilities from the CV!)

- `foundationalTraining` (TrainingItem[]):
  1. JW Marriott, Chandigarh | Industrial Trainee — Culinary | Feb 2019 – Jun 2019 | Food production, banquets, butchery & cold kitchen (5-star standards)
  2. The LaLiT Mangar, Faridabad | Culinary Job Trainee | 3 Months | Indian cuisine & banquets
  3. Hotel Ajanta Continental, Dehradun | Vocational Kitchen Trainee | Jun 2017 – Jul 2017 | Mise en place & hygiene

- `skillGroups` (SkillGroup[]):
  01 Japanese cuisine (Hot & cold line)
  02 Continental cuisine (Hot & cold line)
  03 Fish fabrication & butchery
  04 Food safety & kitchen standards

- `education` (EducationItem[]):
  - B.Sc. in Hotel Management | Sri Sai University | Palampur, Himachal Pradesh | 2022
  - Intermediate (Science) | Bright Sun Senior Secondary School | Mehre, HP | 2014
  - Matriculation | Government Senior Secondary School | Jangal Beri, HP | 2012

Component requirements:
- `Navbar.tsx`: Sticky minimal top bar (64px tall, subtle backdrop blur & hairline border on scroll), left wordmark `Kartik Thakur` + small 6px `#c84b31` hanko dot, nav links (`Dishes`, `Craft`, `Experience`, `Standards`), single `#efe9de` CTA button `Inquire` (`#151412` text, 8px radius). Responsive mobile menu drawer (no bouncing).
- `DishGallery.tsx`: Export named `DishGallery`. Section id `dishes`, course number `02`. Filter tabs with quiet hairline underline (`All`, `Raw bar & sushi`, `Robata & fire`, `Tempura & izakaya`, `Donabe & mains`, `Behind the pass`) with `framer-motion` `layoutId` indicator. Asymmetric editorial magazine layout (responsive grid mixing wide landscape spreads, portrait plates, and clean quiet metadata underneath each photo: course number in mono, title in Instrument Sans/Serif, station in muted text — NO noisy pill badges or glowing card borders!). Subtle image hover (tiny brightness/opacity shift and gentle 1.02 image scale inside overflow-hidden frame, zero card jump). Clicking opens `CourseLightbox`.
- `CourseLightbox.tsx`: Full-screen dark editorial modal (`#100f0d`/96% backdrop) showing the clicked dish photo cleanly with dish number, Japanese kanji mark, title, station, description, technique note, key elements as quiet inline hairline-separated text, Prev/Next navigation buttons, keyboard handling (`Escape`, `ArrowLeft`, `ArrowRight`), and body scroll lock.
- `ContactSection.tsx`: Export named `ContactSection`. Section id `inquire`. Minimal reservation-envelope inspired layout: heading `Available for the next kitchen`, copy noting Australia & international fine-dining brigade availability, one-click copy email button with subtle `Copied` feedback, clickable phone numbers, direct `Download CV (PDF)` link to `/Kartik_Thakur_CV.pdf`, location & languages ledger, and clean quiet footer with `Kartik Thakur`, hanko vermilion dot, and `© 2026`.

Make sure TypeScript types are strict with zero unused imports/variables. Run `npx tsc --noEmit` to verify your files compile cleanly (note: other workers may be writing their own files concurrently, so only fix errors in files you own). Report back when done with exact files created and tsc result.
