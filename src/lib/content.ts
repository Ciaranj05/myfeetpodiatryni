import {
  Activity,
  BadgeCheck,
  CalendarCheck,
  Footprints,
  HeartPulse,
  MapPin,
  Microscope,
  MoveRight,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  UserRoundCheck,
  Waves,
} from "lucide-react";

export const clinic = {
  name: "My Feet Podiatry",
  legalName: "My Feet NI",
  tagline:
    "Premium foot health and movement care in Ballymena, helping you move comfortably, stay active and enjoy life with healthy feet.",
  address: {
    street: "31 Greenvale Street",
    locality: "Ballymena",
    region: "Co. Antrim",
    postalCode: "BT52 1UL",
    country: "United Kingdom",
  },
  phone: "02825654625",
  email: "admin@myfeetni.co.uk",
  bookingUrl: "https://my-feet-podiatry.au1.cliniko.com/bookings#service",
  instagram: "https://www.instagram.com/myfeetpodiatry/",
  facebook: "https://www.facebook.com/myfeetni/?locale=en_GB&checkpoint_src=any",
  founded: "2010",
  map: {
    lat: 54.8664343,
    lng: -6.2760556,
  },
};

export const navItems = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/treatments", label: "Treatments" },
  { href: "/contact", label: "Contact" },
];

export const trustItems = [
  { label: "Established", value: "Since 2010", icon: CalendarCheck },
  { label: "Registered care", value: "HCPC podiatrists", icon: ShieldCheck },
  { label: "Professional body", value: "Royal College of Podiatry", icon: BadgeCheck },
  { label: "Local clinic", value: "Ballymena", icon: MapPin },
];

export const outcomes = [
  {
    title: "Move comfortably again",
    text: "Skilled treatment and practical advice for feet that have started to hold you back.",
    icon: Footprints,
  },
  {
    title: "Stay active",
    text: "Support for walking, sport, work and everyday routines, with care designed around how you actually live.",
    icon: Activity,
  },
  {
    title: "Feel confident on your feet",
    text: "From routine care to cosmetic foot wellness, the focus is comfort, reassurance and healthy feet.",
    icon: Sparkles,
  },
];

export const treatmentGroups = [
  {
    title: "Routine Podiatry",
    slug: "routine-podiatry",
    summary: "Toenail cutting, corns, callus, hard skin, cracked heels and general foot health.",
    helpsWith: ["Thick or difficult nails", "Corns and callus", "Cracked heels", "Routine maintenance"],
    howItWorks:
      "Your podiatrist trims and treats problem areas, then gives straightforward advice to help you stay comfortable between visits.",
    outcome: "Feet that feel lighter, smoother and easier to manage day to day.",
    icon: Stethoscope,
  },
  {
    title: "Nail & Skin Treatments",
    slug: "nail-skin-treatments",
    summary:
      "Ingrown toenails, fungal nails, verrucae, nail reconstruction and medical pedicures.",
    helpsWith: ["Painful nail edges", "Fungal changes", "Verrucae", "Damaged or unsightly nails"],
    howItWorks:
      "The team identifies the likely cause, explains your options and provides in-clinic treatment where appropriate.",
    outcome: "Relief from irritation and clearer guidance for healthier-looking nails and skin.",
    icon: Microscope,
  },
  {
    title: "Heel Pain & Plantar Fasciitis",
    slug: "heel-pain-plantar-fasciitis",
    summary: "Treatment for heel pain, foot pain and plantar fasciitis.",
    helpsWith: ["First-step pain", "Arch discomfort", "Pain after walking", "Exercise-related flare-ups"],
    howItWorks:
      "Your clinician checks how pain is affecting movement and recommends treatment or exercises that fit your routine.",
    outcome: "More confidence walking, working or staying active with less disruption from heel or arch pain.",
    icon: HeartPulse,
  },
  {
    title: "Biomechanics & Orthotics",
    slug: "biomechanics-orthotics",
    summary: "Gait analysis, movement review and orthotic support.",
    helpsWith: ["Recurring pain", "Lower limb strain", "Footwear problems", "Orthotic advice"],
    howItWorks:
      "The team reviews how you move, what footwear you use and whether extra support such as orthotics may help.",
    outcome: "Better support for everyday walking, work, sport or longer periods on your feet.",
    icon: MoveRight,
  },
  {
    title: "Shockwave Therapy",
    slug: "shockwave-therapy",
    summary: "Modern treatment technology used for selected persistent pain presentations.",
    helpsWith: ["Longer-running heel pain", "Soft tissue irritation", "Pain that keeps returning"],
    howItWorks:
      "If shockwave is suitable, treatment is delivered in clinic with clear advice on what to do between sessions.",
    outcome: "A focused option for stubborn pain that has not settled with simpler measures.",
    icon: Waves,
  },
  {
    title: "Minor Surgery",
    slug: "minor-surgery",
    summary:
      "Partial nail avulsion, total nail avulsion and verruca needling in a safe clinical setting.",
    helpsWith: ["Ingrown toenails", "Painful nail problems", "Verrucae needing needling"],
    howItWorks:
      "The team explains the procedure, what to expect on the day and how to look after the area afterwards.",
    outcome: "Professional treatment for problem nails or verrucae, with clear aftercare before you leave.",
    icon: UserRoundCheck,
  },
  {
    title: "Medical Pedicure / Medi Pedi",
    slug: "medical-pedicure-medi-pedi",
    summary: "Cosmetic foot wellness including Medi Pedi, Medi Pedi Lux and warm paraffin wax.",
    helpsWith: ["Dry skin", "Nail appearance", "Pre-holiday care", "Sandal-ready feet"],
    howItWorks:
      "A podiatry-led appointment combines foot care with a polished, confidence-building finish.",
    outcome: "Comfortable, refreshed feet that feel ready for holidays, sandals or everyday confidence.",
    icon: Sparkles,
  },
];

export const careJourney = [
  {
    step: "01",
    title: "Book your appointment",
    text: "Use online booking for the quickest route, or call the Ballymena clinic if you would rather speak to the team first.",
  },
  {
    step: "02",
    title: "Talk through your concern",
    text: "Your clinician listens, checks your feet or lower limb concern and explains the treatment options.",
  },
  {
    step: "03",
    title: "Leave with clear advice",
    text: "You receive treatment where appropriate, plus practical guidance for comfort, mobility and ongoing foot health.",
  },
];

export const team = [
  {
    name: "Maria Kearney",
    role: "Founder and HCPC-registered podiatrist",
    text: "Maria founded My Feet Podiatry in 2010 at 23 after graduating from University of Ulster, Jordanstown, with a First Class Honours degree in Podiatry.",
  },
  {
    name: "Molly",
    role: "HCPC-registered podiatrist",
    text: "Molly provides diagnosis, treatment and advice for a wide range of foot and lower limb conditions, supporting comfort, mobility and wellbeing.",
  },
  {
    name: "Victoria",
    role: "HCPC-registered podiatrist",
    text: "Victoria works within the NHS four days a week and brings clinical experience and evidence-based practice to her role at My Feet Podiatry.",
  },
  {
    name: "Christie",
    role: "Foot Health Practitioner",
    text: "Christie has more than 15 years of experience in routine foot care and preventative treatments, with a friendly and caring approach.",
  },
  {
    name: "Riona",
    role: "Reception",
    text: "Riona is often the first friendly face patients meet and helps every visit run smoothly, from appointments to enquiries.",
  },
];

export const reviews = [
  {
    quote: "The service is exceptional. Molly is professional, incredibly knowledgeable, and clearly knows exactly what she is doing.",
    source: "Patient review",
  },
  {
    quote: "I left the clinic feeling great and sandal ready. Lovely clinic, friendly and knowledgeable podiatrist.",
    source: "Patient review",
  },
  {
    quote: "Booked online, had an appointment within 2 days at a time that suited me. Maria was fantastic.",
    source: "Patient review",
  },
  {
    quote: "First visit with Molly - welcome relief from a painful toe and a lovely atmosphere.",
    source: "Patient review",
  },
];

export const faqs = [
  {
    question: "How do I book an appointment?",
    answer:
      "Use the online booking link to choose an appointment through Cliniko, or call the Ballymena clinic if you would like to speak to the team first.",
  },
  {
    question: "Do you treat ingrown toenails?",
    answer:
      "Yes. The clinic lists ingrown toenail management and minor surgery including partial and total nail avulsion.",
  },
  {
    question: "Do you offer gait analysis and orthotics?",
    answer:
      "Yes. Gait analysis, orthotics and movement-related foot care are included in the clinic treatment list.",
  },
  {
    question: "Where is the clinic?",
    answer:
      "My Feet Podiatry is at 31 Greenvale Street, Ballymena, Co. Antrim, BT52 1UL.",
  },
];

export const imageLibrary = {
  hero:
    "https://images.squarespace-cdn.com/content/v1/6a2ab2274b5616653454657f/1781378112480-25U9WT6EFYYWIHF8ZJDF/GettyImages-945036672.jpg",
  treatments:
    "https://images.squarespace-cdn.com/content/v1/6a2ab2274b5616653454657f/1781378853359-GWH2GZ20GH42HGHJZJ07/GettyImages-506473292.jpg",
  contact:
    "https://images.squarespace-cdn.com/content/v1/6a2ab2274b5616653454657f/1781377544144-26KB5RJBMMT960IZBEJQ/GettyImages-1777641882.jpg",
  wellness:
    "https://images.squarespace-cdn.com/content/v1/6a2ab2274b5616653454657f/1781291516259-F3D9CVOI8NPT7JV1OHQB/GettyImages-1781672157.jpg",
};

export const operationalNotes = {
  hours: "Please call the clinic for current opening hours",
  parking:
    "If you have parking or access questions before your visit, please call the clinic and the team will help.",
};
