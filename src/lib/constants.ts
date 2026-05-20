export const NAV_LINKS = [
  { label: "Programs", href: "#programs" },
  { label: "Schedule", href: "#schedule" },
  { label: "Beginners", href: "#beginners" },
  { label: "Pricing", href: "#pricing" },
  { label: "Trainers", href: "#trainers" },
  { label: "Contact", href: "#contact" },
];

export const PROGRAMS = [
  {
    id: "strength",
    title: "Strength Training",
    description:
      "Build raw power and muscle density with progressive overload programming designed by elite coaches.",
    icon: "Dumbbell",
    image:
      "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=600&q=80",
    badge: "Most Popular",
    sessions: "5x / week",
    level: "All Levels",
  },
  {
    id: "fat-loss",
    title: "Fat Loss",
    description:
      "Science-backed protocols combining metabolic conditioning and nutrition coaching for lasting results.",
    icon: "Flame",
    image:
      "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&q=80",
    badge: null,
    sessions: "4x / week",
    level: "Beginner–Intermediate",
  },
  {
    id: "yoga",
    title: "Yoga & Flexibility",
    description:
      "Restore mobility, reduce stress, and build a resilient foundation through mindful movement.",
    icon: "PersonStanding",
    image:
      "https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=600&q=80",
    badge: null,
    sessions: "Daily",
    level: "All Levels",
  },
  {
    id: "hiit",
    title: "HIIT Training",
    description:
      "Maximum calorie burn in minimum time — high-intensity intervals that transform your cardiovascular system.",
    icon: "Zap",
    image:
      "https://images.unsplash.com/photo-1601422407692-ec4eeec1d9b3?w=600&q=80",
    badge: "New",
    sessions: "3x / week",
    level: "Intermediate–Advanced",
  },
  {
    id: "muscle-building",
    title: "Muscle Building",
    description:
      "Hypertrophy-focused programming with structured periodization for serious size and symmetry gains.",
    icon: "TrendingUp",
    image:
      "https://images.unsplash.com/photo-1534367507873-d2d7e24c797f?w=600&q=80",
    badge: null,
    sessions: "5x / week",
    level: "Intermediate",
  },
  {
    id: "coaching",
    title: "Personal Coaching",
    description:
      "1-on-1 sessions with an expert coach building a plan entirely around your unique goals and lifestyle.",
    icon: "Users",
    image:
      "https://images.unsplash.com/photo-1571731956672-f2b94d7dd0cb?w=600&q=80",
    badge: "Premium",
    sessions: "Custom",
    level: "All Levels",
  },
];

export const DAYS = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];

export const SCHEDULE = [
  {
    day: "Monday",
    time: "06:00 AM",
    className: "HIIT Blast",
    trainer: "Marcus Cole",
    duration: "45 min",
    spots: 12,
  },
  {
    day: "Monday",
    time: "09:00 AM",
    className: "Yoga Flow",
    trainer: "Sana Kapoor",
    duration: "60 min",
    spots: 15,
  },
  {
    day: "Monday",
    time: "06:00 PM",
    className: "Strength Foundations",
    trainer: "James Reeves",
    duration: "60 min",
    spots: 10,
  },
  {
    day: "Tuesday",
    time: "07:00 AM",
    className: "Fat Burn Circuit",
    trainer: "Marcus Cole",
    duration: "45 min",
    spots: 4,
  },
  {
    day: "Tuesday",
    time: "12:00 PM",
    className: "Mobility & Stretch",
    trainer: "Sana Kapoor",
    duration: "45 min",
    spots: 20,
  },
  {
    day: "Tuesday",
    time: "07:00 PM",
    className: "Power Lifting",
    trainer: "James Reeves",
    duration: "75 min",
    spots: 8,
  },
  {
    day: "Wednesday",
    time: "06:00 AM",
    className: "HIIT Blast",
    trainer: "Marcus Cole",
    duration: "45 min",
    spots: 7,
  },
  {
    day: "Wednesday",
    time: "10:00 AM",
    className: "Yoga Flow",
    trainer: "Sana Kapoor",
    duration: "60 min",
    spots: 15,
  },
  {
    day: "Wednesday",
    time: "06:30 PM",
    className: "Muscle Building",
    trainer: "James Reeves",
    duration: "60 min",
    spots: 10,
  },
  {
    day: "Thursday",
    time: "07:00 AM",
    className: "Fat Burn Circuit",
    trainer: "Marcus Cole",
    duration: "45 min",
    spots: 11,
  },
  {
    day: "Thursday",
    time: "07:00 PM",
    className: "Strength Foundations",
    trainer: "James Reeves",
    duration: "60 min",
    spots: 3,
  },
  {
    day: "Friday",
    time: "06:00 AM",
    className: "HIIT Blast",
    trainer: "Marcus Cole",
    duration: "45 min",
    spots: 12,
  },
  {
    day: "Friday",
    time: "09:00 AM",
    className: "Yoga & Flexibility",
    trainer: "Sana Kapoor",
    duration: "60 min",
    spots: 15,
  },
  {
    day: "Friday",
    time: "05:30 PM",
    className: "Power Lifting",
    trainer: "James Reeves",
    duration: "75 min",
    spots: 8,
  },
  {
    day: "Saturday",
    time: "08:00 AM",
    className: "Full Body Burn",
    trainer: "Marcus Cole",
    duration: "60 min",
    spots: 20,
  },
  {
    day: "Saturday",
    time: "10:00 AM",
    className: "Deep Stretch Yoga",
    trainer: "Sana Kapoor",
    duration: "75 min",
    spots: 18,
  },
  {
    day: "Sunday",
    time: "09:00 AM",
    className: "Active Recovery",
    trainer: "Sana Kapoor",
    duration: "60 min",
    spots: 25,
  },
];

export const BEGINNER_STEPS = [
  {
    step: "01",
    title: "Book Your Free Assessment",
    description:
      "Schedule a complimentary 30-minute fitness assessment with one of our expert coaches. We'll evaluate your current fitness level, discuss your goals, and create a personalized roadmap for your transformation.",
    icon: "ClipboardList",
  },
  {
    step: "02",
    title: "Choose Your Program",
    description:
      "Based on your assessment, we'll recommend the ideal program from our roster. Whether you want to lose fat, build muscle, or improve mobility — every plan is structured for real, measurable progress.",
    icon: "Target",
  },
  {
    step: "03",
    title: "Start Transforming",
    description:
      "Join your first class, meet your community, and begin your journey. With expert guidance, progress tracking, and a supportive environment, results aren't just possible — they're inevitable.",
    icon: "Rocket",
  },
];

export const MEMBERSHIPS = [
  {
    name: "Drop-In Pass",
    price: 25,
    period: "per session",
    description:
      "Perfect for visitors or those exploring the club before committing.",
    features: [
      "Single class access",
      "Locker room & showers",
      "Full equipment access",
      "Water & towel service",
    ],
    cta: "Book a Session",
    highlighted: false,
    badge: null,
  },
  {
    name: "Monthly Membership",
    price: 89,
    period: "per month",
    description:
      "Unlimited access for consistent members ready to build their routine.",
    features: [
      "Unlimited class access",
      "Full facility access 6am–10pm",
      "1 personal training session / month",
      "Nutrition consultation",
      "Progress tracking app",
      "Guest pass (2 / month)",
    ],
    cta: "Start Monthly",
    highlighted: true,
    badge: "Most Popular",
  },
  {
    name: "Unlimited Elite",
    price: 199,
    period: "per month",
    description:
      "The full Prism experience — unlimited everything, premium perks, and VIP support.",
    features: [
      "Everything in Monthly",
      "4 personal training sessions / month",
      "Custom meal & supplement plan",
      "Priority class booking",
      "24/7 facility access",
      "Exclusive Elite lounge access",
      "Unlimited guest passes",
    ],
    cta: "Go Elite",
    highlighted: false,
    badge: "Premium",
  },
];

export const TRAINERS = [
  {
    name: "Marcus Cole",
    specialty: "HIIT & Fat Loss",
    bio: "Former collegiate athlete with 8 years coaching experience. Certified NSCA-CSCS, specializing in metabolic conditioning and high-performance training protocols that push your limits.",
    image:
      "https://images.unsplash.com/photo-1567013127542-490d757e51fc?w=500&q=80",
    certifications: ["NSCA-CSCS", "NASM-CPT", "CrossFit L2"],
    social: { instagram: "#", twitter: "#", linkedin: "#" },
  },
  {
    name: "Sana Kapoor",
    specialty: "Yoga & Mobility",
    bio: "RYT-500 certified yoga instructor with training in Mysore, India. Combines ancient yogic wisdom with modern sports science to deliver transformative functional flexibility.",
    image:
      "https://images.unsplash.com/photo-1609899537878-35cd45d5b3e1?w=500&q=80",
    certifications: ["RYT-500", "FMS Level 2", "Nutrition Coach"],
    social: { instagram: "#", twitter: "#", linkedin: "#" },
  },
  {
    name: "James Reeves",
    specialty: "Strength & Powerlifting",
    bio: "National-level powerlifter and certified strength coach with a decade of experience building elite athletes and everyday champions. His programming is backed by science and proven results.",
    image:
      "https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?w=500&q=80",
    certifications: ["NSCA-CSCS", "USA Powerlifting Coach", "Precision Nutrition L1"],
    social: { instagram: "#", twitter: "#", linkedin: "#" },
  },
];

export const TESTIMONIALS = [
  {
    name: "Aisha Thompson",
    role: "Monthly Member — 14 months",
    avatar:
      "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=120&q=80",
    rating: 5,
    text: "Prism completely changed my relationship with fitness. In 6 months I lost 28 pounds and gained confidence I never thought possible. The coaches genuinely care about your progress — this isn't just a gym, it's a community.",
  },
  {
    name: "Derek Okafor",
    role: "Elite Member — 2 years",
    avatar:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=120&q=80",
    rating: 5,
    text: "The programming is elite — honestly better than any private facility I've trained at. James helped me hit a 400lb deadlift PR I'd been chasing for three years. Worth every penny of the Elite membership.",
  },
  {
    name: "Priya Mensah",
    role: "Monthly Member — 8 months",
    avatar:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=120&q=80",
    rating: 5,
    text: "I came in as a complete beginner, intimidated by everything. The community here is so welcoming. Sana's yoga classes gave me a foundation that transformed every aspect of my training and daily life.",
  },
  {
    name: "Ryan Castellano",
    role: "Drop-In → Elite Member",
    avatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&q=80",
    rating: 5,
    text: "Started as a skeptic who came in for a single drop-in. Within two weeks I upgraded to Elite. The facility is beautiful, the coaches are world-class, and the results speak for themselves. Best decision I've made.",
  },
];
