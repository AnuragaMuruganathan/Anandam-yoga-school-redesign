export type Course = {
  id: string;
  hours: string;
  title: string;
  location: "Germany" | "Portugal";
  duration: string;
  date: string;
  image: string;
  alt: string;
};

export const courses: Course[] = [
  {
    id: "yin-germany",
    hours: "50 hour",
    title: "Yin Yoga Training",
    location: "Germany",
    duration: "6 days",
    date: "5–10 July 2027",
    image: "germany-yin",
    alt: "Yin Yoga practice at Anandam Yoga School",
  },
  {
    id: "nidra-germany",
    hours: "50 hour",
    title: "Yoga Nidra Training",
    location: "Germany",
    duration: "6 days",
    date: "5–10 July 2027",
    image: "germany-nidra",
    alt: "Yoga Nidra training in Germany",
  },
  {
    id: "200-germany",
    hours: "200 hour",
    title: "Yoga Teacher Training",
    location: "Germany",
    duration: "21 days",
    date: "29 July–18 August 2027",
    image: "germany-200",
    alt: "Multi-style yoga teacher training in Germany",
  },
  {
    id: "prenatal-germany",
    hours: "100 hour",
    title: "Pre & Postnatal Yoga Training",
    location: "Germany",
    duration: "10 days",
    date: "20–29 August 2027",
    image: "germany-prenatal",
    alt: "Pre and postnatal yoga training at Anandam Yoga School",
  },
  {
    id: "200-portugal",
    hours: "200 hour",
    title: "Yoga Teacher Training",
    location: "Portugal",
    duration: "22 days",
    date: "2–23 May 2027",
    image: "portugal-200",
    alt: "Yoga teacher training students in Portugal",
  },
  {
    id: "500-portugal",
    hours: "500 hour",
    title: "Yoga Teacher Training",
    location: "Portugal",
    duration: "59 days",
    date: "2 May–29 June 2027",
    image: "portugal-500",
    alt: "Advanced yoga teacher training in Portugal",
  },
  {
    id: "yin-portugal",
    hours: "50 hour",
    title: "Yin Yoga Training",
    location: "Portugal",
    duration: "7 days",
    date: "24–30 May 2027",
    image: "portugal-yin",
    alt: "Yin Yoga training in Portugal",
  },
  {
    id: "ashtanga-portugal",
    hours: "100 hour",
    title: "Ashtanga Training",
    location: "Portugal",
    duration: "15 days",
    date: "5–19 June 2027",
    image: "portugal-ashtanga",
    alt: "Ashtanga yoga training in Portugal",
  },
];

export const teachers = [
  { name: "Ankur Atri", role: "Lead teacher", image: "teacher-ankur" },
  { name: "Sandeep Atri", role: "Lead teacher", image: "teacher-sandeep" },
  { name: "Dr. Katharina Austermann", role: "Lead teacher", image: "teacher-katharina" },
  { name: "Navin", role: "Lead teacher", image: "teacher-navin" },
  { name: "Ming Seing Lee", role: "Yoga teacher", image: "teacher-ming" },
];

export const testimonials = [
  {
    name: "Amella Pena",
    country: "USA",
    image: "student-amella",
    quote: "Ankur was an incredible teacher, knowledgeable in asanas, pranayama, hatha and vinyasa. I loved learning the roots of yoga from someone so deeply connected to them.",
  },
  {
    name: "Evelyn Toma",
    country: "Germany",
    image: "student-evelyn",
    quote: "Lovely teachers with such in-depth knowledge. I enjoyed every minute and my practice will be so different after this training.",
  },
  {
    name: "Svenja Kuonen",
    country: "Switzerland",
    image: "student-svenja",
    quote: "A meaningful experience with amazing teachers. It felt like family, and their knowledge of philosophy, anatomy, ayurveda and meditation was impressive.",
  },
];

export const articles = [
  {
    title: "Choosing pre and postnatal training that prepares you to teach safely",
    date: "1 December 2026",
    image: "article-prenatal",
    alt: "Yoga students learning together in a bright studio",
  },
  {
    title: "What small class-size claims mean for real teacher attention",
    date: "26 November 2026",
    image: "article-class-size",
    alt: "Teacher supporting a student during yoga practice",
  },
  {
    title: "RPYT certification and the 100-hour training path",
    date: "24 November 2026",
    image: "article-rpyt",
    alt: "Yoga teacher training study and practice",
  },
];

export const navigation = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Courses", href: "#courses" },
  { label: "Retreats", href: "#retreats" },
  { label: "Teachers", href: "#teachers" },
  { label: "Journal", href: "#journal" },
  { label: "Contact", href: "#contact" },
];
