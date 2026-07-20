export const proofPoints = [
  { stat: "3", label: "countries served (US, MX, PA)" },
  { stat: "6+", label: "industries, from kitchens to ERP" },
  { stat: "2", label: "languages, zero friction" },
  { stat: "1", label: "point of contact for everything" },
];

export const servicePillars = [
  {
    title: "Zoho Ecosystem",
    tagline: "Implementation, automation, and rescue for the whole Zoho suite.",
    items: [
      { name: "Implementation & setup", desc: "CRM, People, Expense, Creator, Books, Flow — configured around your real processes, not generic templates." },
      { name: "Workflow automation", desc: "approval rules, sharing rules, cross-module integrations, and n8n automations connected to Zoho." },
      { name: "System migrations", desc: "from Zoho Creator to modern platforms (Supabase, Next.js) or between Zoho modules — no data loss, no downtime." },
      { name: "Widgets & marketplace extensions", desc: "custom widgets for Zoho CRM and Creator, and extensions published to the Zoho Marketplace — UI and functionality beyond what stock Zoho offers." },
      { name: "External integrations", desc: "connect Zoho to payroll and HR platforms (Deel), ATS tools, and third-party apps via API." },
      { name: "Ongoing admin & support", desc: "permissions, org structures, unblocking operations, and support for your admin users." },
    ],
  },
  {
    title: "Web & Mobile Development",
    tagline: "Custom software where off-the-shelf tools fall short.",
    items: [
      { name: "Custom web applications", desc: "built with Next.js, TypeScript, and Supabase/PostgreSQL — robust, scalable business logic." },
      { name: "POS & operational tools", desc: "internal solutions for retail, inventory, and day-to-day operations management." },
      { name: "Dashboards & reporting", desc: "real-time data visualization connected to Zoho or your own databases." },
      { name: "Mobile solutions", desc: "apps and experiences optimized for field work and distributed operations." },
      { name: "Systems integration", desc: "bridges between HR, CRM, payroll, and ops platforms via APIs and backend automation." },
    ],
  },
];

export const workItems = [
  { img: "/images/zoho-crm.png", tag: "Zoho CRM", title: "Sales pipeline built around real processes", desc: "Custom modules, approval rules, and sharing rules configured to match how the sales team actually works — not a generic template." },
  { img: "/images/zoho-one.png", tag: "Zoho One Suite", title: "The full Zoho ecosystem, working as one", desc: "CRM, People, Books, Expense, and Creator deployed as a single connected suite — every module sharing data, no silos." },
  { img: "/images/zoho-creator.png", tag: "Zoho Creator", title: "Custom apps built on Creator", desc: "Low-code applications tailored to each operation — inventory, field work, internal tools — built entirely inside Zoho Creator." },
  { img: "/images/zoho-widget.png", tag: "CRM & Creator Widgets", title: "Custom widgets inside Zoho", desc: "Purpose-built widgets embedded in CRM and Creator — custom interfaces and logic that stock Zoho simply doesn't have." },
  { img: "/images/zoho-marketplace.png", tag: "Zoho Marketplace", title: "Published Creator extension", desc: "A Creator extension built and published to the Zoho Marketplace — packaged, reusable functionality available to any Zoho customer." },
];

export const whyCards = [
  { title: "Proven versatility, not one vertical", body: "Food service, architecture, manufacturing, ERP — we've built for them all. We adapt the technology to how your industry actually operates, instead of forcing one mold on every client." },
  { title: "Your time zone, your language", body: "Bilingual team based in Mexico. Same working hours as US clients, direct communication in English, no offshore hand-offs or intermediaries." },
  { title: "One vendor for the whole stack", body: "We don't just implement tools — we integrate them. Zoho, ERPs, payroll, custom software: one team accountable for your entire operational ecosystem." },
];

export const packages = [
  { name: "Zoho Launch", featured: false, price: "Custom quote", desc: "For teams adopting Zoho or stuck mid-implementation.",
    features: ["Process mapping & module setup", "Data migration included", "Workflow & approval automation", "Team training and handoff"] },
  { name: "Ops Partner", featured: true, price: "Monthly retainer", desc: "Ongoing admin, automation, and improvements across your stack.",
    features: ["Dedicated hours every month", "Zoho admin & user support", "New automations & integrations", "Priority response, same time zone"] },
  { name: "Custom Build", featured: false, price: "Per project", desc: "Web or mobile software designed around your operation.",
    features: ["Next.js / Supabase applications", "POS, dashboards & field tools", "Integrated with your existing systems", "Scoped milestones, fixed deliverables"] },
];

export const contact = {
  email: "hello@nextstepconsulting.com",
  bookingUrl: "#contact",
};
