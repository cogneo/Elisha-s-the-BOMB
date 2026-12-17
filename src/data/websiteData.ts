export interface ArtifactFrame {
  id: string;
  channel: string;
  src: string;
  kicker: string;
  title: string;
  incident: string;
  alt: string;
  accentHex: string;
}

export interface AnomalyPower {
  code: string;
  title: string;
  subtitle: string;
  description: string;
  evidence: string;
  finePrint: string;
  accentHex: string;
}

export interface BookEpisode {
  id: string;
  episodeNum: string;
  title: string;
  genre: string;
  portrait: 'serling' | 'bemis' | 'fedora' | 'masks';
  accentHex: string;
  cast: string[];
  synopsis: string;
  narration: string;
  twist: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  clearance: string;
}

export interface BingoCell {
  id: string;
  clue: string;
  prompt: string;
  options: string[];
  answerIndex: number;
  stampLabel: string;
}

export interface LegalDoc {
  id: 'privacy' | 'disclaimer' | 'terms';
  title: string;
  code: string;
  clauses: string[];
}

export const ARTIFACT_GALLERY: ArtifactFrame[] = [
  {
    id: 'twilight-atelier',
    channel: 'CH 01',
    src: '/src/assets/images/hero_twilight_atelier_1797471489645.jpg',
    kicker: 'Cyber Atelier · Incident 01',
    title: 'Midnight Firewall Tailoring',
    incident: 'Subject spotted reinforcing an enterprise perimeter on a cast-iron Singer while patching three zero-days before midnight.',
    alt: 'Vintage black sewing machine beside an illuminated blue silk drape and monochrome CRT terminal under a brass desk lamp',
    accentHex: '#3478C6',
  },
  {
    id: 'siamese-cso',
    channel: 'CH 02',
    src: '/src/assets/images/hero_siamese_cso_1797471488291.jpg',
    kicker: 'CSO Briefing · Incident 02',
    title: 'Peluche Holds the Hotline',
    incident: 'Chief Security Officer Peluche ("teddy bear" in Spanish) intercepted twelve suspicious links before anyone touched the rotary phone.',
    alt: 'Seal-point Siamese cat sitting alertly on a walnut desk beside a vintage rotary phone and leather-bound books',
    accentHex: '#D9A72E',
  },
  {
    id: 'sewing-cyber',
    channel: 'CH 03',
    src: '/src/assets/images/hero_sewing_cyber_1797471488233.jpg',
    kicker: 'Calibration 241 + 3 ½ · Incident 03',
    title: 'The Four-Thread Swatch Matrix',
    incident: 'Evidence recovered from the cutting table: Sheffield shears, tailor chalk, hardware security keys, and exact 241 + 3 ½ seam tolerances.',
    alt: 'Overhead composition of blue, green, red, and yellow fabrics next to tailor shears and a metal security token on black slate',
    accentHex: '#2A9262',
  },
  {
    id: 'bakery-scones',
    channel: 'CH 04',
    src: '/src/assets/images/hero_bakery_scones_1797471489706.jpg',
    kicker: 'De-escalation Supply · Incident 04',
    title: 'Operation Warm Scone',
    incident: 'Healthy homemade buttermilk scones and dark chocolate brownies materialized in the breakroom, instantly halting a Q3 panic spiral.',
    alt: 'Freshly baked scones and dark chocolate brownies on stoneware beside an open hardcover book and reading glasses',
    accentHex: '#D9A72E',
  },
  {
    id: 'ydkj-studio',
    channel: 'CH 05',
    src: '/src/assets/images/hero_ydkj_studio_1797471489621.jpg',
    kicker: 'Broadcast Stage · Incident 05',
    title: 'Studio 1959 Trivia Ambush',
    incident: 'Visitors who boasted "Password123 is fine" were immediately roasted beneath a single amber spotlight.',
    alt: 'Vintage broadcast ribbon microphone on a dark podium under a dramatic yellow spotlight',
    accentHex: '#CE3E4A',
  },
  {
    id: 'twilight-library',
    channel: 'CH 06',
    src: '/src/assets/images/hero_twilight_library_1797471489849.jpg',
    kicker: 'Fifth Dimension Library · Incident 06',
    title: 'Time Enough at Last',
    incident: 'An entire reading list across every genre devoured without breaking a single pair of spectacles or dropping a crimson silk stitch.',
    alt: 'Dark oak library desk with a glowing brass clock, open manuscript, and a spool of red thread in dramatic beam light',
    accentHex: '#3478C6',
  },
];

export const ANOMALY_POWERS: AnomalyPower[] = [
  {
    code: 'CASE 01 · BAKERY TELEPORTATION',
    title: 'Precision Baked-Good Distribution',
    subtitle: 'Healthy homemade scones, muffins, breads & brownies',
    description: 'Baffled researchers confirm warm trays of homemade scones and brownies materialize precisely when morale drops below 40%. Fuel intake appears to be 100% confidence and fresh crumbs.',
    evidence: '375°F Breakroom Telemetry · Zero Store-Bought Shortcuts',
    finePrint: 'Guaranteed to be The Bomb.',
    accentHex: '#D9A72E',
  },
  {
    code: 'CASE 02 · ATELIER CYBER DEFENSE',
    title: 'Stitching Security Holes at 241 + 3 ½',
    subtitle: 'Bespoke garment tailoring meets zero-day defense',
    description: 'Whether drafting a custom garment pattern or auditing firewall seams, Elisha holds a 0.00 mm tolerance. Bad code and sketchy links encounter an impossibly short fuse.',
    evidence: 'Seam Allowance: 241 + 3 ½ · Password123 Blocked: 100%',
    finePrint: 'Guaranteed to be The Bomb.',
    accentHex: '#2A9262',
  },
  {
    code: 'CASE 03 · STRATEGIC SARCASM',
    title: 'Lethal Pep Talks & Morale Elevation',
    subtitle: 'Unanswerable witty retorts + genuine encouragement',
    description: 'Capable of delivering a deadpan You Don’t Know Jack roast and an inspiring pep talk in the exact same breath—leaving projects organized down to the finest list and plan.',
    evidence: 'Q3 De-escalation Protocol · Resolved in Under 4 Minutes',
    finePrint: 'Guaranteed to be The Bomb.',
    accentHex: '#3478C6',
  },
  {
    code: 'CASE 04 · FELINE OVERSIGHT',
    title: 'Unblinking Siamese Perimeter Guard',
    subtitle: 'Co-managed with Chief Security Officer Peluche',
    description: 'Every deployment, thread snip, and literary selection passes across the desk of Peluche, whose sapphire-blue glare detects social engineering before the email even loads.',
    evidence: 'CSO Clearance: Peluche · Treat Balance Verified',
    finePrint: 'Guaranteed to be The Bomb.',
    accentHex: '#CE3E4A',
  },
];

export const BOOK_EPISODES: BookEpisode[] = [
  {
    id: 'midnight-ledger',
    episodeNum: 'EPISODE 01 · LITERARY MYSTERY',
    title: 'The Midnight Ledger of 241 + 3 ½',
    genre: 'Classic Detective Fiction · Twilight Zone Twist',
    portrait: 'serling',
    accentHex: '#3478C6',
    cast: ['Brian Lee (Archivist)', 'Don (Grandfather)', 'Lisa (Cipher Expert)', 'Landon (Courier)'],
    synopsis: 'When systems archivist Brian Lee inherits an unindexed 1959 pocket ledger from his grandfather Don, he discovers every page is bound with emerald silk thread spaced at exactly 241 + 3 ½.',
    narration: 'Submitted for your approval: a book whose final chapter is already stitched shut—waiting for someone sharp enough to read between the seams.',
    twist: 'With help from Lisa and young Landon, Brian realizes the book isn’t predicting office outages at all—it is Elisha’s master grocery, sewing, and security checklist from next Tuesday.',
  },
  {
    id: 'time-enough-backups',
    episodeNum: 'EPISODE 02 · FIFTH DIMENSION SCI-FI',
    title: 'Time Enough at Last (If Backups Hold)',
    genre: 'Speculative Fiction · Cyber Noir',
    portrait: 'bemis',
    accentHex: '#D9A72E',
    cast: ['Henry Bemis (Reader)', 'James (Vault Keeper)', 'Elisha (Architect)', 'Peluche (Observer)'],
    synopsis: 'A voracious reader locks himself inside a quiet bank vault with mountains of novels from every genre—historical, sci-fi, culinary, and textile manuals—only to drop his reading glasses.',
    narration: 'In a normal dimension, the story ends in shattered lenses. In the Elisha Zone, someone packed a spare pair, encrypted backups, and three lemon-berry scones.',
    twist: 'Vault keeper James opens the door to find Elisha has already cataloged the library by Dewey decimal, mended the reading armchair, and restored the backup tape.',
  },
  {
    id: 'siamese-parlor',
    episodeNum: 'EPISODE 03 · GOTHIC THRILLER',
    title: 'The One-Eyed Cipher & The Siamese Sentinel',
    genre: 'Gothic Literature · Doors & Floors Mystery',
    portrait: 'fedora',
    accentHex: '#CE3E4A',
    cast: ['Peluche (CSO)', 'Brian Lee (Investigator)', 'Lisa (Designer)', 'Mysterious Caller'],
    synopsis: 'Inspired by classic Poe tension and architectural "Doors & Floors" mysteries, an odd ticking echoes behind a newly wallpapered hallway panel inside a historic brownstone.',
    narration: 'Consider, if you will, a suspicious sound behind oak paneling—and a Siamese cat who refuses to blink until the truth comes out.',
    twist: 'No ghostly secret after all: just an automated serger machine finishing a couture jacket ahead of schedule while Peluche inspects the baseboards.',
  },
];

export const BINGO_CARD_SETS: { label: string; cells: BingoCell[] }[] = [
  {
    label: 'Card 01 · Elisha Zone Classics',
    cells: [
      {
        id: 'cso-name',
        clue: 'CSO Name',
        prompt: 'What is the name of Elisha’s Siamese cat and Chief Security Officer?',
        options: ['Mayonnaise', 'Peluche', 'Pluto'],
        answerIndex: 1,
        stampLabel: 'Peluche (CSO)',
      },
      {
        id: 'seam-spec',
        clue: '241 + 3 ½',
        prompt: 'Which exact measurement appears in Elisha’s sewing and puzzle lore?',
        options: ['241 + 3 ½', '404 + 9 ¾', '1959 + 1'],
        answerIndex: 0,
        stampLabel: '241 + 3 ½',
      },
      {
        id: 'banned-pw',
        clue: 'Password Ban',
        prompt: 'Which terrible password earns an instant roast in the Elisha Zone?',
        options: ['Password123', 'SconeButter99', 'OverlockStitch!'],
        answerIndex: 0,
        stampLabel: 'No Password123',
      },
      {
        id: 'spanish-meaning',
        clue: 'Cat Translation',
        prompt: 'What does "Peluche" mean in Spanish?',
        options: ['Secret Agent', 'Teddy Bear', 'Shadow Stitch'],
        answerIndex: 1,
        stampLabel: 'Teddy Bear',
      },
      {
        id: 'free-space',
        clue: 'Free Space · E',
        prompt: 'Official status of Elisha across all corporate parody legal documents:',
        options: ['Moderately Good', 'Undeniably The Bomb', 'Under Review'],
        answerIndex: 1,
        stampLabel: 'The Bomb',
      },
      {
        id: 'bakery-weapon',
        clue: 'Q3 Weapon',
        prompt: 'Which baked good neutralized management’s Q3 de-escalation team?',
        options: ['Store-bought donuts', 'Homemade scones', 'Rice cakes'],
        answerIndex: 1,
        stampLabel: 'Warm Scones',
      },
      {
        id: 'reading-genre',
        clue: 'Reading List',
        prompt: 'What is Elisha’s favorite reading genre?',
        options: ['Only Manuals', 'Everything', '19th-Century Tax Law'],
        answerIndex: 1,
        stampLabel: 'Reads Everything',
      },
      {
        id: 'family-game',
        clue: 'Trivia Roots',
        prompt: 'Which bait-and-switch trivia game inspired the Studio 1959 rounds?',
        options: ["You Don't Know Jack", 'Jeopardy! 1984', 'Minesweeper'],
        answerIndex: 0,
        stampLabel: 'YDKJ Energy',
      },
      {
        id: 'sabotage-word',
        clue: 'Loom History',
        prompt: 'Throwing wooden sabots into 19th-century textile looms gave us what word?',
        options: ['Basting', 'Sabotage', 'Smishing'],
        answerIndex: 1,
        stampLabel: 'Sabotage',
      },
    ],
  },
  {
    label: 'Card 02 · Cyber & Couture',
    cells: [
      {
        id: 'cat-passkey',
        clue: 'Feline Key',
        prompt: 'Which four-letter word unlocks Peluche’s Password Screw in Mashups?',
        options: ['WOOF', 'MEOW', 'SCON'],
        answerIndex: 1,
        stampLabel: 'MEOW',
      },
      {
        id: 'atelier-shear',
        clue: 'Sawtooth Cut',
        prompt: 'Which jagged scissors keep woven fabric edges from unraveling?',
        options: ['Pinking shears', 'Bolt cutters', 'Butter knives'],
        answerIndex: 0,
        stampLabel: 'Pinking Shears',
      },
      {
        id: 'oven-temp',
        clue: 'Bakery Spec',
        prompt: 'At what temperature does the Bomb-Ass Bakery dispatch emergency scones?',
        options: ['98.6°F', '375°F', '1,959°F'],
        answerIndex: 1,
        stampLabel: '375°F',
      },
      {
        id: 'sms-phish',
        clue: 'Text Trap',
        prompt: 'What do security pros call phishing attacks sent over SMS text messages?',
        options: ['Smishing', 'Basting', 'Quilting'],
        answerIndex: 0,
        stampLabel: 'Smishing',
      },
      {
        id: 'free-space',
        clue: 'Free Space · E',
        prompt: 'How many sewing threads on the Defusal Console can actually disarm Elisha?',
        options: ['0 of 4', 'Just the red one', 'All 4'],
        answerIndex: 0,
        stampLabel: 'Undefusable',
      },
      {
        id: 'french-seam',
        clue: 'Clean Finish',
        prompt: 'Which double-stitched couture seam hides raw edges completely inside?',
        options: ['French seam', 'Backdoor', 'Clickjack'],
        answerIndex: 0,
        stampLabel: 'French Seam',
      },
      {
        id: 'siamese-breed',
        clue: 'CSO Breed',
        prompt: 'What breed is Chief Security Officer Peluche?',
        options: ['Seal-point Siamese', 'Tabby Retriever', 'Wirehaired Bulldog'],
        answerIndex: 0,
        stampLabel: 'Siamese CSO',
      },
      {
        id: 'metric-name',
        clue: 'Investor Stat',
        prompt: 'What is the quarterly corporate ledger in Section 06 called?',
        options: ['ROI(E)', 'FIFO(S)', 'DIY(99)'],
        answerIndex: 0,
        stampLabel: 'ROI(E)',
      },
      {
        id: 'archivist-name',
        clue: 'Episode Cast',
        prompt: 'Which archivist inherits Grandpa Don’s emerald-stitched ledger in Episode 01?',
        options: ['Brian Lee', 'Henry Jekyll', 'Inspector Clouseau'],
        answerIndex: 0,
        stampLabel: 'Brian Lee',
      },
    ],
  },
  {
    label: 'Card 03 · Fifth Dimension',
    cells: [
      {
        id: 'serling-year',
        clue: 'Studio Era',
        prompt: 'Which iconic television debut year anchors The Elisha Zone’s monochrome aesthetic?',
        options: ['1959', '1999', '1811'],
        answerIndex: 0,
        stampLabel: 'Studio 1959',
      },
      {
        id: 'bemis-glasses',
        clue: 'Vault Mishap',
        prompt: 'In "Time Enough at Last", what precious item does Henry Bemis always risk breaking?',
        options: ['Reading glasses', 'Sewing bobbins', 'Scone tins'],
        answerIndex: 0,
        stampLabel: 'Spare Glasses',
      },
      {
        id: 'screw-disemvowel',
        clue: 'YDKJ Screw',
        prompt: 'What happens to answer buttons when the Disemvoweled Screw triggers?',
        options: ['All vowels vanish', 'Buttons spin upside down', 'Fonts turn neon pink'],
        answerIndex: 0,
        stampLabel: 'N Vwls',
      },
      {
        id: 'vault-code',
        clue: 'Christmas Key',
        prompt: 'Which three-digit passkey opens Elisha’s Confidential Christmas Vault?',
        options: ['241', '007', '404'],
        answerIndex: 0,
        stampLabel: 'Passkey 241',
      },
      {
        id: 'free-space',
        clue: 'Free Space · E',
        prompt: 'Every Studio 1959 scoreboard legally concludes with what verdict?',
        options: ['"You did great! (but not as good as Elisha!)"', '"Try again next quarter."', '"Password expired."'],
        answerIndex: 0,
        stampLabel: 'Elisha Wins',
      },
      {
        id: 'doors-floors',
        clue: 'Book Motif',
        prompt: 'Which architectural theme shows up in Elisha’s mystery book shelf?',
        options: ['Doors & Floors', 'Pipes & Elevators', 'Tunnels & Moats'],
        answerIndex: 0,
        stampLabel: 'Doors & Floors',
      },
      {
        id: 'serger-tool',
        clue: 'Fast Stitch',
        prompt: 'Which machine trims raw fabric edges and overlocks seams in one pass?',
        options: ['Serger', 'Keylogger', 'Router'],
        answerIndex: 0,
        stampLabel: 'Serger',
      },
      {
        id: 'career-verdict',
        clue: 'HR Reality',
        prompt: 'What happens when anyone applies for a job in Elisha’s Org Chart?',
        options: ['Capacity maxed out by Elisha', 'Scheduled for 4 rounds', 'Asked for Python fizzbuzz'],
        answerIndex: 0,
        stampLabel: 'Maxed Out',
      },
      {
        id: 'poe-cat',
        clue: 'Literary Cat',
        prompt: 'What is the name of Edgar Allan Poe’s famous black cat in Elisha’s quiz lore?',
        options: ['Pluto', 'Garfield', 'Cheshire'],
        answerIndex: 0,
        stampLabel: 'Pluto',
      },
    ],
  },
  {
    label: 'Card 04 · Bakery & Defense',
    cells: [
      {
        id: 'zero-day-def',
        clue: 'Threat Intel',
        prompt: 'What do defenders call a vulnerability exploited before any patch exists?',
        options: ['Zero-Day', 'French Seam', 'Half-Hem'],
        answerIndex: 0,
        stampLabel: 'Zero-Day',
      },
      {
        id: 'bias-angle',
        clue: 'Drafting Angle',
        prompt: 'At what angle to the woven grain is fabric cut "on the bias"?',
        options: ['45 degrees', '90 degrees', '180 degrees'],
        answerIndex: 0,
        stampLabel: '45° Bias',
      },
      {
        id: 'hotline-phone',
        clue: 'Desk Hardware',
        prompt: 'Which retro device sits next to Peluche on the CSO hotline desk?',
        options: ['Vintage rotary phone', 'Fax machine', 'Walkie-talkie'],
        answerIndex: 0,
        stampLabel: 'Rotary Hotline',
      },
      {
        id: 'scone-flavor',
        clue: 'Console Reward',
        prompt: 'Which pastry flavor is promised in the HR rejection modal?',
        options: ['Lemon-berry scone', 'Celery tart', 'Cardboard biscotti'],
        answerIndex: 0,
        stampLabel: 'Lemon-Berry',
      },
      {
        id: 'free-space',
        clue: 'Free Space · E',
        prompt: 'Who sits at the very top of the Executive Org Chart above every department?',
        options: ['Elisha ("The Bomb")', 'Anonymous Committee', 'The Breakroom Toaster'],
        answerIndex: 0,
        stampLabel: 'Chair · Elisha',
      },
      {
        id: 'basting-use',
        clue: 'Sewing Prep',
        prompt: 'What are temporary long running stitches used to hold fabric before final seams?',
        options: ['Basting', 'Spoofing', 'Brute-forcing'],
        answerIndex: 0,
        stampLabel: 'Basting',
      },
      {
        id: 'sha-check',
        clue: 'Integrity Lock',
        prompt: 'What cryptographic fingerprint proves two files are identical twins?',
        options: ['SHA-256 hash', 'Chalk line', 'Thimble press'],
        answerIndex: 0,
        stampLabel: 'SHA-256',
      },
      {
        id: 'voice-phish',
        clue: 'Phone Scam',
        prompt: 'Social-engineering scams carried out over phone calls are known as:',
        options: ['Vishing', 'Overlocking', 'Darning'],
        answerIndex: 0,
        stampLabel: 'No Vishing',
      },
      {
        id: 'brian-stamp',
        clue: 'Vault Sign-Off',
        prompt: 'Whose final stamp is pending on Elisha’s Confidential Christmas Surprise?',
        options: ['Brian', 'Dracula', 'Henry Bemis'],
        answerIndex: 0,
        stampLabel: "Brian's Stamp",
      },
    ],
  },
];

export const BINGO_CELLS: BingoCell[] = BINGO_CARD_SETS[0].cells;

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'defuse-q3',
    question: 'Has anyone attempted to defuse Elisha?',
    answer: 'Management attempted a de-escalation protocol in Q3. The response team was neutralized instantly by an unanswerable witty retort and a box of fresh homemade scones.',
    clearance: 'INCIDENT REPORT #003',
  },
  {
    id: 'peluche-authority',
    question: 'Does Peluche actually hold Chief Security Officer signing authority?',
    answer: 'Yes. Peluche ("teddy bear" in Spanish) conducts midnight cursor patrols, rejects weak passwords with a single slow blink, and requires treat reconciliation before any major release.',
    clearance: 'GOVERNANCE CHARTER §4',
  },
  {
    id: 'seam-meaning',
    question: 'Why does 241 + 3 ½ keep appearing in the firewall logs and sewing patterns?',
    answer: 'It is the canonical atelier calibration mark—bridging precision dressmaking seam allowances with zero-tolerance network hardening. Never round it to 244.',
    clearance: 'ATELIER SPEC 241+3.5',
  },
  {
    id: 'raise-vault',
    question: 'What is inside the Private Executive / Christmas Vault?',
    answer: 'A confidential friends-and-family appreciation file pending Brian’s final stamp. No numbers are displayed—just confetti and undeniable recognition.',
    clearance: 'CLEARANCE: ELISHA / BRIAN',
  },
];

export const LEGAL_DOCUMENTS: LegalDoc[] = [
  {
    id: 'terms',
    title: 'Terms & Conditions',
    code: 'DOC 01 · BINDING DECREE',
    clauses: [
      'By loading this domain, clicking any primary accent swatch, or breathing near a warm tray of homemade scones, the visitor enters an irrevocable acknowledgment that Elisha is legally, mathematically, and undeniably the bomb.',
      'All attempts to cut a sewing thread to defuse Elisha violate Elisha Zone physics and automatically convert into celebratory confetti.',
      'Any visitor caught using Password123 forfeits their right to lemon-berry scones until CSO Peluche lifts the probation.',
    ],
  },
  {
    id: 'privacy',
    title: 'Privacy Policy',
    code: 'DOC 02 · CSO PELUCHE AUDIT',
    clauses: [
      'We do not mine your browser history—unless you accidentally wander into a Studio 1959 Data Mining trivia round, in which case Henry Bemis’s spectacles will be blamed.',
      'All cursor telemetry when "Peluche CSO Patrol" is enabled remains strictly inside your browser session and is inspected exclusively by one seal-point Siamese cat.',
      'Confidential Christmas surprise notes contain zero numbers and zero external trackers.',
    ],
  },
  {
    id: 'disclaimer',
    title: 'Hazard Disclaimer',
    code: 'DOC 03 · PROXIMITY PROTOCOL',
    clauses: [
      'Proximity to excessive competence, precision tailoring (241 + 3 ½), and deadpan Rod Serling narration may cause sudden awe, spontaneous applause, or an urgent desire to bake brownies.',
      'Every trivia scoreboard—regardless of how brilliantly you perform—is legally required to conclude with: "You did great! (but not as good as Elisha!)"',
    ],
  },
];
