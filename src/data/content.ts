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
  category: string;
  summary: string;
  image: string;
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
  name: "IEDC Campus",
  tagline: "Innovation and Entrepreneurship Development Cell",
  description:
    "Starter repository for the college IEDC website. Replace this placeholder copy with official details.",
  hero: {
    eyebrow: "Campus Innovation Hub",
    title: "Placeholder Headline for College IEDC",
    subtitle:
      "A brief placeholder introduction describing how students collaborate on ideas, prototypes, and entrepreneurship initiatives.",
    primaryCta: { label: "Explore Events", href: "/events" },
    secondaryCta: { label: "Learn More", href: "/about" },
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
  { label: "Gallery", href: "/gallery" },
  { label: "Execom", href: "/execom" },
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
    title: "Placeholder Workshop Title",
    date: "TBD 2026",
    category: "Workshop",
    summary: "Short placeholder summary for an upcoming or past IEDC workshop.",
    image: "/images/events/placeholder-1.jpg",
  },
  {
    id: "event-2",
    title: "Placeholder Ideathon Title",
    date: "TBD 2026",
    category: "Ideathon",
    summary: "Short placeholder summary for a campus ideation or hackathon event.",
    image: "/images/events/placeholder-2.jpg",
  },
  {
    id: "event-3",
    title: "Placeholder Talk Session",
    date: "TBD 2026",
    category: "Talk",
    summary: "Short placeholder summary for a speaker or alumni interaction session.",
    image: "/images/events/placeholder-3.jpg",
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
