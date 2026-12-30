export interface NavLink {
  label: string;
  href: string;
}

export interface FocusArea {
  id: string;
  title: string;
  description: string;
}

export interface EventItem {
  id: string;
  title: string;
  date: string;
  venue: string;
  status: "upcoming" | "past";
  category: string;
  summary: string;
  image: string;
  href?: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  caption: string;
  image: string;
}

export interface ExecomMember {
  id: string;
  name: string;
  role: string;
  department: string;
  image: string;
}

export const siteContent = {
  name: "IEDC GEC Palakkad",
  tagline: "Innovation & Entrepreneurship Development Centre",
  description:
    "Palakkad is known for the gap that lets the wind through the Western Ghats. IEDC GEC Palakkad helps students find theirs, then build a product, a team and a venture around it.",
  branding: {
    shortName: "IEDC",
    institution: "GEC Palakkad",
    logoText: "LOGO",
    logoImage: "",
    heroIllustration: "/images/hero-illustration.png",
    heroIllustrationAlt:
      "Abstract mountain gap landscape showing stages from 01 Idea to 02 Prototype to 03 Venture",
  },
  navCta: {
    label: "Join Us",
    href: "/contact",
  },
  hero: {
    eyebrow: "INNOVATION & ENTREPRENEURSHIP DEVELOPMENT CENTRE",
    title: "Find the gap.\nBuild through it.",
    subtitle:
      "Palakkad is known for the gap that lets the wind through the Western Ghats. IEDC GEC Palakkad helps students find theirs, then build a product, a team and a venture around it.",
    primaryCta: { label: "Explore events", href: "/events" },
    secondaryCta: { label: "Learn More", href: "/about" },
  },
  featuredEvents: {
    eyebrow: "FEATURED EVENTS",
    title: "On the calendar, and in the books",
    ctaLabel: "See all events",
    ctaHref: "/events",
  },
  about: {
    title: "About IEDC",
    summary:
      "Placeholder overview of the Innovation and Entrepreneurship Development Cell, its mission, and how students participate across departments.",
  },
  cta: {
    title: "Have an idea or want to collaborate?",
    description:
      "Placeholder call to action encouraging students to reach out, attend upcoming sessions, or connect with the team.",
    buttonLabel: "Contact Us",
    buttonHref: "/contact",
  },
  contact: {
    email: "iedc@example.edu",
    location: "Innovation Cell, Campus Block A (Placeholder)",
  },
};

export const navLinks: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Events", href: "/events" },
  { label: "Initiatives", href: "/gallery" },
  { label: "Team", href: "/execom" },
  { label: "Contact", href: "/contact" },
];

export const focusAreas: FocusArea[] = [
  {
    id: "ideation",
    title: "Ideation & Workshops",
    description:
      "Placeholder description for introductory workshops, brainstorming sessions, and problem-solving activities.",
  },
  {
    id: "prototyping",
    title: "Prototyping & Building",
    description:
      "Placeholder description for hands-on product development, technical mentoring, and project showcases.",
  },
  {
    id: "entrepreneurship",
    title: "Startup Support",
    description:
      "Placeholder description for venture guidance, pitch practice, and connecting teams with mentors.",
  },
];

export const eventsData: EventItem[] = [
  {
    id: "event-1",
    title: "[Upcoming workshop]",
    date: "[Date]",
    venue: "[Venue]",
    status: "upcoming",
    category: "Workshop",
    summary: "Short placeholder summary for an upcoming IEDC workshop.",
    image: "",
    href: "/events",
  },
  {
    id: "event-2",
    title: "[Upcoming hackathon]",
    date: "[Date]",
    venue: "[Venue]",
    status: "upcoming",
    category: "Hackathon",
    summary: "Short placeholder summary for a campus ideation or hackathon event.",
    image: "",
    href: "/events",
  },
  {
    id: "event-3",
    title: "[Previous event]",
    date: "[Date]",
    venue: "[Venue]",
    status: "past",
    category: "Event",
    summary: "Short placeholder summary for a past IEDC event.",
    image: "",
    href: "/events",
  },
];

export const galleryData: GalleryItem[] = [
  {
    id: "gallery-1",
    title: "Gallery Item 1",
    caption: "Placeholder caption for an event or activity photo.",
    image: "/images/gallery/placeholder-1.jpg",
  },
  {
    id: "gallery-2",
    title: "Gallery Item 2",
    caption: "Placeholder caption for a team or workshop photo.",
    image: "/images/gallery/placeholder-2.jpg",
  },
  {
    id: "gallery-3",
    title: "Gallery Item 3",
    caption: "Placeholder caption for a showcase or demo day photo.",
    image: "/images/gallery/placeholder-3.jpg",
  },
];

export const execomData: ExecomMember[] = [
  {
    id: "member-1",
    name: "Member Name 1",
    role: "Student Lead (Placeholder)",
    department: "Department Placeholder",
    image: "/images/team/placeholder-1.jpg",
  },
  {
    id: "member-2",
    name: "Member Name 2",
    role: "Tech Lead (Placeholder)",
    department: "Department Placeholder",
    image: "/images/team/placeholder-2.jpg",
  },
  {
    id: "member-3",
    name: "Member Name 3",
    role: "Operations Lead (Placeholder)",
    department: "Department Placeholder",
    image: "/images/team/placeholder-3.jpg",
  },
];
