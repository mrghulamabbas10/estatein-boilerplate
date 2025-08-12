import { FaFacebookF, FaLinkedinIn, FaTwitter, FaYoutube } from "react-icons/fa";
import HomeIcon from "../Icons/Home";
import Property from "../Icons/Property";
import PropertyManegment from "../Icons/PropertyManegment";
import SmartInvestment from "../Icons/SmartInvestment";

// navbar links
export const navbarManu = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Properties", href: "/properties" },
  { label: "Services", href: "/services" },
];

//============ heroData
export const heroData = [
  {
    count: 200,
    subcount: "+",
    heading: "Happy Customers",
  },
  {
    count: 10,
    subcount: "k+",
    heading: "Properties For Clients",
  },
  {
    count: 16,
    subcount: "+",
    heading: "Years of Experience",
  },
];

//============ Services Data
export const servicesData = [
  {
    icon: <HomeIcon />,
    heading: "Find Your Dream Home",
    url: "#",
  },
  {
    icon: <Property />,
    heading: "Unlock Property Value",
    url: "#",
  },
  {
    icon: <PropertyManegment />,
    heading: "Effortless Property Management",
    url: "#",
  },
  {
    icon: <SmartInvestment />,
    heading: "Smart Investments & Decisions",
    url: "#",
  },
];

export const properties = [
  {
    id: 1,
    title: "Seaside Serenity Villa",
    desc: "A stunning 4-bedroom, 5-bathroom villa in a peaceful suburban neighborhood.",
    images: [
      "/images/property1.png",
      "/images/property2.png",
      "/images/property3.png",
    ],
    beds: 4,
    baths: 5,
    type: "Villa",
    price: "$550,000",
    readMoreUrl: "#",
    slug: "#",
  },
  {
    id: 2,
    title: "Metropolitan Haven",
    desc: "A chic and fully-furnished 3-bedroom apartment with panoramic city views.",
    images: [
      "/images/property2.png",
      "/images/property3.png",
      "/images/property1.png",
    ],
    beds: 3,
    baths: 2,
    type: "Villa",
    price: "$550,000",
    readMoreUrl: "#",
    slug: "#",
  },
  {
    id: 3,
    title: "Rustic Retreat Cottage",
    desc: "An elegant 3-bedroom, 2.5-bathroom townhouse in a gated community.",
    images: [
      "/images/property3.png",
      "/images/property1.png",
      "/images/property2.png",
    ],
    beds: 3,
    baths: 2.5,
    type: "Villa",
    price: "$550,000",
    readMoreUrl: "#",
    slug: "#",
  },
  {
    id: 4,
    title: "Modern City Loft",
    desc: "A stylish loft in the heart of the city with modern finishes.",
    images: [
      "/images/property1.png",
      "/images/property2.png",
      "/images/property3.png",
    ],
    beds: 2,
    baths: 2,
    type: "Apartment",
    price: "$420,000",
    readMoreUrl: "#",
    slug: "#",
  },
];

// testimonials 
export const testimonialsData = [
  {
    rating: 5,
    heading: "Outstanding Service!",
    review:
      "I was blown away by the professionalism and quality of work. My website turned out exactly as I imagined—fast, modern, and responsive!",
    avatar: "/images/avatar1.png",
    name: "Sarah Mitchell",
    location: "New York, USA",
  },
  {
    rating: 5,
    heading: "Highly Recommended",
    review:
      "Delivered the project ahead of schedule and exceeded expectations. Communication was clear, and the attention to detail was fantastic.",
    avatar: "/images/avatar2.png",
    name: "James Carter",
    location: "London, UK",
  },
  {
    rating: 5,
    heading: "Amazing Experience",
    review:
      "The team made the whole process stress-free and enjoyable. I’m thrilled with the end result—it’s even better than I hoped for!",
    avatar: "/images/avatar3.png",
    name: "Emily Rodriguez",
    location: "Toronto, Canada",
  },
  {
    rating: 5,
    heading: "Professional & Skilled",
    review:
      "Their knowledge of modern web technologies is impressive. My site runs smoothly, looks stunning, and works perfectly working.",
    avatar: "/images/avatar1.png",
    name: "David Chen",
    location: "Sydney, Australia",
  },
  {
    rating: 5,
    heading: "Excellent Communication",
    review:
      "They kept me updated at every stage and ensured I was happy with each milestone. The end product was flawless!",
    avatar: "/images/avatar2.png",
    name: "Olivia Brown",
    location: "Auckland, New Zealand",
  },
  {
    rating: 5,
    heading: "Beyond Expectations",
    review:
      "Honestly, I wasn’t expecting it to be this good. They really listened to my needs and created something unique and beautiful.",
    avatar: "/images/avatar3.png",
    name: "Liam Thompson",
    location: "Dublin, Ireland",
  },
];

// faqs 

export const faqsData = [
  {
    question: "What technologies do you use for web development?",
    answer:
      "We work with React.js, Next.js, Tailwind CSS, Material UI, Node.js, and MongoDB to create fast and modern websites.",
  },
  {
    question: "How long does it take to build a website?",
    answer:
      "Small sites take 1–2 weeks, while larger or complex projects can take 4–6 weeks depending on requirements.",
  },
  {
    question: "Do you offer mobile-friendly designs?",
    answer:
      "Yes, all our websites are fully responsive and optimized for desktops, tablets, and mobile devices.",
  },
  {
    question: "Can you help with website SEO?",
    answer:
      "We follow SEO best practices during development to help improve search engine rankings and visibility.",
  },
  {
    question: "Do you provide website maintenance after launch?",
    answer:
      "Yes, we offer maintenance packages to keep your site secure, updated, and running smoothly.",
  },
  {
    question: "What if I need changes after the project is complete?",
    answer:
      "We’re happy to make updates—minor tweaks are quick, larger changes will be handled as new work.",
  },
];


export const footerLinks = [
  {
    title: "Home",
    links: [
      { name: "Hero Section", url: "#" },
      { name: "Reviews", url: "#" },
      { name: "Properties", url: "#" },
      { name: "Testimonials", url: "#" },
      { name: "FAQs", url: "#" },
    ],
  },
  {
    title: "About Us",
    links: [
      { name: "Our Story", url: "#" },
      { name: "Our Works", url: "#" },
      { name: "How it Works", url: "#" },
      { name: "Our Team", url: "#" },
      { name: "Our Clients", url: "#" },
    ],
  },
  {
    title: "Properties",
    links: [
      { name: "Portfolio", url: "#" },
      { name: "Categories", url: "#" },
    ],
  },
  {
    title: "Services",
    links: [
      { name: "Valuation Mastery", url: "#" },
      { name: "Strategic Marketing", url: "#" },
      { name: "Negotiation Wizardry", url: "#" },
      { name: "Closing Success", url: "#" },
      { name: "Property Management", url: "#" },
    ],
  },
];

export const socialData = [
  {
    icon: <FaFacebookF />,
    href: "#",
  },
  {
    icon: <FaTwitter />,
    href: "#",
  },
  {
    icon: <FaLinkedinIn />,
    href: "#",
  },
  {
    icon: <FaYoutube />,
    href: "#",
  },
];