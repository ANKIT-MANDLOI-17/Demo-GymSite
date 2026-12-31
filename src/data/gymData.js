export const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'programs', label: 'Programs' },
  { id: 'trainers', label: 'Trainers' },
  { id: 'membership', label: 'Membership' },
  { id: 'contact', label: 'Contact' },
];

export const CLUB_INFO = {
  name: 'Halden',
  fullName: 'Halden Athletic Club',
  addressLine1: '418 N Halsted St',
  addressLine2: 'West Loop, Chicago, IL 60642',
  phone: '(312) 555-0194',
  email: 'hello@haldenclub.example',
  hours: [
    { days: 'Monday – Friday', time: '05:00 – 22:30' },
    { days: 'Saturday', time: '06:00 – 20:00' },
    { days: 'Sunday', time: '07:00 – 19:00' },
  ],
  socials: [
    { name: 'Instagram', handle: '@haldenclub', href: 'https://instagram.com' },
    { name: 'YouTube', handle: 'Halden Training', href: 'https://youtube.com' },
    { name: 'Strava', handle: 'Halden Run & Row', href: 'https://strava.com' },
    { name: 'LinkedIn', handle: 'Halden Athletic', href: 'https://linkedin.com' },
  ],
};

export const HERO_FACTS = [
  { label: 'Hours', value: '05:00 – 22:30 daily' },
  { label: 'Floorplate', value: '24,000 sq ft loft' },
  { label: 'Terms', value: 'Month-to-month' },
];

export const ABOUT_PILLARS = [
  {
    title: 'Calibrated steel',
    detail: 'Twelve oak-and-rubber lifting bays with competition steel bars and calibrated kilogram plates.',
  },
  {
    title: 'Daylight hall',
    detail: 'North-facing industrial windows, filtered fresh air turnover, and calm acoustic ceilings.',
  },
  {
    title: 'Capped capacity',
    detail: 'Floor occupancy is held at 64 members per hour so racks and lanes stay open when you arrive.',
  },
];

export const PROGRAMS = [
  {
    id: 'strength',
    name: 'Strength Training',
    image: '/images/prog-strength.jpg',
    alt: 'Athlete performing a controlled barbell back squat inside a black steel power rack in natural morning light',
    duration: '60 min',
    cadence: '4 blocks / week',
    intensity: 'High force',
    lead: 'Marcus Hale',
    summary:
      'Structured barbell progressions anchored around the squat, hinge, press, and pull. Every member follows a written twelve-week mesocycle rather than random daily workouts.',
    focus: ['Progressive overload tracking', 'Olympic & powerlifting mechanics', 'Dedicated spotting & video review'],
  },
  {
    id: 'personal',
    name: 'Personal Training',
    image: '/images/prog-personal.jpg',
    alt: 'Coach guiding a focused member through a kettlebell hinge correction in a sunlit concrete studio',
    duration: '60 min',
    cadence: '1–4 sessions / week',
    intensity: 'Tailored',
    lead: 'Elena Lindqvist',
    summary:
      'Private one-on-one coaching shaped around your movement screen, injury history, work schedule, and measurable strength targets. Every session is logged and adjusted weekly.',
    focus: ['Full movement & joint screening', 'Custom nutrition alignment', 'Direct coach messaging between sessions'],
  },
  {
    id: 'hiit',
    name: 'HIIT Conditioning',
    image: '/images/prog-hiit.jpg',
    alt: 'Athlete pushing a loaded matte-black prowler sled across a deep cobalt-blue indoor turf lane',
    duration: '45 min',
    cadence: 'Daily intervals',
    intensity: 'Threshold',
    lead: 'Daniel Brooks',
    summary:
      'Short, high-output energy system blocks combining weighted prowler sleds, air bikes, skiergs, and loaded carries on our thirty-meter cobalt sprint turf.',
    focus: ['Heart-rate zone pacing', 'Sled, turf & ergometer intervals', 'Built-in active recovery protocols'],
  },
  {
    id: 'functional',
    name: 'Functional Fitness',
    image: '/images/prog-functional.jpg',
    alt: 'Athlete working on wooden gymnastic rings suspended from a minimalist steel rig in an airy concrete room',
    duration: '55 min',
    cadence: '6 days / week',
    intensity: 'Moderate–High',
    lead: 'Daniel Brooks',
    summary:
      'Rings, kettlebells, rotational core stability, and multi-planar locomotion built to keep joints resilient and athletic output sharp well outside the gym walls.',
    focus: ['Shoulder & hip mobility work', 'Unilateral balance & ring control', 'Carry & odd-object strength'],
  },
  {
    id: 'cardio',
    name: 'Cardio Training',
    image: '/images/prog-cardio.jpg',
    alt: 'Row of matte-black indoor rowing ergometers aligned against a sunlit board-formed concrete wall',
    duration: '45–60 min',
    cadence: 'Zone 2 & VO2',
    intensity: 'Steady–Peak',
    lead: 'Elena Lindqvist',
    summary:
      'Purpose-built aerobic engine development using Concept2 rowers, curved treadmills, and watt-monitored bikes — pairing calm Zone 2 base work with sharp anaerobic intervals.',
    focus: ['Lactate-threshold benchmarking', 'Efficient rowing & running gait', 'Measurable pace progression'],
  },
  {
    id: 'weightloss',
    name: 'Weight Loss',
    image: '/images/prog-weightloss.jpg',
    alt: 'Focused female athlete training with heavy matte-black dumbbells in a clean minimalist concrete training bay',
    duration: '50 min',
    cadence: '3–5 sessions / week',
    intensity: 'Sustainable',
    lead: 'Nina Morales',
    summary:
      'Evidence-based body recomposition combining resistance training to protect lean muscle, realistic protein and calorie guidance, and weekly accountability check-ins without crash diets.',
    focus: ['DEXA-style progress reviews', 'Sustainable habit architecture', 'Strength-first metabolic blocks'],
  },
];

export const WHY_ADVANTAGES = [
  {
    title: 'Accredited coaching floor',
    description:
      'Every coach holds a recognized strength degree or CSCS credential and coaches on the floor full time — never part-time class instructors.',
  },
  {
    title: 'Commercial competition steel',
    description:
      'No cable-machine mazes or worn upholstery. We invest in calibrated plates, knurled steel bars, solid racks, and maintained ergometers.',
  },
  {
    title: 'Individualized training blocks',
    description:
      'Your program reflects your baseline strength, sleep, and training age. Progressions are written in four-week blocks you can actually track.',
  },
  {
    title: 'Flexible membership terms',
    description:
      'Stay because the training works, not because a contract traps you. Pause for travel or cancel with a single thirty-day notice.',
  },
  {
    title: 'Quiet, focused community',
    description:
      'Tripods stay in the locker room. Members rack their plates, share platforms cleanly, and treat morning training with mutual respect.',
  },
  {
    title: 'Spotless air and upkeep',
    description:
      'Hospital-grade air filtration, daily rubber sanitization, chalk traps on every bay, and calibrated equipment inspected every Sunday.',
  },
];

export const CLUB_METRICS = [
  { value: 24000, suffix: ' sq ft', label: 'Daylight training floorplate' },
  { value: 18, suffix: '', label: 'Full-time strength coaches' },
  { value: 64, suffix: ' max', label: 'Members capped per hour' },
];

export const TRAINERS = [
  {
    id: 'marcus-hale',
    name: 'Marcus Hale',
    firstName: 'Marcus',
    role: 'Head Strength Coach',
    specialty: 'Barbell Strength & Powerlifting',
    image: 'https://images.pexels.com/photos/7449403/pexels-photo-7449403.jpeg?auto=compress&cs=tinysrgb&w=900',
    alt: 'Studio portrait of Marcus Hale, Head Strength Coach at Halden Athletic Club',
    bio: 'Former collegiate track thrower with 12 years coaching busy professionals to pain-free personal records across the core lifts.',
    credentials: ['CSCS (NSCA)', 'USA Weightlifting Level 2', 'B.S. Kinesiology'],
    philosophy:
      'Most people do not need more intensity. They need better mechanics, disciplined rest periods, and the patience to add two kilos every few weeks.',
    availability: 'Mon – Fri, 06:00 – 14:00',
  },
  {
    id: 'elena-lindqvist',
    name: 'Elena Lindqvist',
    firstName: 'Elena',
    role: 'Performance Director',
    specialty: 'Aerobic Engine & Personal Training',
    image: 'https://images.pexels.com/photos/15549976/pexels-photo-15549976/free-photo-of-woman-in-gym.jpeg?auto=compress&cs=tinysrgb&w=900',
    alt: 'Studio portrait of Elena Lindqvist, Performance Director at Halden Athletic Club',
    bio: 'M.Sc. in Exercise Physiology specializing in hybrid endurance, post-rehab strength rebuilding, and structured executive coaching.',
    credentials: ['M.Sc. Exercise Physiology', 'EXOS Performance Specialist', 'FRC Mobility'],
    philosophy:
      'Longevity is a training outcome. We build heart-rate capacity and tendon resilience together so you perform as clearly at sixty as you do at thirty.',
    availability: 'Tue – Sat, 07:00 – 16:00',
  },
  {
    id: 'daniel-brooks',
    name: 'Daniel Brooks',
    firstName: 'Daniel',
    role: 'Conditioning & Mobility Lead',
    specialty: 'HIIT Turf & Functional Rings',
    image: 'https://images.pexels.com/photos/17607244/pexels-photo-17607244/free-photo-of-young-athletic-man-in-a-black-tank-top.jpeg?auto=compress&cs=tinysrgb&w=900',
    alt: 'Studio portrait of Daniel Brooks, Conditioning and Mobility Lead at Halden Athletic Club',
    bio: 'Designs Halden’s conditioning blocks, blending gymnastic ring strength, sled mechanics, and joint-friendly interval architecture.',
    credentials: ['CSCS (NSCA)', 'GymnasticBodies Certified', 'Precision Nutrition L1'],
    philosophy:
      'Breath control under load separates conditioning from exhaustion. Every interval has a pace target and a clear physiological purpose.',
    availability: 'Mon – Fri, 12:00 – 20:00',
  },
  {
    id: 'nina-morales',
    name: 'Nina Morales',
    firstName: 'Nina',
    role: 'Recomposition Coach',
    specialty: 'Weight Loss & Habit Architecture',
    image: 'https://images.pexels.com/photos/31500884/pexels-photo-31500884/free-photo-of-young-woman-resting-after-intense-workout.jpeg?auto=compress&cs=tinysrgb&w=900',
    alt: 'Studio portrait of Nina Morales, Recomposition Coach at Halden Athletic Club',
    bio: 'Helps members achieve lasting body composition changes through resistance-first planning, realistic nutrition, and steady accountability.',
    credentials: ['Precision Nutrition L2', 'ACSM Certified Trainer', 'Pre/Postnatal Specialist'],
    philosophy:
      'Strict twelve-week purges always rebound. Build a strength routine and meal rhythm you would gladly repeat next October.',
    availability: 'Mon – Sat, 06:30 – 15:00',
  },
];

export const MEMBERSHIP_PLANS = [
  {
    id: 'basic',
    name: 'Basic',
    monthlyPrice: 95,
    annualPrice: 79,
    summary: 'Full access to the strength floor, sprint turf, and cardio deck with no long-term lock-in.',
    recommended: false,
    features: [
      'Open gym access across all operating hours',
      'Calibrated racks, turf lane & cardio deck',
      'Initial 30-minute equipment orientation',
      'Digital workout logbook access',
      'Locker rooms, towel service & sauna',
    ],
    cta: 'Select Basic',
  },
  {
    id: 'pro',
    name: 'Pro',
    monthlyPrice: 165,
    annualPrice: 139,
    summary: 'Our flagship club tier pairing unlimited coach-led small-group blocks with quarterly assessments.',
    recommended: true,
    features: [
      'Everything included in Basic membership',
      'Unlimited Strength, HIIT & Functional sessions',
      'Written 12-week progressive training block',
      'Quarterly movement & strength benchmark test',
      'Two monthly guest passes for training partners',
    ],
    cta: 'Select Pro',
  },
  {
    id: 'elite',
    name: 'Elite',
    monthlyPrice: 280,
    annualPrice: 235,
    summary: 'Dedicated coaching partnership with weekly private sessions, recovery suite priority, and nutrition planning.',
    recommended: false,
    features: [
      'Everything included in Pro membership',
      'Four 1-on-1 Personal Training sessions monthly',
      'Individualized nutrition & recovery blueprint',
      'Dedicated private locker & laundry service',
      'Direct coach messaging & weekly check-ins',
    ],
    cta: 'Select Elite',
  },
];

export const TESTIMONIALS = [
  {
    id: 'hannah-okafor',
    quote:
      'I spent six years jumping between crowded commercial gyms where waiting twenty minutes for a squat rack killed every morning session. At Halden, I walk in at 6:15, grab a daylight platform, follow my block, and leave feeling sharper than when I arrived.',
    name: 'Hannah Okafor',
    detail: 'Architect · Member for 2 years',
    program: 'Strength Training',
  },
  {
    id: 'david-lindholm',
    quote:
      'Marcus rebuilt my deadlift after a stubborn lower-back setback without pushing ego numbers. Eighteen months in, I am stronger at forty-three than I was in college, and my schedule has never been busier.',
    name: 'David Lindholm',
    detail: 'Operations Director · Member for 18 months',
    program: 'Personal Training',
  },
  {
    id: 'priya-nair',
    quote:
      'What won me over was the quiet focus. No blaring club playlists, no tripod filming in the aisle, just clean steel and coaches who actually watch your reps and tell you how to make them safer.',
    name: 'Priya Nair',
    detail: 'Product Designer · Member for 14 months',
    program: 'HIIT Conditioning',
  },
  {
    id: 'tomasz-kowalski',
    quote:
      'Nina stripped away every extreme diet rule I had tried and got me lifting four days a week with simple protein targets. I dropped twenty-two pounds over seven months and actually kept my energy through every winter sprint.',
    name: 'Tomasz Kowalski',
    detail: 'Civil Engineer · Member for 11 months',
    program: 'Weight Loss',
  },
];

export const INTEREST_OPTIONS = [
  'Trial Pass (7-Day Introduction)',
  'Basic Membership',
  'Pro Membership',
  'Elite Membership',
  'Strength Training',
  'Personal Training',
  'HIIT Conditioning',
  'Functional Fitness',
  'Cardio Training',
  'Weight Loss',
];
