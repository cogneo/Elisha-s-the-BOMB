export interface HeroSlide {
  id: string;
  src: string;
  kicker: string;
  headline: string;
  subcopy: string;
  caption: string;
  alt: string;
}

export interface PaletteColor {
  name: string;
  hex: string;
  role: string;
  tag?: string;
}

export interface ColorFamily {
  name: string;
  description: string;
  colors: PaletteColor[];
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'twilight-atelier',
    src: '/src/assets/images/hero_twilight_atelier_1797471489645.jpg',
    kicker: 'The Elisha Zone · Twilight Zone & Cyber Atelier',
    headline: 'Submitted for your approval: a breach-free network.',
    subcopy: 'Where 1959 television chiaroscuro meets precision tailoring and uncompromising threat defense.',
    caption: 'Vintage Singer ironwork paired with primary blue silk and encrypted monochrome terminal telemetry',
    alt: 'Vintage black sewing machine beside an illuminated blue silk drape and monochrome CRT terminal under a brass desk lamp',
  },
  {
    id: 'siamese-cso',
    src: '/src/assets/images/hero_siamese_cso_1797471488291.jpg',
    kicker: 'Leadership & Governance · Chief Security Officer',
    headline: 'Herding cats, hunting bugs, patching zero-days.',
    subcopy: 'Every critical vulnerability is audited under the unblinking blue gaze of Peluche.',
    caption: 'Peluche (Chief Security Officer) stationed at the rotary hotline beside stacked mystery editions',
    alt: 'Seal-point Siamese cat sitting alertly on a walnut desk beside a vintage rotary phone and leather-bound books',
  },
  {
    id: 'sewing-cyber',
    src: '/src/assets/images/hero_sewing_cyber_1797471488233.jpg',
    kicker: 'Primary Palette & Craft Precision',
    headline: 'Stitching up security holes before your network unravels.',
    subcopy: 'Balanced blue, green, red, and yellow swatches anchored against cast-black slate and hardware keys.',
    caption: 'Primary textile swatches alongside Sheffield shears, brass thimble, tailor chalk, and hardware token',
    alt: 'Overhead composition of blue, green, red, and yellow fabrics next to tailor shears and a metal security token on black slate',
  },
  {
    id: 'bakery-scones',
    src: '/src/assets/images/hero_bakery_scones_1797471489706.jpg',
    kicker: 'Crisis Resolution · The Bomb-Ass Bakery',
    headline: 'A short fuse for bad code and sketchy links.',
    subcopy: 'Executive de-escalation protocol: one unanswerable witty retort and a warm plate of homemade scones.',
    caption: 'Golden buttermilk scones, dark chocolate brownies, reading glasses, and an open novel in moody light',
    alt: 'Freshly baked scones and dark chocolate brownies on stoneware beside an open hardcover book and reading glasses',
  },
  {
    id: 'ydkj-studio',
    src: '/src/assets/images/hero_ydkj_studio_1797471489621.jpg',
    kicker: 'Interactive Broadcast · You Don’t Know Jack',
    headline: 'Because "I clicked the link anyway" isn’t a security strategy.',
    subcopy: 'Mid-century studio poise with sharp quiz-show misdirection and warm spotlight contrast.',
    caption: '1959 studio stage podium with chrome ribbon microphone under a single amber spotlight',
    alt: 'Vintage broadcast ribbon microphone on a dark podium under a dramatic yellow spotlight',
  },
  {
    id: 'twilight-library',
    src: '/src/assets/images/hero_twilight_library_1797471489849.jpg',
    kicker: 'Literature · The Fifth Dimension Twist',
    headline: 'Time enough at last—provided your backups are encrypted.',
    subcopy: 'A Twilight Zone re-imagining of classic reading lists, measured down to 241 + 3 ½.',
    caption: 'Shadowed oak study with brass clock, open manuscript, and a spool of primary red silk thread',
    alt: 'Dark oak library desk with a glowing brass clock, open manuscript, and a spool of red thread in dramatic beam light',
  },
];

export const BOMB_WHISPERS = [
  'Submitted for your approval: one dangerously competent security architect.',
  'Peluche has reviewed your pull request. No treats, no merge.',
  'Defusal aborted. Elisha remains legally and mathematically the bomb.',
  '241 + 3 ½ — check your seam allowance and your password entropy.',
  'You did great! (but not as good as Elisha!)',
  'Stitching up zero-days while the scones cool on the rack.',
  'Because "I clicked the link anyway" is not a security strategy.',
];

export const TAGLINE_GROUPS = [
  {
    category: 'Playing on "The Bomb"',
    accentHex: '#CE3E4A',
    lines: [
      'The only bomb you actually want on your network.',
      'Defusing logic bombs and terrible password habits.',
      'Blowing up hackers’ plans—not your infrastructure.',
      'A short fuse for bad code and sketchy links.',
    ],
  },
  {
    category: 'Snarky & Self-Aware (You Don’t Know Jack)',
    accentHex: '#D9A72E',
    lines: [
      'Because "I clicked the link anyway" isn’t a security strategy.',
      'Protecting your data from the internet—and from yourself.',
      'Zero-day threats. Zero patience for Password123.',
      'Pen-testing your perimeter and your patience.',
    ],
  },
  {
    category: 'Short & Punchy (Header-Ready)',
    accentHex: '#3478C6',
    lines: [
      'Socially engineered to be awesome.',
      'Encrypting secrets. Decrypting nonsense.',
      'Authorized access only. Hackers will be roasted.',
      'Making threat actors regret their career choices.',
    ],
  },
  {
    category: 'Easter-Egg Mashups (Cyber, Sewing, Cats & Twilight Zone)',
    accentHex: '#2A9262',
    lines: [
      'Stitching up security holes before your network unravels.',
      'Herding cats, hunting bugs, patching zero-days.',
      'Submitted for your approval: a breach-free network.',
    ],
  },
];

export const COLOR_FAMILIES: ColorFamily[] = [
  {
    name: 'All-Black Broadcast Grounds',
    description: 'Deep pitch-black stage grounds paired with crisp bone-white legibility',
    colors: [
      {
        name: 'Pitch Black',
        hex: '#000000',
        role: 'Deep spotlight wells, broadcast stage backdrops, and logo negative space.',
      },
      {
        name: 'Void Black',
        hex: '#050608',
        role: 'Primary site background canvas across every Elisha Zone chapter.',
      },
      {
        name: 'Obsidian Surface',
        hex: '#0D0F14',
        role: 'Subtle lifted container cards, navigation rail, and control surfaces.',
      },
      {
        name: 'Broadcast Bone',
        hex: '#F2EFE9',
        role: 'Crisp monochrome body copy, high-contrast captions, and reversed insignia.',
      },
    ],
  },
  {
    name: 'Balanced Primary Headings & Accents',
    description: 'Exactly 1 Blue, 1 Green, 1 Red, and 1 Yellow Highlight — calibrated mid-tone',
    colors: [
      {
        name: 'Twilight Blue',
        hex: '#3478C6',
        role: '1 Blue — Cybersecurity headings, hardware defense badges, and primary interface links.',
      },
      {
        name: 'Atelier Green',
        hex: '#2A9262',
        role: '1 Green — Sewing craft headings, 241 + 3 ½ calibration badges, and verified passes.',
      },
      {
        name: 'Spark Crimson',
        hex: '#CE3E4A',
        role: '1 Red — Bomb fuse ignition, YDKJ Screw warnings, and critical hero subheadings.',
      },
      {
        name: 'Dimension Yellow',
        hex: '#D9A72E',
        role: 'Yellow Highlight — Active chapter highlights, focus rings, spotlights, and key CTAs.',
      },
    ],
  },
];

export const COLOR_MAP: Record<string, string> = Object.fromEntries(
  COLOR_FAMILIES.flatMap((f) => f.colors.map((c) => [c.name, c.hex]))
);

export const COLOR_HARMONIES = [
  {
    name: 'Fifth Dimension Broadcast',
    colors: ['Void Black', 'Dimension Yellow', 'Twilight Blue', 'Broadcast Bone'],
    note: 'Pure black ground anchored by Dimension Yellow spotlights and balanced Twilight Blue headings.',
  },
  {
    name: 'Cyber & Atelier Dual',
    colors: ['Pitch Black', 'Atelier Green', 'Twilight Blue', 'Broadcast Bone'],
    note: 'Mid-tone Green and Blue lock crisp contrast on pitch black without harsh neon glare.',
  },
  {
    name: 'Short Fuse & YDKJ',
    colors: ['Obsidian Surface', 'Spark Crimson', 'Dimension Yellow', 'Broadcast Bone'],
    note: 'Balanced Crimson Red triggers trivia alerts and fuse sparks framed by warm Yellow highlights.',
  },
];

export function getLuminance(hex: string): number {
  const vals = [1, 3, 5]
    .map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * vals[0] + 0.7152 * vals[1] + 0.0722 * vals[2];
}

export function getContrastRatio(hexA: string, hexB: string): number {
  const lA = getLuminance(hexA);
  const lB = getLuminance(hexB);
  return (Math.max(lA, lB) + 0.05) / (Math.min(lA, lB) + 0.05);
}

export function getRgbString(hex: string): string {
  return [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)).join(', ');
}

export function getWcagGrade(r: number): { label: string; tier: 'pass' | 'large' | 'fail' } {
  if (r >= 7) return { label: 'AAA', tier: 'pass' };
  if (r >= 4.5) return { label: 'AA', tier: 'pass' };
  if (r >= 3) return { label: 'AA Large', tier: 'large' };
  return { label: 'Graphics', tier: 'fail' };
}

export function getBestInk(bgHex: string): string {
  return getContrastRatio(bgHex, '#050608') >= getContrastRatio(bgHex, '#F2EFE9')
    ? '#050608'
    : '#F2EFE9';
}

export const TONE_ROWS = [
  {
    trait: 'Serling Poise',
    weAre: 'Measured, atmospheric, and quietly dramatic—framing everyday office moments like an episode.',
    weAreNot: 'Melodramatic, campy horror, or unreadable purple prose.',
    goodQuote: 'Submitted for your approval: one unpatched server, two stale scones, and an engineer who refuses to blink.',
    badQuote: 'BEWARE THE DOOM DIMENSION OF CYBER TERROR!!',
    context: 'Hero openings, Chapter 2 story',
  },
  {
    trait: 'YDKJ Sharpness',
    weAre: 'Quick-witted bait-and-switch wordplay that pairs highbrow literature with lowbrow tech reality.',
    weAreNot: 'Mean-spirited, sloppy, or meme-spam.',
    goodQuote: 'Because "I clicked the link anyway" isn’t a security strategy.',
    badQuote: 'Haha you got pwned lol!!',
    context: 'Taglines, Trivia rounds, 404s',
  },
  {
    trait: 'Atelier Precision',
    weAre: 'Detail-obsessed, tactile, and proud of clean seams, exact numbers, and tidy architecture.',
    weAreNot: 'Vague hand-waving or sloppy measurements.',
    goodQuote: 'Measure twice at 241 + 3 ½; stitch the firewall seam once.',
    badQuote: 'Just throw some code at it and see what sticks.',
    context: 'Sewing specs, ROI(E) tables',
  },
  {
    trait: 'Deadpan Corporate',
    weAre: 'Polished Fortune-500 legal and governance parody delivered with a completely straight face.',
    weAreNot: 'Dry, boring real enterprise boilerplate.',
    goodQuote: 'Management attempted a de-escalation protocol in Q3. The team was neutralized by a witty retort and fresh scones.',
    badQuote: 'We strive to leverage synergistic excellence.',
    context: 'Org Chart, Compliance, Careers',
  },
  {
    trait: 'Warm & Encouraging',
    weAre: 'Genuine affection for Elisha’s pep talks, homemade bakes, and Peluche’s silent supervision.',
    weAreNot: 'Syrupy, cliché, or generic.',
    goodQuote: 'You did great! (but not as good as Elisha!)',
    badQuote: 'Great job user! Your score is 100 points.',
    context: 'Quiz endings, Toast whispers',
  },
];

export const LEXICON_ITEMS = [
  {
    term: "Elisha's the BOMB",
    definition: 'Official project title. Wordmark uses the custom TwyliteZone TrueType display typeface paired with our sculpted Bomb-and-"E" mark.',
  },
  {
    term: 'Peluche (CSO)',
    definition: 'Elisha’s beloved Siamese cat ("teddy bear" in Spanish). Holds the official corporate title of Chief Security Officer and audits cursor traffic.',
  },
  {
    term: '241 + 3 ½',
    definition: 'Canonical atelier easter egg embedded in sewing patterns, margin measurements, and thread-cutting puzzles.',
  },
  {
    term: 'The Fifth Dimension',
    definition: 'Our Rod Serling broadcast framing—every book Elisha reads and every corporate crisis is presented as a Twilight Zone episode.',
  },
  {
    term: 'ROI(E)',
    definition: 'Return on Elisha. Corporate parody investor metrics measuring Stitch Density, Scone-to-Morale Ratio, and Zero-Day Patch Velocity.',
  },
  {
    term: 'The Screw Mechanic',
    definition: 'Borrowed from You Don’t Know Jack: surprise UI twists (Disemvoweled, Password Locked, Mirror Mirror) that sabotage trivia buttons mid-round.',
  },
  {
    term: 'Episode Cast Lore',
    definition: 'Easter-egg names woven into fictional Twilight Zone case studies: Brian (Lee), James, Don, Lisa, and Landon.',
  },
  {
    term: 'Bomb-Ass Bakery',
    definition: 'Official crisis-mitigation supply: healthy homemade breads, muffins, scones, brownies, and cookies deployed when static runs high.',
  },
];

export const CONCEPT_D_WORLDS = [
  {
    id: 'fifth-dimension',
    name: 'The Fifth Dimension',
    subtitle: 'Twilight Zone & Literature',
    primary: 'Twilight Blue',
    secondary: 'Dimension Yellow',
    description: 'Rod Serling narration meets Elisha’s reading list—giving classic books an eerie, witty 1959 broadcast twist.',
  },
  {
    id: 'zero-day',
    name: 'Zero-Day Atelier',
    subtitle: 'Cybersecurity & Threat Defense',
    primary: 'Twilight Blue',
    secondary: 'Pitch Black',
    description: 'Pen-testing perimeters, defusing logic bombs, and zero patience for Password123.',
  },
  {
    id: 'basting-bias',
    name: 'Basting & Bias',
    subtitle: 'Sewing, Tailoring & 241 + 3 ½',
    primary: 'Atelier Green',
    secondary: 'Dimension Yellow',
    description: 'Precision garment craft, bias cuts, and stitching up network vulnerabilities before they unravel.',
  },
  {
    id: 'studio-1959',
    name: 'Studio 1959 (YDKJ)',
    subtitle: 'Trivia & Screw Sabotage',
    primary: 'Spark Crimson',
    secondary: 'Dimension Yellow',
    description: 'Bait-and-switch mashup rounds combining sewing stitches, phishing attacks, cats, and literature.',
  },
  {
    id: 'peluche-cso',
    name: 'Chief Security Officer',
    subtitle: 'Peluche the Siamese Cat',
    primary: 'Atelier Green',
    secondary: 'Twilight Blue',
    description: 'Unblinking blue-eyed oversight on every screen, ready to swat suspicious links and demand treats.',
  },
  {
    id: 'bakery',
    name: 'The Bomb-Ass Bakery',
    subtitle: 'Scones, Brownies & Pep Talks',
    primary: 'Dimension Yellow',
    secondary: 'Spark Crimson',
    description: 'Healthy homemade breads, muffins, and brownies paired with Elisha’s unmatched team pep talks.',
  },
];

export const SITEMAP_BLUEPRINT = [
  { code: '01 · HOME', title: 'The Executive Summary', desc: 'Submitted for your approval: Elisha’s undeniable bomb status, all-black hero stage, and tagline deck.' },
  { code: '02 · BOOK', title: 'The Twilight Zone Twist', desc: 'One of Elisha’s favorite books re-imagined as a Rod Serling broadcast starring Brian Lee, Lisa, Don, and Landon.' },
  { code: '03 · YDKJ', title: 'You Don’t Know Jack Trivia', desc: 'DisOrDat, Data Mining, and 4-option mashups with Screw sabotage—ending with "but not as good as Elisha!"' },
  { code: '04 · SERVICES', title: 'Evidence of Bomb Status', desc: 'Strategic Sarcasm, Precision Scone Distribution, Patching Zero-Days. Fine print: Guaranteed to be The Bomb.' },
  { code: '05 · ORG', title: 'Leadership & Governance', desc: 'Formal org chart where every single department branches back to Elisha, with Peluche as Chief Security Officer.' },
  { code: '06 · ROI(E)', title: 'Investor Relations & Atelier', desc: 'Quarterly Return on Elisha: seam precision, scone output, spreadsheet throughput, and 241 + 3 ½ metrics.' },
  { code: '07 · RISK', title: 'Compliance & Hazard Protocols', desc: 'Safety warnings for proximity to excessive competence and Q3 de-escalation incident reports.' },
  { code: '08 · CAREERS', title: 'Talent Acquisition & Hotline', desc: 'Open roles like Understudy Scone Baker—applying triggers the "Department capacity maxed out by Elisha" modal.' },
  { code: '09 · LEGAL', title: 'Elisha’s Binding Documents', desc: 'Privacy, Disclaimer & Terms acknowledging that Elisha is legally, mathematically, and undeniably the bomb.' },
];

export interface DisOrDatItem {
  term: string;
  answer: 'sewing' | 'cyber';
  note: string;
}

export const DIS_OR_DAT_SETS: { label: string; items: DisOrDatItem[] }[] = [
  {
    label: 'Edition 01 · Stitches & Exploits',
    items: [
      { term: 'Overlock', answer: 'sewing', note: 'An edge-finishing stitch that encases raw fabric seams.' },
      { term: 'Smishing', answer: 'cyber', note: 'Social-engineering phishing attacks delivered via SMS.' },
      { term: 'Basting', answer: 'sewing', note: 'Temporary long running stitches used to hold fabric before final seams.' },
      { term: 'Keylogging', answer: 'cyber', note: 'Covertly recording keystrokes to harvest credentials.' },
      { term: 'Herringbone', answer: 'sewing', note: 'A distinctive V-shaped broken twill weave.' },
      { term: 'Spoofing', answer: 'cyber', note: 'Disguising a communication source to look trusted.' },
      { term: 'Serger', answer: 'sewing', note: 'An overlock sewing machine that trims and finishes edges.' },
    ],
  },
  {
    label: 'Edition 02 · Bias & Breach',
    items: [
      { term: 'Felled Seam', answer: 'sewing', note: 'A flat, double-stitched seam enclosing raw fabric edges cleanly inside.' },
      { term: 'Clickjacking', answer: 'cyber', note: 'Tricking visitors into clicking disguised layers beneath trusted buttons.' },
      { term: 'Selvage', answer: 'sewing', note: 'The tightly woven self-finished edge of fabric that stops fraying.' },
      { term: 'Whaling', answer: 'cyber', note: 'Targeted phishing aimed at executives—never works on Elisha.' },
      { term: 'Dart Tuck', answer: 'sewing', note: 'A tailored wedge fold sewn to give garments exact three-dimensional shape.' },
      { term: 'Ransomware', answer: 'cyber', note: 'Malware that encrypts files until a ransom is paid—defeated by Elisha’s backups.' },
      { term: 'Whipstitch', answer: 'sewing', note: 'Simple diagonal hand stitches looped cleanly over fabric edges.' },
    ],
  },
  {
    label: 'Edition 03 · Thread & Threat',
    items: [
      { term: 'Vishing', answer: 'cyber', note: 'Voice-call phishing—immediately hung up on by CSO Peluche’s rotary paw.' },
      { term: 'French Seam', answer: 'sewing', note: 'A couture seam sewn twice so no raw thread edge is ever visible.' },
      { term: 'Backdoor', answer: 'cyber', note: 'A hidden authentication bypass left tucked inside software or hardware.' },
      { term: 'Pinked Edge', answer: 'sewing', note: 'Zigzag borders cut with pinking shears to slow down fabric unraveling.' },
      { term: 'SQL Injection', answer: 'cyber', note: 'Sneaking rogue database queries through unvalidated input fields.' },
      { term: 'Grommet', answer: 'sewing', note: 'A reinforced eyelet ring protecting fabric holes from tearing under tension.' },
      { term: 'Payload', answer: 'cyber', note: 'The hidden executable cargo tucked inside an exploit or attachment.' },
    ],
  },
  {
    label: 'Edition 04 · Midnight Atelier',
    items: [
      { term: 'Cross-Stitch', answer: 'sewing', note: 'Measured X-shaped embroidery worked cleanly across even-weave fabric.' },
      { term: 'Man-in-the-Middle', answer: 'cyber', note: 'Intercepting and altering traffic silently between two unsuspecting endpoints.' },
      { term: 'Gusset', answer: 'sewing', note: 'A diamond or triangular fabric panel stitched in for strength and range.' },
      { term: 'Zero-Day', answer: 'cyber', note: 'A brand-new security flaw attackers target before a patch is deployed.' },
      { term: 'Interfacing', answer: 'sewing', note: 'Structural inner layer fused inside collars and cuffs for crisp hold.' },
      { term: 'Botnet', answer: 'cyber', note: 'A swarm of compromised devices marshaled together for coordinated floods.' },
      { term: 'Purl Stitch', answer: 'sewing', note: 'A foundational knitting loop creating textured, flexible ridges.' },
    ],
  },
];

export const DIS_OR_DAT_ITEMS = DIS_OR_DAT_SETS[0].items;

export interface YdkjQuestion {
  id: string;
  category: string;
  prompt: string;
  subDetail?: string;
  screw?: 'disemvoweled' | 'mirror';
  options: { label: string; correct: boolean; feedback: string }[];
}

export const YDKJ_QUESTION_SETS: { label: string; questions: YdkjQuestion[] }[] = [
  {
    label: 'Tape Reel 01 · Classic Broadcast',
    questions: [
      {
        id: 'data-mining',
        category: 'Data Mining · Leaked Browser History',
        prompt: 'Whose laptop did Peluche just intercept on the guest Wi-Fi?',
        subDetail: 'Recent Searches: "black cat omen meaning" · "how to mend a torn tweed suit" · "vault door combination lock" · "cheap reading glasses bulk"',
        options: [
          { label: 'Edgar Allan Poe', correct: false, feedback: 'Close on the cat omen—but he didn’t need a bank vault for reading glasses!' },
          { label: 'Henry Bemis ("Time Enough at Last")', correct: true, feedback: 'Correct! Just pray those replacement glasses don’t slip off his nose.' },
          { label: 'Erwin Schrödinger', correct: false, feedback: 'His cat is busy in a superposition, not shopping for tweed.' },
          { label: 'Sherlock Holmes', correct: false, feedback: 'Holmes prefers magnifying glasses to bulk reading spectacles.' },
        ],
      },
      {
        id: 'purr-proval',
        category: 'Submitted for Your Purr-proval',
        prompt: 'In The Twilight Zone, ignoring warnings about a locked cell unleashes chaos—much like walling up a secret beside a one-eyed black cat named Pluto in which classic story?',
        screw: 'disemvoweled',
        options: [
          { label: 'The Call of Cthulhu by H.P. Lovecraft', correct: false, feedback: 'Wrong cosmic terror—no one-eyed Pluto in R’lyeh.' },
          { label: 'The Black Cat by Edgar Allan Poe', correct: true, feedback: 'Spot on! Peluche approves of literary vigilance (and sturdy masonry).' },
          { label: 'Pet Sematary by Stephen King', correct: false, feedback: 'That’s Church, not Pluto!' },
          { label: 'The Master and Margarita by Bulgakov', correct: false, feedback: 'Behemoth prefers chess and vodka, not plaster walls.' },
        ],
      },
      {
        id: 'threaded-vuln',
        category: 'Threaded Vulnerabilities',
        prompt: 'Long before hackers deployed Trojan horses to crash servers, 19th-century textile workers jammed automated weaving looms by throwing wooden shoes (sabots) into the gears—giving us what word?',
        screw: 'mirror',
        options: [
          { label: 'Phishing', correct: false, feedback: 'Not quite—wooden clogs aren’t great bait.' },
          { label: 'Sabotage', correct: true, feedback: 'Nailed it! Even with the Mirror, Mirror sabotage twist.' },
          { label: 'Basting', correct: false, feedback: 'That’s a stitch, though throwing a clog definitely pauses production.' },
          { label: 'Ransomware', correct: false, feedback: 'No Bitcoin demanded on the 1811 loom floor.' },
        ],
      },
    ],
  },
  {
    label: 'Tape Reel 02 · Bias & Bakery',
    questions: [
      {
        id: 'data-mining-bakery',
        category: 'Data Mining · Breakroom Router Logs',
        prompt: 'Whose tablet just lit up the bakery firewall at 3:14 a.m.?',
        subDetail: 'Recent Queries: "brown butter scone hydration" · "24-character passphrase entropy" · "doors and floors mystery novel" · "why are coworkers panic-eating"',
        options: [
          { label: 'Count Dracula', correct: false, feedback: 'He only drinks after midnight; zero interest in brown-butter hydration.' },
          { label: 'Elisha Prepping at 375°F', correct: true, feedback: 'Bullseye! Securing the perimeter and glazing scones before sunrise.' },
          { label: 'Victor Frankenstein', correct: false, feedback: 'His lab lacks both butter and password entropy.' },
          { label: 'The Gingerbread Man', correct: false, feedback: 'He’s still running from Peluche.' },
        ],
      },
      {
        id: 'fahrenheit-backups',
        category: 'Fifth Dimension Reading Stack',
        prompt: 'In Ray Bradbury’s classic where firemen burn banned books, rebels memorize chapters to preserve literature—not unlike Elisha keeping what beside her reading chair?',
        screw: 'disemvoweled',
        options: [
          { label: 'Guy Montag’s Encrypted Offsite Backups', correct: true, feedback: 'Correct! Time enough at last AND verified checksums.' },
          { label: 'Captain Ahab’s Unpatched Whale Telemetry', correct: false, feedback: 'No Wi-Fi aboard the Pequod.' },
          { label: 'Jay Gatsby’s Password123 Sticky Note', correct: false, feedback: 'Banned immediately inside the Elisha Zone.' },
          { label: 'Scrooge’s Expired Hardware Token', correct: false, feedback: 'Bah, humbug—three ghosts couldn’t reset his 2FA.' },
        ],
      },
      {
        id: 'bias-cut-data',
        category: 'Tailored Threat Modeling',
        prompt: 'In dressmaking, cutting silk at a 45-degree diagonal ("on the bias") gives fluid drape. In security analytics, what does spotting "bias" warn you about?',
        screw: 'mirror',
        options: [
          { label: 'Skewed training data or blind-spot risk', correct: true, feedback: 'Crisp cut! Even mirrored, your instincts hold at 241 + 3 ½.' },
          { label: 'Your pinking shears need butter', correct: false, feedback: 'Save the butter for the scone sheet.' },
          { label: 'The rotary telephone has an attitude', correct: false, feedback: 'Only when Peluche answers it.' },
          { label: 'The teapot is running HTTP 418', correct: false, feedback: 'Close humor, wrong protocol!' },
        ],
      },
    ],
  },
  {
    label: 'Tape Reel 03 · Switchboard Noir',
    questions: [
      {
        id: 'data-mining-hotline',
        category: 'Data Mining · Rotary Switchboard Trace',
        prompt: 'Whose burner phone just pinged the Fifth Dimension reading room?',
        subDetail: 'Recent Searches: "spanish word peluche meaning" · "241 + 3.5 seam conversion" · "rod serling best opening lines" · "antidote for deadpan sarcasm"',
        options: [
          { label: 'Brian Lee Investigating Case File #001', correct: true, feedback: 'Spot on! And there is still no known antidote for Elisha’s wit.' },
          { label: 'Schrödinger’s Veterinarian', correct: false, feedback: 'Peluche is definitively awake and unblinking.' },
          { label: 'Alan Turing’s Sous-Chef', correct: false, feedback: 'Passed the Turing test, failed the scone test.' },
          { label: 'A Friendly Prince Offering Gold', correct: false, feedback: 'Peluche hangs up on unsolicited wire transfers.' },
        ],
      },
      {
        id: 'phish-bait',
        category: 'Zero Tolerance Phishing',
        prompt: 'An email arrives screaming "URGENT: Verify Password123 on Paypa1.biz!" Following CSO Peluche’s protocol, what happens next?',
        screw: 'disemvoweled',
        options: [
          { label: 'Quarantine it, alert Peluche, and eat a warm scone', correct: true, feedback: 'Flawless security posture—and flaky crumb texture.' },
          { label: 'Reply asking if they accept brownie coupons', correct: false, feedback: 'Never negotiate with phishing bots.' },
          { label: 'Forward it to Landon as a reading club riddle', correct: false, feedback: 'Stick to mysteries with actual plot integrity!' },
          { label: 'Click the link twice to see if it’s shy', correct: false, feedback: 'Zero points—and Peluche revoked your cookie jar pass.' },
        ],
      },
      {
        id: 'mirror-image-hash',
        category: 'Twilight Zone · Mirror Image',
        prompt: 'In Twilight Zone’s "Mirror Image", Millicent Barnes meets an eerie impostor at a bus depot. Which cryptographic check exposes tampered look-alike files?',
        screw: 'mirror',
        options: [
          { label: 'A cryptographic hash checksum (SHA-256)', correct: true, feedback: 'Exact match! Impostor doppelgängers rejected at the door.' },
          { label: 'Steaming both lapels on medium heat', correct: false, feedback: 'Great for wool coats, useless against trojans.' },
          { label: 'Squinting dramatically under amber light', correct: false, feedback: 'High atmosphere, low cryptographic proof.' },
          { label: 'Renaming the file final_FINAL_v2.zip', correct: false, feedback: 'We have all been hurt by this filename before.' },
        ],
      },
    ],
  },
  {
    label: 'Tape Reel 04 · Midnight Seam',
    questions: [
      {
        id: 'data-mining-singer',
        category: 'Data Mining · Attic Loom Telemetry',
        prompt: 'Who wired a 1959 cast-iron Singer straight into the office VPN dashboard?',
        subDetail: 'Recent Searches: "flat-felled seam stress test" · "zero-day patch Tuesday" · "siamese cat treats bulk" · "lemon berry scone glaze"',
        options: [
          { label: 'Lisa & CSO Peluche on Midnight Shift', correct: true, feedback: 'Confirmed! Overlock stitches at 1,200 RPM with zero dropped packets.' },
          { label: 'Clippy the 1997 Paperclip', correct: false, feedback: 'It looks like he’s trying to thread a bobbin—and failing.' },
          { label: 'The Headless Horseman', correct: false, feedback: 'Can’t read the sewing gauge without eyes.' },
          { label: 'A Sleepy Spreadsheet Macro', correct: false, feedback: 'Macros are forbidden near the lemon-berry scones.' },
        ],
      },
      {
        id: 'doors-and-floors-closet',
        category: 'Doors & Floors · Haunted Blueprints',
        prompt: 'In "Doors & Floors" architectural suspense, why does Peluche refuse to enter a freshly painted hallway door without his flashlight?',
        screw: 'disemvoweled',
        options: [
          { label: 'He already scanned the blueprint and spotted an unpatched backdoor', correct: true, feedback: 'Correct! Never trust a mysterious door without an audit log.' },
          { label: 'He forgot where he hid his emergency scones', correct: false, feedback: 'Peluche prefers tuna treats to buttermilk crumbs.' },
          { label: 'He’s afraid of 241 + 3 ½ math', correct: false, feedback: 'Peluche practically invented 241 + 3 ½!' },
          { label: 'The doorknob clashes with his seal-point fur', correct: false, feedback: 'Fashionable cat, but security always comes first.' },
        ],
      },
      {
        id: 'undefusable-seam',
        category: 'The Fifth Dimension Loop',
        prompt: 'Whether hemming wool trousers or wiring the 1960s Defusal Console, what unbreakable Elisha Zone law triggers whenever you snip a thread?',
        screw: 'mirror',
        options: [
          { label: 'Confetti flies and Elisha remains undeniably The Bomb', correct: true, feedback: 'Law verified! You conquered the final Mirror Screw.' },
          { label: 'You immediately win $1,000 in imaginary butter', correct: false, feedback: 'Close—you win respect, not dairy.' },
          { label: 'The seam allowance shrinks from 241 to 12', correct: false, feedback: 'Never mess with canonical 241 + 3 ½!' },
          { label: 'Password123 becomes temporarily legal', correct: false, feedback: 'Not even in the Fifth Dimension.' },
        ],
      },
    ],
  },
];

export const YDKJ_QUESTIONS: YdkjQuestion[] = YDKJ_QUESTION_SETS[0].questions;

export const CAREER_OPENINGS = [
  {
    title: "Assistant to Elisha's Greatness",
    dept: 'Executive Office · Full-Time',
    summary: 'Must maintain composure during deadpan pep talks and respond to emergencies within 241 + 3 ½ seconds.',
  },
  {
    title: 'Understudy Scone Baker',
    dept: 'Crisis Mitigation & Bakery',
    summary: 'Responsible for brown-butter ratios, scone crumb integrity, and emergency brownie deployment.',
  },
  {
    title: 'Junior Seam-Ripper & Zero-Day Auditor',
    dept: 'Cyber Atelier',
    summary: 'Audit firewall seams for dropped stitches and enforce strict bans on Password123.',
  },
  {
    title: 'Feline Threat Intelligence Intern',
    dept: 'CSO Office (Reports to Peluche)',
    summary: 'Laser-dot telemetry monitoring, rotary hotline triage, and Siamese treat inventory.',
  },
];

export const TYPE_SCALE = [
  { name: 'Hero Display', token: 'TwyliteZone · clamp(44px, 5.5vw, 76px) / 1.02', font: 'display', size: 68, sample: "Elisha's the BOMB" },
  { name: 'Chapter H1', token: 'TwyliteZone · 48px / 1.08', font: 'display', size: 48, sample: 'Submitted for your approval' },
  { name: 'Section H2', token: 'TwyliteZone · 36px / 1.12', font: 'display', size: 36, sample: 'Stitching up security holes' },
  { name: 'Card Title H3', token: 'TwyliteZone · 26px / 1.2', font: 'display', size: 26, sample: 'Chief Security Officer: Peluche' },
  { name: 'Broadcast Pull Quote', token: 'TwyliteZone · 28px / 1.32', font: 'quote', size: 28, sample: '“You did great! (but not as good as Elisha!)”' },
  { name: 'Lead Body', token: 'DM Sans · 19px / 1.6', font: 'body', size: 19, sample: 'Half deeply nerdy, half endlessly creative, and 100% detail-oriented.' },
  { name: 'Standard Body', token: 'DM Sans · 16px / 1.65', font: 'body', size: 16, sample: 'Management attempted a de-escalation protocol in Q3. The response team was neutralized instantly by an unanswerable witty retort and a box of fresh scones.' },
  { name: 'Tabular Telemetry', token: 'JetBrains Mono · 13.5px · tabular-nums', font: 'mono', size: 14, sample: 'MEASUREMENT: 241 + 3.5 · CSO: PELUCHE · STATUS: UNDEFUSABLE' },
];
