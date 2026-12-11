export const siteConfig = {
  name: "Lalman",
  brand: "LALMAN",
  title: "Commercial & Business Growth Professional",
  tagline: "Building relationships. Creating opportunities. Driving growth.",
  description:
    "A commercial professional with experience across business development, retail sales, customer relationships and sales operations.",
  email: "lalman.dev7@gmail.com",
  whatsapp: "+971565887134",
  cvUrl: "/lalman_cv.pdf",
  linkedin: "https://www.linkedin.com/in/lalman-dev/",
  location: "United Arab Emirates"
} as const;

export const experience = [
  {
    company: "Skillworld Academy",
    role: "Business Development Associate",
    period: "Mar 2024 — Jun 2026",
    location: "India",
    type: "Business development · B2B & B2C",
    summary:
      "Worked across prospecting, course consultation and subscription sales, guiding prospective students and institutions from first conversation through follow-up and enrolment.",
    points: [
      "Worked with both assigned and self-generated prospects, speaking with prospective students and institutions.",
      "Explained course options, pricing and enrolment details; handled questions, objections and sales discussions.",
      "Followed up with prospects through WhatsApp and coordinated payments and enrolments.",
      "Used Zoho CRM and Excel to track lead stages, call notes, customer interactions, follow-ups, conversions, payments and enrolments."
    ]
  },
  {
    company: "Max Fashion",
    role: "Sales Associate",
    period: "Aug 2021 — Feb 2024",
    location: "India",
    type: "Retail sales · Customer experience",
    summary:
      "Supported customers across men's, women's and children's clothing, combining product guidance with day-to-day retail operations.",
    points: [
      "Assisted customers with product discovery and recommendations based on their needs.",
      "Supported upselling, cross-selling and daily store sales objectives.",
      "Handled billing, POS transactions, cash and card payments, returns and exchanges.",
      "Supported stock replenishment, inventory tasks, and store opening and closing routines as assigned on rotation."
    ]
  }
] as const;

export const capabilities = [
  {
    number: "01",
    title: "Business development",
    description: "Finding the right prospects, starting useful conversations and developing opportunities through consistent follow-through.",
    items: ["Lead generation", "Prospect qualification", "B2B & B2C outreach", "Pipeline follow-up"]
  },
  {
    number: "02",
    title: "Sales & conversion",
    description: "Understanding what matters to a customer, communicating value and working through questions with confidence.",
    items: ["Consultative selling", "Objection handling", "Negotiation", "Upselling & cross-selling"]
  },
  {
    number: "03",
    title: "Customer relationships",
    description: "Creating positive customer interactions through attentive listening, patience and dependable communication.",
    items: ["Needs assessment", "Customer engagement", "Relationship building", "Customer service"]
  },
  {
    number: "04",
    title: "Commercial coordination",
    description: "Keeping the details moving, from CRM records and follow-up schedules to payment and enrolment coordination.",
    items: ["Zoho CRM", "Lead tracking", "Sales records", "Payment & enrolment coordination"]
  }
] as const;

export const performance = [
  {
    value: "100–110%",
    label: "Typical target achievement",
    kind: "PERSONAL RESULT",
    note: "Individual monthly performance, as reported."
  },
  {
    value: "125–130%",
    label: "Peak target achievement",
    kind: "PERSONAL RESULT",
    note: "Individual performance during peak periods."
  },
  {
    value: "18–22",
    label: "Monthly subscription target",
    kind: "MONTHLY TARGET",
    note: "Target range for new paid subscriptions."
  },
  {
    value: "₹3.5–4.5L",
    label: "Monthly revenue target",
    kind: "MONTHLY TARGET",
    note: "Target value, not a claim of actual revenue generated."
  }
] as const;

export const approach = [
  {
    title: "Listen before recommending",
    body: "Understand the customer's situation, priorities and questions before presenting an option."
  },
  {
    title: "Make follow-through count",
    body: "Keep conversations moving with relevant follow-ups, clear next steps and reliable communication."
  },
  {
    title: "Stay composed and adaptable",
    body: "Respond patiently to concerns, handle objections constructively and adjust the conversation to the person."
  }
] as const;
