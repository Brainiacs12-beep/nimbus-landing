// Step 2: All page text lives here. Edit copy and prices in this file
// only, so layout code never needs to change for content updates.

export const navLinks = [
  { label: "Features", href: "#features" },
  { label: "How it works", href: "#how" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
];

export const logos = ["Acme", "Northwind", "Globex", "Initech", "Umbrella"];

export const features = [
  {
    title: "Real-time analytics",
    body: "See what matters the moment it happens, with dashboards that update as your data changes.",
  },
  {
    title: "Team workspaces",
    body: "Invite teammates, assign roles, and keep every project in one shared place.",
  },
  {
    title: "Automations",
    body: "Replace repetitive steps with rules that run automatically when a trigger fires.",
  },
  {
    title: "Integrations",
    body: "Connect the tools you already use, from email to payments, in a few clicks.",
  },
  {
    title: "Secure by default",
    body: "Role-based access, audit logs, and encryption in transit and at rest.",
  },
  {
    title: "Works everywhere",
    body: "Check progress and approve work from any screen with the same experience.",
  },
];

export const steps = [
  {
    title: "Connect your tools",
    body: "Link your existing apps in minutes. No engineering help needed.",
  },
  {
    title: "Set up your workflow",
    body: "Pick a template or build rules that match how your team already works.",
  },
  {
    title: "Watch results grow",
    body: "Get live reports and alerts so you can act on what the data shows.",
  },
];

export const plans = [
  {
    name: "Starter",
    description: "For individuals getting started.",
    monthly: 0,
    yearly: 0,
    highlighted: false,
    items: ["Up to 3 projects", "Basic analytics", "Community support"],
  },
  {
    name: "Pro",
    description: "For growing teams that need automation.",
    monthly: 19,
    yearly: 15,
    highlighted: true,
    items: ["Unlimited projects", "Automations", "Integrations", "Priority email support"],
  },
  {
    name: "Team",
    description: "For companies with advanced needs.",
    monthly: 49,
    yearly: 39,
    highlighted: false,
    items: ["Everything in Pro", "Role-based access", "Audit logs", "Dedicated onboarding"],
  },
];

export const testimonials = [
  {
    quote: "We cut our weekly reporting time in half within the first month.",
    name: "Priya Sharma",
    role: "Operations Lead, Acme",
  },
  {
    quote: "The dashboards are clear enough that our whole team uses them daily.",
    name: "Daniel Okafor",
    role: "Product Manager, Globex",
  },
  {
    quote: "Setup took an afternoon. The automations paid for themselves in a week.",
    name: "Lena Müller",
    role: "Founder, Northwind",
  },
];

export const faqs = [
  {
    q: "Can I try Nimbus before paying?",
    a: "Yes. The Starter plan is free forever, and Pro comes with a 14-day trial that needs no card.",
  },
  {
    q: "Can I change plans later?",
    a: "You can upgrade or downgrade at any time. Changes are prorated to the day.",
  },
  {
    q: "Is my data secure?",
    a: "All data is encrypted in transit and at rest, and access is controlled by role.",
  },
  {
    q: "Do you offer discounts for students or nonprofits?",
    a: "Yes. Contact support with proof of eligibility and we will set up a discounted plan.",
  },
];
