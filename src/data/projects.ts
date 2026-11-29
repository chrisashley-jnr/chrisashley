export interface Project {
  slug: string;
  title: string;
  subtitle: string;
  image: string;
  imageAlt: string;
  liveUrl?: string;
  overview: string;
  featuresHeading: string;
  features: string[];
  featured: boolean;
}

export const projects: Project[] = [
  {
    slug: "cleva",
    title: "Cleva Mobile App",
    subtitle: "Payments and remittances",
    image: "/cleva.jpg",
    imageAlt: "Cleva mobile app interface",
    overview:
      "I helped lead product management and design for Cleva's financial app, including dynamic payment links, NFC payments, payment collection, and remittances. I conducted more than 15 user interviews to validate design decisions across three user personas.",
    featuresHeading: "Key features",
    features: [
      "NFC-enabled tap-to-pay functionality",
      "Dynamic payment link generation",
      "Multi-currency support with real-time conversion",
      "Biometric authentication for enhanced security",
      "In-app transaction history and reporting",
    ],
    featured: true,
  },
  {
    slug: "payments",
    title: "Payment Pages Platform",
    subtitle: "Custom payment links and QR codes",
    image: "/paymentPages.jpg",
    imageAlt: "Payment Pages Platform project preview",
    overview:
      "Led the end-to-end design of Payswitch Payment Pages, a web application that revolutionized how businesses collect payments online. The platform features an intuitive drag-and-drop form builder, real-time payment tracking, and comprehensive analytics dashboard. Through extensive user research and iterative testing, we achieved a 45% improvement in task completion rates.",
    featuresHeading: "Key features",
    features: [
      "Drag-and-drop form builder with 15+ field types",
      "Real-time payment tracking and notifications",
      "Customizable branding and themes",
      "QR code generation for contactless payments",
      "Analytics dashboard with conversion metrics",
    ],
    featured: true,
  },
  {
    slug: "kingsway",
    title: "Kingsway Delivery App",
    subtitle: "Ordering and delivery tracking",
    image: "/kingsway.jpg",
    imageAlt: "Kingsway Delivery App project preview",
    overview:
      "Designed a user-friendly delivery app for Kingsway, enabling customers to browse stores, place orders, and track deliveries in real time. Focused on clear navigation, fast checkout, and reliable order tracking to improve convenience and customer satisfaction.",
    featuresHeading: "Key features",
    features: [
      "Intuitive home screen with featured stores and quick actions",
      "Real-time GPS order tracking with status updates",
      "Streamlined checkout with multiple payment options",
      "Order history and re-order for frequent purchases",
      "Optimized UI for fast browsing and low-friction ordering",
    ],
    featured: true,
  },
  {
    slug: "ninepointfive",
    title: "Ninepointfive.store",
    subtitle: "E-commerce platform",
    image: "/ecommerce.jpg",
    imageAlt: "Ninepointfive.store project preview",
    overview:
      "Designed a complete e-commerce platform focusing on user experience, accessibility, and conversion optimization. Implemented responsive design principles ensuring consistent experience across all devices. Achieved 35% improvement in page load times through optimized design specifications.",
    featuresHeading: "Key features",
    features: [
      "Responsive design for mobile, tablet, and desktop",
      "Advanced product filtering and search",
      "Streamlined checkout process (3 steps)",
      "Product recommendations engine",
      "Accessibility compliance (WCAG 2.1 AA)",
    ],
    featured: false,
  },
  {
    slug: "chickeninn",
    title: "Chickeninn Brand Campaign",
    subtitle: "Visual branding campaign",
    image: "/chickeninn.jpg",
    imageAlt: "Chickeninn Brand Campaign project preview",
    overview:
      "Created a comprehensive visual campaign for Chickeninn, maintains brand consistency while infusing creative direction to elevate brand perception. Delivered 50+ assets including social media graphics, menu boards, promotional materials, and in-store displays using Adobe Creative Suite.",
    featuresHeading: "Campaign deliverables",
    features: [
      "Social media content strategy and design",
      "In-store visual merchandising designs",
      "Digital advertising campaigns",
    ],
    featured: false,
  },
  {
    slug: "theteller",
    title: "Payswitch (TheTeller) Dashboard",
    subtitle: "Fintech analytics dashboard",
    image: "/theteller.jpg",
    imageAlt: "Payswitch (TheTeller) Dashboard project preview",
    overview:
      "Designed an intuitive analytics dashboard for a fintech platform, focusing on data visualization and user customization. Implemented progressive disclosure principles to manage complexity while keeping essential metrics readily accessible.",
    featuresHeading: "Key features",
    features: [
      "Real-time data visualization with charts and graphs",
      "Customizable widget layouts",
      "Advanced filtering and date range selection",
      "Export functionality (PDF, CSV, Excel)",
      "Role-based access controls",
    ],
    featured: false,
  },
  {
    slug: "lift-credits",
    title: "Lift Credits",
    subtitle: "Rent and asset financing platform",
    image: "/lift-landing.png",
    imageAlt: "Lift Credits landing page and asset financing platform",
    liveUrl: "https://lift-credits-landing-page.netlify.app/",
    overview:
      "Web platform for Lift Credits, a rent and asset financing service designed for Africa that enables customers to move in or acquire vehicles and assets while paying monthly instead of facing large upfront costs.",
    featuresHeading: "Key features",
    features: [
      "Interactive monthly payment breakdown for rent and asset financing",
      "Searchable listings across house rentals, car leases, and purchases",
      "Status and asset-type filtering with property detail previews",
      "Monthly payment estimator and early-access waitlist onboarding",
      "Responsive navigation and clear conversion flows",
    ],
    featured: true,
  },
  {
    slug: "lift-credits-admin",
    title: "Lift Credits Admin Suite",
    subtitle: "Credit operations and approvals dashboard",
    image: "/lift-admin.png",
    imageAlt: "Lift Credits Admin Suite sign-in and operations dashboard",
    liveUrl: "https://lift-credits-admin-dashboard.netlify.app/",
    overview:
      "Internal operations and credit decisioning portal for Lift Credits, built to help the team process financing applications faster, track daily approval activity, and manage risk with confidence.",
    featuresHeading: "Key features",
    features: [
      "Streamlined authentication with account creation and password recovery",
      "Real-time daily activity summary tracking new and approved applications",
      "Application review workflow designed for faster credit decisions",
      "Risk management and financing operations oversight",
    ],
    featured: true,
  },
];

export const featuredProjects = projects.filter((p) => p.featured);

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
