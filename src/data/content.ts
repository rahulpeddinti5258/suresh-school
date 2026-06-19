export interface Program {
  title: string;
  emoji: string;
  desc: string;
  range: string;
  accent: string;
}

export interface Testimonial {
  quote: string;
  name: string;
  role: string;
  initials: string;
}

export interface GalleryItem {
  title: string;
  image: string;
  category: string;
}

export interface AchievementPoster {
  title: string;
  image: string;
  year: string;
}

export const NAV_ITEMS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "programs", label: "Programs" },
  { id: "achievements", label: "Achievements" },
  { id: "testimonials", label: "Testimonials" },
  { id: "gallery", label: "Gallery" },
  { id: "hostel", label: "Hostel" },
  { id: "contact", label: "Contact" }
] as const;

export const SECTION_IDS = NAV_ITEMS.map((item) => item.id);

export const HERO_IMAGE =
  "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=1920&q=80";

export const STATS = [
  { end: 140, suffix: "+", label: "IIT Selections" },
  { end: 95, suffix: "+", label: "NEET Selections" },
  { end: 220, suffix: "+", label: "Olympiad Medals" },
  { end: 15, suffix: "+", label: "Years of Excellence" }
] as const;

export const ACADEMIC_PROGRAMS: Program[] = [
  {
    title: "Primary School",
    emoji: "🏫",
    desc: "Nursery through Class 5 with play-way and activity-based conceptual learning.",
    range: "Nursery to Class 5",
    accent: "from-amber-500/20 to-amber-600/5"
  },
  {
    title: "Upper Primary & High School",
    emoji: "📘",
    desc: "Class 6–10 AP State Board curriculum with rigorous IPE syllabus preparation.",
    range: "Class 6 to 10",
    accent: "from-blue-500/20 to-blue-600/5"
  },
  {
    title: "IIT-JEE Integrated",
    emoji: "🚀",
    desc: "Advanced analytical training in Mathematics and Physical Sciences from Class 6.",
    range: "Class 6 to 10",
    accent: "from-indigo-500/20 to-indigo-600/5"
  },
  {
    title: "NEET Integrated",
    emoji: "🩺",
    desc: "Biological Sciences, Physics & Chemistry coaching for medical competitive exams.",
    range: "Class 6 to 10",
    accent: "from-emerald-500/20 to-emerald-600/5"
  },
  {
    title: "Olympiad Batches",
    emoji: "🌟",
    desc: "Advanced Mathematics & Science problem solving for national Olympiad milestones.",
    range: "Class 6 to 10",
    accent: "from-violet-500/20 to-violet-600/5"
  },
  {
    title: "Sports & Activities",
    emoji: "🏆",
    desc: "Games, cultural events, and physical fitness for well-rounded student development.",
    range: "All Classes",
    accent: "from-rose-500/20 to-rose-600/5"
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      "The integrated IIT coaching from Class 6 gave our son a remarkable foundation. The faculty's dedication and structured approach are truly world-class.",
    name: "Sri Lakshmi Devi",
    role: "Parent of IIT-JEE Batch Student",
    initials: "SL"
  },
  {
    quote:
      "As a residential student, I found the hostel environment safe, disciplined, and nurturing. Evening study hours with mentors made all the difference.",
    name: "Arjun Reddy",
    role: "Class 10 Board Topper",
    initials: "AR"
  },
  {
    quote:
      "We chose Suresh IIT Concept for the English medium curriculum combined with NEET foundation. Our daughter secured a state-level Olympiad medal.",
    name: "Dr. Venkatesh Rao",
    role: "Parent & Medical Professional",
    initials: "VR"
  },
  {
    quote:
      "The school balances academic rigor with holistic development. My children thrive in both classroom excellence and extracurricular activities.",
    name: "Priya Sharma",
    role: "Parent of Two Students",
    initials: "PS"
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    title: "Aerial Campus View",
    category: "Campus",
    image: "/campus-aerial.png"
  },
  {
    title: "Campus Entrance",
    category: "Campus",
    image: "/campus-entrance.png"
  },
  {
    title: "Campus Garden",
    category: "Campus",
    image: "/campus-garden.png"
  },
  {
    title: "Kids Campus Corridor",
    category: "Kids Campus",
    image: "/campus-kids-corridor.png"
  },
  {
    title: "IIT JEE Results 2022",
    category: "Achievements",
    image: "/achievement-1.png"
  },
  {
    title: "Olympiad Achievers",
    category: "Achievements",
    image: "/achievement-6.png"
  }
];

export const ACHIEVEMENT_POSTERS: AchievementPoster[] = [
  { title: "IIT JEE Mains 2022 — 14 Students Above 85 Percentile", image: "/achievement-1.png", year: "2022" },
  { title: "IIT JEE Mains 2020 — 7 NIT Seats & NEET Selections", image: "/achievement-2.png", year: "2020" },
  { title: "IIIT & IIT Advanced — 8 IIT Seats", image: "/achievement-3.png", year: "2018–19" },
  { title: "IIT JEE Advanced 2020 — 4 IIT Seats", image: "/achievement-4.png", year: "2020" },
  { title: "IIT JEE Mains 2020 — 18 Students Above 90 Percentile", image: "/achievement-5.png", year: "2020" },
  { title: "Olympiad Champions — National Ranks & Medals", image: "/achievement-6.png", year: "All Years" }
];

export const CLASS_OPTIONS = [
  "Nursery",
  "LKG",
  "UKG",
  "Class 1",
  "Class 2",
  "Class 3",
  "Class 4",
  "Class 5",
  "Class 6",
  "Class 7",
  "Class 8",
  "Class 9",
  "Class 10"
];

export const WHATSAPP_NUMBER = "919490544744";
export const PHONE_NUMBER = "+919490544744";
