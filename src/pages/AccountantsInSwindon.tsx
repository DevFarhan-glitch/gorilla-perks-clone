import React, { useState } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import Layout from "@/components/layout/Layout";
import NearbyLocationsSection from "@/components/common/NearbyLocationsSection";
import LatestBlogsSection from "@/components/common/LatestBlogsSection";
import { Button } from "@/components/ui/button";
import {
  MapPin,
  CheckCircle2,
  ArrowRight,
  ChevronDown,
  ChevronRight,
  Briefcase,
  Building2,
  Home,
  Users,
  Sparkles,
  UserCheck,
  TrendingUp,
  Phone,
  Factory,
  Shield,
  Laptop,
  Receipt,
} from "lucide-react";
import TrustBar from "@/components/home/TrustBar";

interface ServiceItem {
  id: string;
  category: "contractor" | "business" | "landlord" | "tax";
  title: string;
  tag: string;
  description: React.ReactNode;
  covers: string[];
  ctaText: string;
  ctaLink: string;
  icon: React.ElementType;
  extraLinks?: { label: string; to: string }[];
}

const situationMatrix = [
  {
    situation: "You are leaving a permanent job to contract",
    question: "Limited company or umbrella, IR35, salary versus dividends",
    helpText: "Contractor accounting",
    helpLink: "/services/contractor-accountants",
    icon: Briefcase,
  },
  {
    situation: "You are an employee who has started a side business",
    question: "Do I need to register, what can I claim, when is the return due",
    helpText: "Sole trader set-up and Self Assessment",
    helpLink: "/services/personal-tax-and-self-assessment-service",
    icon: UserCheck,
  },
  {
    situation: "You have bought or inherited a rental property",
    question: "Allowable costs, mortgage interest rules, Capital Gains Tax",
    helpText: "Landlord accounting",
    helpLink: "/services/landlord-accountants",
    icon: Home,
  },
  {
    situation: "You run a shop, trade or consultancy",
    question: "Bookkeeping, VAT, payroll and year-end accounts",
    helpText: "Small business accounting",
    helpLink: "/services/small-business-accountants",
    icon: Building2,
  },
  {
    situation: "You run a technical or engineering firm",
    question: "Whether any of your work counts as R&D",
    helpText: "R&D tax relief review",
    helpLink: "/services/rd-tax-credit-claim",
    icon: Factory,
  },
  {
    situation: "You are a director with rising profits",
    question: "Pay, dividends, pension contributions and timing",
    helpText: "Tax planning",
    helpLink: "/services/tax-planning",
    icon: TrendingUp,
  },
];

const servicesData: ServiceItem[] = [
  {
    id: "employee-to-contractor",
    category: "contractor",
    title: "Moving From Employee to Contractor",
    tag: "IR35 & Limited Company Setup",
    description: (
      <>
        Engineers, IT specialists and finance professionals in Swindon often
        move into contract work after years of PAYE employment. The set-up
        decisions made in the first few weeks can affect take-home pay for
        years. Contractors moving out of a long-term role at a large local
        employer should have the contract reviewed before they sign it, not
        after the first invoice. Our{" "}
        <Link
          to="/what-is-ir35-uk"
          className="text-gold font-semibold underline decoration-gold/60 underline-offset-4 hover:text-gold-light transition-colors"
        >
          IR35 guide
        </Link>{" "}
        explains how status is decided.
      </>
    ),
    covers: [
      "Choosing between a limited company, umbrella arrangement or sole trader status.",
      "Reviewing IR35 status against the contract and how the work is actually done.",
      "Company formation, bookkeeping and VAT registration timing.",
      "Planning salary, dividends and pension contributions.",
      "Year-end accounts, Corporation Tax and Self Assessment.",
    ],
    ctaText: "Explore Contractor Accounting",
    ctaLink: "/services/contractor-accountants",
    icon: Briefcase,
  },
  {
    id: "employment-and-side-income",
    category: "tax",
    title: "When Employment Income Meets Rental or Side Income",
    tag: "Personal Tax & Self Assessment",
    description: (
      <>
        A growing number of employees in Swindon also earn rental income,
        self-employed income or investment income. That can trigger a Self
        Assessment return for the first time, and first returns are where
        avoidable mistakes tend to happen.
      </>
    ),
    covers: [
      "Deciding whether you need to register for Self Assessment.",
      "Reporting rental profits, dividends and side-business income together.",
      "Claiming allowable expenses and avoiding ones that are not allowable.",
      "Planning for payments on account, which often surprise first-time filers.",
      "Capital Gains Tax on property or investment disposals.",
    ],
    ctaText: "Personal Tax and Self Assessment",
    ctaLink: "/services/personal-tax-and-self-assessment-service",
    icon: UserCheck,
  },
  {
    id: "landlords-in-swindon",
    category: "landlord",
    title: "Landlords in Swindon",
    tag: "Stratton, Wichelstowe & Town Centre",
    description: (
      <>
        Swindon's rental market covers town-centre flats, family homes in suburbs
        such as Stratton and Wichelstowe, and larger portfolios. Regeneration
        around the town centre and railway station may change the local housing
        picture over the coming years. We help landlords with rental income
        reporting, allowable expenses, the mortgage interest restrictions,
        property bookkeeping, Capital Gains Tax planning and portfolio reporting.
      </>
    ),
    covers: [
      "Rental income reporting and Self Assessment returns.",
      "Allowable property expenses and Section 24 mortgage interest rules.",
      "Property bookkeeping for single lets and multi-property portfolios.",
      "Capital Gains Tax planning and 60-day residential disposals.",
    ],
    ctaText: "Landlord Accounting Services",
    ctaLink: "/services/landlord-accountants",
    icon: Home,
  },
  {
    id: "small-businesses-tradespeople",
    category: "business",
    title: "Small Businesses and Tradespeople",
    tag: "Bookkeeping, VAT & Payroll",
    description: (
      <>
        Independent traders, tradespeople and consultancies need numbers they
        can act on during the year, not a pile of receipts in January. We
        provide cloud bookkeeping, VAT returns, payroll, management reporting and
        year-end accounts, so you can see how the business is doing as it goes.
      </>
    ),
    covers: [
      "Bookkeeping and bank reconciliations.",
      "VAT registration and Making Tax Digital returns.",
      "Payroll, RTI submissions and pension auto-enrolment.",
      "Management reports on margins and cash flow.",
      "Company secretarial work, including confirmation statements.",
      "Outsourced bookkeeping and reporting when the books have become the job you never reach.",
    ],
    ctaText: "Small Business Accounting",
    ctaLink: "/services/small-business-accountants",
    icon: Building2,
    extraLinks: [
      { label: "VAT and bookkeeping", to: "/services/vat-and-bookkeeping-accounting-services" },
      { label: "Payroll and HR", to: "/services/payroll-and-hr-services" },
      { label: "Outsourced accounting", to: "/services/outsourced-accounting-services" },
    ],
  },
  {
    id: "engineering-defence-rd",
    category: "business",
    title: "Engineering and Defence-technology Suppliers",
    tag: "R&D Tax Relief Review",
    description: (
      <>
        Swindon has advanced manufacturing, component supply and a growing
        defence-technology presence. Smaller firms in these sectors often solve
        technical problems that count as research and development without
        calling it that. We review whether your projects could qualify for{" "}
        <Link
          to="/services/rd-tax-credit-claim"
          className="text-gold font-semibold underline decoration-gold/60 underline-offset-4 hover:text-gold-light transition-colors"
        >
          R&amp;D tax relief
        </Link>
        . If a claim would not stand up, we tell you plainly. Eligibility
        depends on resolving genuine technical uncertainty, not on company size.
      </>
    ),
    covers: [
      "Technical project eligibility review for engineering & component suppliers.",
      "Honest upfront assessment before committing to a claim.",
      "Qualifying staff, subcontractor and consumable expenditure tracking.",
      "HMRC-compliant technical narrative and financial documentation.",
    ],
    ctaText: "Explore R&D Tax Relief",
    ctaLink: "/services/rd-tax-credit-claim",
    icon: Factory,
  },
  {
    id: "tax-planning-higher-earners",
    category: "tax",
    title: "Tax Planning for Higher Earners and Directors",
    tag: "Year-End & Extraction Planning",
    description: (
      <>
        Swindon has many well-paid employees and company directors. A short
        planning review before the tax year ends can keep more of your profit
        and avoid surprises when tax bills fall due.
      </>
    ),
    covers: [
      "The mix of salary, dividends and pension contributions.",
      "The timing of income, bonuses and asset disposals.",
      "Whether your current structure still fits your income.",
      "Cash set aside for tax bills, so deadlines do not become a cash-flow problem.",
    ],
    ctaText: "Tax Planning Services",
    ctaLink: "/services/tax-planning",
    icon: TrendingUp,
  },
];

const workingSteps = [
  {
    step: "01",
    title: "Free Initial Call",
    desc: "A free call about your situation and deadlines.",
  },
  {
    step: "02",
    title: "Secure Onboarding",
    desc: "Secure onboarding: records, software access and any outstanding filings.",
  },
  {
    step: "03",
    title: "Ongoing Support",
    desc: "Ongoing support, with advice by phone, email or video when you need it.",
  },
];

const swindonAreas = [
  "Old Town",
  "Stratton",
  "Highworth",
  "Wroughton",
  "Lydiard",
  "Westlea",
  "Wichelstowe",
  "Shaw",
  "Cricklade",
  "Royal Wootton Bassett",
  "Wiltshire",
];

const faqs = [
  {
    q: "Who are the best accountants in Swindon?",
    a: "The right accountant depends on your situation. Look for a fixed quote, experience with your type of income, quick replies and advice during the year, not only at deadlines. Henleaze Tax Consultancy offers fixed-quote accounting and tax support for Swindon contractors, landlords, sole traders and small businesses, delivered online from Bristol.",
  },
  {
    q: "Do I have to visit an office to work with you?",
    a: "No. We are based in Bristol and have no Swindon office. Everything runs through video calls, phone, email and secure cloud storage.",
  },
  {
    q: "I am leaving a permanent job to contract. What should I sort out first?",
    a: "Decide how you will trade: limited company, umbrella or sole trader. Then have the contract reviewed for IR35 before you sign it. We can also advise on VAT registration timing and how to take pay from the company.",
  },
  {
    q: "Do I need to file a tax return if I have a salary and a rental property?",
    a: "Usually yes, if your rental profits are above the reporting thresholds or you have other untaxed income. We can check your position, complete the return and explain the result.",
  },
  {
    q: "Can a small defence or engineering supplier in Swindon qualify for R&D relief?",
    a: "Possibly. Eligibility depends on whether you are resolving genuine technical uncertainty, not on company size. We will tell you plainly if a claim would not stand up.",
  },
  {
    q: "Can I switch accountants partway through the tax year?",
    a: "Yes. We ask your previous accountant for your records, review where things stand and carry on without breaking any deadline.",
  },
];

const AccountantsInSwindon: React.FC = () => {
  const [activeTab, setActiveTab] = useState<
    "all" | "contractor" | "business" | "landlord" | "tax"
  >("all");
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const filteredServices =
    activeTab === "all"
      ? servicesData
      : servicesData.filter((s) => s.category === activeTab);

  const schemaData = {
    "@context": "https://schema.org",
    "@type": "AccountingService",
    name: "Henleaze Tax Consultancy - Accountants in Swindon",
    image: "https://henleazetaxconsultancy.com/swindon.png",
    url: "https://henleazetaxconsultancy.com/accountants-in-swindon",
    description:
      "Accountants in Swindon for engineers, finance staff and local employees moving into contracting or self-employment. IR35, payroll and Self Assessment help.",
    telephone: "+447949956279",
    email: "info@henleazetaxconsultancy.com",
    areaServed: [
      { "@type": "City", name: "Swindon" },
      { "@type": "AdministrativeArea", name: "Wiltshire" },
    ],
    serviceType: [
      "Contractor Accounting & IR35 Reviews",
      "Small Business Accounting",
      "Landlord Accounting",
      "Personal Tax and Self Assessment",
      "Payroll and HR Services",
      "VAT and Bookkeeping",
      "R&D Tax Relief",
      "Tax Planning",
    ],
    priceRange: "££",
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "09:00",
        closes: "17:30",
      },
    ],
  };

  const faqSchemaData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.a,
      },
    })),
  };

  const breadcrumbSchemaData = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://henleazetaxconsultancy.com/",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Accountants in Swindon",
        item: "https://henleazetaxconsultancy.com/accountants-in-swindon",
      },
    ],
  };

  return (
    <>
      <Helmet>
        <title>Accountants in Swindon | Henleaze Tax Consultancy</title>
        <meta
          name="description"
          content="Accountants in Swindon for engineers, finance staff and local employees moving into contracting or self-employment. IR35, payroll and Self Assessment help."
        />
        <meta
          name="keywords"
          content="accountants in swindon, swindon accountants, contractor accountant swindon, IR35 swindon, small business accountant swindon, landlord accountant swindon, engineering R&D tax relief swindon, self assessment swindon"
        />
        <link
          rel="canonical"
          href="https://henleazetaxconsultancy.com/accountants-in-swindon"
        />
        <meta
          property="og:title"
          content="Accountants in Swindon | Henleaze Tax Consultancy"
        />
        <meta
          property="og:description"
          content="Accountants in Swindon for engineers, finance staff and local employees moving into contracting or self-employment. IR35, payroll and Self Assessment help."
        />
        <meta
          property="og:url"
          content="https://henleazetaxconsultancy.com/accountants-in-swindon"
        />
        <meta property="og:type" content="website" />
        <meta
          property="og:image"
          content="https://henleazetaxconsultancy.com/swindon.png"
        />
        <meta name="twitter:card" content="summary_large_image" />
        <meta
          name="twitter:title"
          content="Accountants in Swindon | Henleaze Tax Consultancy"
        />
        <meta
          name="twitter:description"
          content="Accountants in Swindon for engineers, finance staff and local employees moving into contracting or self-employment. IR35, payroll and Self Assessment help."
        />
        <meta
          name="twitter:image"
          content="https://henleazetaxconsultancy.com/swindon.png"
        />
        <script type="application/ld+json">{JSON.stringify(schemaData)}</script>
        <script type="application/ld+json">{JSON.stringify(faqSchemaData)}</script>
        <script type="application/ld+json">{JSON.stringify(breadcrumbSchemaData)}</script>
      </Helmet>

      <Layout>
        {/* ── HERO ─────────────────────────────────────────────────── */}
        <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 bg-gradient-to-b from-navy via-navy to-slate-900 text-white overflow-hidden">
          <div className="absolute inset-0 opacity-25 pointer-events-none">
            <div className="absolute top-0 right-1/4 w-96 h-96 bg-gold/20 rounded-full blur-3xl animate-pulse" />
            <div className="absolute bottom-0 left-10 w-[500px] h-[500px] bg-blue-600/20 rounded-full blur-3xl" />
          </div>

          <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            {/* Hero Image */}
            <div className="max-w-4xl mx-auto mb-10">
              <div className="relative rounded-3xl overflow-hidden border border-white/20 shadow-2xl group">
                <img
                  src="/swindon.png"
                  alt="Accountants in Swindon for Contractors, Landlords & Growing Businesses - Henleaze Tax Consultancy"
                  className="w-full h-64 sm:h-80 md:h-96 object-cover object-center group-hover:scale-105 transition-transform duration-700"
                  width={1200}
                  height={600}
                  loading="eager"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy/90 via-navy/30 to-transparent flex items-end p-6 sm:p-8">
                  <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-navy/80 backdrop-blur-md border border-gold/40 text-gold text-xs sm:text-sm font-semibold shadow-md">
                    <MapPin className="w-4 h-4 text-gold" />
                    <span>Swindon &amp; Wiltshire &bull; Fixed-Quote Online Support</span>
                    <span className="w-1.5 h-1.5 rounded-full bg-gold animate-ping" />
                  </div>
                </div>
              </div>
            </div>

            <div className="max-w-4xl mx-auto text-center">
              <h1 className="font-display text-3xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white leading-tight mb-6">
                Accountants in Swindon for{" "}
                <span className="text-gold block sm:inline">
                  Contractors, Landlords &amp; Growing Businesses
                </span>
              </h1>

              <p className="text-lg sm:text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed mb-6">
                Swindon has a large base of skilled employees in finance,
                insurance, engineering, manufacturing, healthcare and
                technology. When one of them gets a contract, buys a rental
                property, starts a side business or sets up a company, the tax
                position changes quickly. A PAYE payslip stops being the whole
                picture.
              </p>

              <p className="text-base sm:text-lg text-slate-300 max-w-3xl mx-auto leading-relaxed mb-6">
                Henleaze Tax Consultancy provides fixed-quote accounting and tax
                support for Swindon contractors, landlords, sole traders and
                small businesses. We are based in Bristol and work with Swindon
                clients online through cloud accounting, secure document
                sharing, phone calls and email.
              </p>

              <p className="text-sm sm:text-base text-slate-400 max-w-3xl mx-auto leading-relaxed mb-10">
                We support clients across Swindon, including Old Town, Stratton,
                Highworth, Wroughton, Lydiard, Westlea, Wichelstowe, Shaw,
                Cricklade, Royal Wootton Bassett and nearby parts of Wiltshire.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 mb-12">
                <Button
                  asChild
                  size="lg"
                  className="w-full sm:w-auto bg-gold hover:bg-gold-light text-navy font-bold text-base px-8 py-6 rounded-full shadow-xl hover:shadow-gold/30 hover:scale-105 transition-all duration-300"
                >
                  <Link to="/contact">
                    Talk Through Your Situation
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>

                <Button
                  asChild
                  variant="outline"
                  size="lg"
                  className="w-full sm:w-auto border-white/40 text-black hover:bg-navy hover:text-white font-semibold text-base px-8 py-6 rounded-full transition-all duration-300 cursor-pointer shadow-sm hover:border-gold/60"
                >
                  <a href="#services">
                    Explore Support
                    <ChevronDown className="ml-2 h-5 w-5 text-gold" />
                  </a>
                </Button>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-3xl mx-auto pt-6 border-t border-white/10 text-xs sm:text-sm text-slate-300">
                {[
                  "Fixed Upfront Quotes",
                  "IR35 & Contract Reviews",
                  "Engineering R&D Checks",
                  "100% Online Support",
                ].map((t) => (
                  <div key={t} className="flex items-center justify-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-gold shrink-0" />
                    <span>{t}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── TRUST BAR ─────────────────────────────────────────────── */}
        <TrustBar />

        {/* ── WHICH SITUATION SOUNDS LIKE YOURS? ───────────────────── */}
        <section className="py-20 bg-white relative">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
            <div className="text-center max-w-3xl mx-auto mb-12">
              <span className="text-xs font-extrabold uppercase tracking-widest text-gold bg-gold/10 px-3.5 py-1.5 rounded-full inline-block mb-3 border border-gold/20">
                Tailored Guidance
              </span>
              <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold text-navy tracking-tight">
                Which Situation Sounds Like Yours?
              </h2>
              <div className="w-20 h-1 bg-gold mx-auto mt-4 rounded-full" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
              {situationMatrix.map((item, idx) => {
                const IconComponent = item.icon;
                return (
                  <div
                    key={idx}
                    className="bg-slate-50 border border-slate-200/90 rounded-2xl p-6 shadow-sm hover:border-gold/60 hover:shadow-md transition-all flex flex-col justify-between"
                  >
                    <div>
                      <div className="w-12 h-12 rounded-xl bg-gold/15 flex items-center justify-center text-navy mb-4">
                        <IconComponent className="w-6 h-6 text-gold" />
                      </div>
                      <h3 className="font-display font-bold text-navy text-lg mb-2">
                        {item.situation}
                      </h3>
                      <div className="mb-4">
                        <span className="text-xs font-bold uppercase tracking-wider text-slate-500 block mb-1">
                          The Usual Tax Question:
                        </span>
                        <p className="text-slate-700 text-sm font-medium leading-relaxed">
                          {item.question}
                        </p>
                      </div>
                    </div>
                    <div className="pt-3 border-t border-slate-200">
                      <span className="text-xs font-bold uppercase tracking-wider text-navy block mb-1">
                        Where We Help:
                      </span>
                      <Link
                        to={item.helpLink}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-amber-700 hover:text-amber-600 hover:underline transition-colors"
                      >
                        <span>{item.helpText}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ── SERVICES SECTION ─────────────────────────────────────── */}
        <section
          id="services"
          className="py-24 bg-gradient-to-b from-blue-950 via-slate-900 to-navy text-white relative overflow-hidden"
        >
          <div className="absolute top-10 left-10 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-gold/15 rounded-full blur-3xl pointer-events-none" />

          <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="max-w-3xl mx-auto text-center mb-12">
              <span className="text-xs font-extrabold uppercase tracking-widest text-blue-300 bg-blue-500/20 border border-blue-400/30 px-4 py-1.5 rounded-full inline-block mb-3 shadow-sm">
                Specialist Support
              </span>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white">
                How We Support Swindon Clients
              </h2>
              <p className="text-blue-100/90 text-base sm:text-lg mt-4 max-w-2xl mx-auto">
                Practical accounting, IR35 reviews, landlord tax, R&amp;D checks
                and ongoing business support delivered online from Bristol.
              </p>
              <div className="w-24 h-1.5 bg-gold mx-auto mt-5 rounded-full shadow-lg shadow-gold/30" />
            </div>

            {/* Filter Tabs */}
            <div className="flex flex-wrap items-center justify-center gap-3 mb-14">
              {[
                { key: "all", label: "All Areas" },
                { key: "contractor", label: "Employee to Contractor" },
                { key: "tax", label: "Personal Tax & Directors" },
                { key: "landlord", label: "Landlords" },
                { key: "business", label: "SMEs & Engineering" },
              ].map((tab) => (
                <button
                  key={tab.key}
                  onClick={() => setActiveTab(tab.key as any)}
                  className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all duration-300 cursor-pointer ${
                    activeTab === tab.key
                      ? "bg-gold text-navy shadow-lg shadow-gold/30 font-bold scale-105"
                      : "bg-white/10 text-slate-300 hover:bg-white/20 hover:text-white border border-white/10"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Services Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
              {filteredServices.map((service) => {
                const IconComponent = service.icon;
                return (
                  <div
                    key={service.id}
                    className="bg-slate-900/90 backdrop-blur-xl rounded-2xl p-8 border border-blue-500/20 hover:border-gold/60 shadow-xl hover:shadow-[0_10px_35px_rgba(212,175,55,0.18)] transition-all duration-500 flex flex-col justify-between group hover:-translate-y-2 relative overflow-hidden"
                  >
                    <div className="absolute -top-12 -right-12 w-24 h-24 bg-blue-500/10 rounded-full blur-xl group-hover:bg-gold/20 transition-all duration-500" />

                    <div>
                      <div className="flex items-center justify-between mb-6">
                        <div className="h-14 w-14 rounded-2xl bg-blue-600/20 group-hover:bg-gold flex items-center justify-center text-blue-400 group-hover:text-navy transition-all duration-300 shadow-inner">
                          <IconComponent className="h-7 w-7 transition-transform duration-300 group-hover:scale-110" />
                        </div>
                        <span className="text-[11px] font-bold px-3 py-1 rounded-full bg-gold/15 text-gold border border-gold/30">
                          {service.tag}
                        </span>
                      </div>

                      <h3 className="font-display text-xl font-bold text-white mb-3 group-hover:text-gold transition-colors duration-300">
                        {service.title}
                      </h3>

                      <div className="text-slate-300 text-sm leading-relaxed mb-6">
                        {service.description}
                      </div>

                      <div className="border-t border-white/10 pt-5 mb-6">
                        <p className="text-xs font-bold uppercase tracking-wider text-blue-400 mb-3">
                          We Help With:
                        </p>
                        <ul className="space-y-2.5">
                          {service.covers.map((item, idx) => (
                            <li
                              key={idx}
                              className="flex items-start text-xs sm:text-sm text-slate-200 font-medium"
                            >
                              <CheckCircle2 className="h-4 w-4 text-gold mr-2.5 shrink-0 mt-0.5" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="pt-2 space-y-3">
                      {service.extraLinks && (
                        <div className="flex flex-wrap gap-2 text-xs text-slate-300">
                          {service.extraLinks.map((extra, i) => (
                            <React.Fragment key={extra.to}>
                              <Link
                                to={extra.to}
                                className="text-gold hover:underline font-medium"
                              >
                                {extra.label}
                              </Link>
                              {i < service.extraLinks!.length - 1 && (
                                <span className="text-slate-500">&middot;</span>
                              )}
                            </React.Fragment>
                          ))}
                        </div>
                      )}
                      <Button
                        asChild
                        className="w-full justify-between bg-gold hover:bg-gold-light text-navy font-bold rounded-xl shadow-md hover:shadow-gold/30 hover:scale-[1.02] transition-all duration-300"
                      >
                        <Link to={service.ctaLink}>
                          <span>{service.ctaText}</span>
                          <ChevronRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                        </Link>
                      </Button>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* View All Services Banner */}
            <div className="mt-16 text-center max-w-3xl mx-auto bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-md">
              <p className="text-slate-200 text-sm sm:text-base mb-4">
                Explore our full suite of accounting, payroll, VAT, and tax
                advisory services.
              </p>
              <Button
                asChild
                size="lg"
                className="bg-gold hover:bg-gold-light text-navy font-bold px-8 py-5 rounded-full shadow-lg hover:scale-105 transition-all"
              >
                <Link to="/services">
                  View All Services
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </section>

        {/* ── HOW A FIXED QUOTE WORKS ──────────────────────────────── */}
        <section className="py-20 bg-slate-50 relative">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
            <div className="bg-gradient-to-br from-slate-900 via-navy to-slate-900 text-white rounded-3xl p-8 sm:p-14 shadow-2xl border border-white/10 relative overflow-hidden text-center">
              <div className="absolute -right-20 -top-20 w-60 h-60 bg-gold/20 rounded-full blur-3xl pointer-events-none" />

              <span className="text-xs font-extrabold uppercase tracking-widest text-gold bg-gold/15 px-3.5 py-1.5 rounded-full inline-block mb-4 border border-gold/30">
                Upfront Fixed Pricing
              </span>

              <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold text-white mb-6">
                How a Fixed Quote Works
              </h2>

              <p className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-2xl mx-auto mb-8">
                You get one quote based on what you need, and that is the figure
                you pay. There is no timesheet behind it, so a long call or an
                extra email does not change your invoice. If your situation
                changes, for example you register for VAT or take on staff, we
                explain the revised scope before anything changes.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Button
                  asChild
                  size="lg"
                  className="w-full sm:w-auto bg-gold hover:bg-gold-light text-navy font-bold text-base px-10 py-6 rounded-full shadow-xl hover:shadow-gold/30 hover:scale-105 transition-all duration-300"
                >
                  <Link to="/pricing">
                    See Our Pricing
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>

                <Button
                  asChild
                  variant="outline"
                  size="lg"
                  className="w-full sm:w-auto border-white/40 text-black hover:bg-navy hover:text-white font-semibold text-base px-8 py-6 rounded-full transition-all duration-300 cursor-pointer shadow-sm hover:border-gold/60"
                >
                  <Link to="/contact">Request Your Quote</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* ── WORKING WITH A BRISTOL FIRM FROM SWINDON ─────────────── */}
        <section className="py-20 bg-white relative">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl">
            <div className="text-center max-w-3xl mx-auto mb-14">
              <span className="text-xs font-extrabold uppercase tracking-widest text-gold bg-gold/10 px-3.5 py-1.5 rounded-full inline-block mb-3 border border-gold/20">
                100% Online Delivery
              </span>
              <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold text-navy tracking-tight">
                Working With a Bristol Firm From Swindon
              </h2>
              <div className="w-20 h-1 bg-gold mx-auto mt-4 rounded-full" />
              <p className="mt-4 text-slate-600 text-base sm:text-lg">
                We do not have a Swindon office. Everything runs online, so there
                is no office trip to schedule. Most clients start like this:
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-14">
              {workingSteps.map((step, idx) => (
                <div
                  key={idx}
                  className="bg-slate-50 border border-slate-200 rounded-2xl p-6 shadow-sm hover:border-gold/60 hover:-translate-y-1 transition-all"
                >
                  <span className="font-display text-3xl font-extrabold text-gold block mb-3">
                    {step.step}
                  </span>
                  <h3 className="font-display font-bold text-navy text-lg mb-2">
                    {step.title}
                  </h3>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              ))}
            </div>

            {/* Swindon Area Badges */}
            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 text-center">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
                Supporting Swindon &amp; Surrounding Wiltshire Locations Online
              </p>
              <div className="flex flex-wrap justify-center gap-2">
                {swindonAreas.map((area) => (
                  <span
                    key={area}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-slate-200 text-xs font-semibold text-navy"
                  >
                    <MapPin className="w-3 h-3 text-gold" />
                    {area}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── SWINDON ACCOUNTANT FAQS ──────────────────────────────── */}
        <section className="py-24 bg-gradient-to-b from-navy via-slate-900 to-navy text-white relative overflow-hidden">
          <div className="absolute top-10 right-10 w-80 h-80 bg-blue-600/15 rounded-full blur-3xl pointer-events-none" />
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl relative z-10">
            <div className="text-center mb-16">
              <span className="text-xs font-extrabold uppercase tracking-widest text-gold bg-white/10 border border-gold/30 px-3.5 py-1.5 rounded-full inline-block mb-3">
                Clear Answers
              </span>
              <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-white">
                Swindon Accountant FAQs
              </h2>
              <div className="w-20 h-1 bg-gold mx-auto mt-4 rounded-full" />
            </div>

            <div className="space-y-4">
              {faqs.map((faq, index) => {
                const isOpen = openFaq === index;
                return (
                  <div
                    key={index}
                    className="border border-white/15 rounded-2xl overflow-hidden transition-all duration-300 hover:border-gold/60 shadow-sm bg-white/5 backdrop-blur-md"
                  >
                    <button
                      onClick={() => toggleFaq(index)}
                      className="w-full flex items-center justify-between p-6 text-left hover:bg-white/5 transition-colors cursor-pointer"
                    >
                      <span className="font-display font-bold text-base sm:text-lg text-white pr-4">
                        {faq.q}
                      </span>
                      <ChevronDown
                        className={`h-5 w-5 text-gold shrink-0 transition-transform duration-300 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>

                    {isOpen && (
                      <div className="px-6 pb-6 pt-2 text-slate-300 text-sm sm:text-base leading-relaxed border-t border-white/10">
                        {faq.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ── NEARBY LOCATIONS ─────────────────────────────────────── */}
        <NearbyLocationsSection currentCity="Swindon" />

        {/* ── LATEST BLOGS & GUIDES ─────────────────────────────────── */}
        <LatestBlogsSection />

        {/* ── START WITH ONE CONVERSATION (FINAL CTA) ──────────────── */}
        <section className="py-24 bg-navy text-white relative overflow-hidden">
          <div className="absolute inset-0 opacity-20 pointer-events-none">
            <div className="absolute top-0 right-0 w-[650px] h-[650px] bg-gradient-to-br from-gold via-blue-600 to-navy rounded-full blur-3xl" />
          </div>

          <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center max-w-4xl">
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold text-white mb-6">
              Start With One Conversation
            </h2>

            <p className="text-slate-300 text-lg sm:text-xl max-w-2xl mx-auto leading-relaxed mb-10">
              If you want accountants in Swindon who keep things practical and
              quote a price upfront, send us a message. We will talk through
              your situation and tell you honestly what you need, and you can
              decide afterwards.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <Button
                asChild
                size="lg"
                className="w-full sm:w-auto bg-gold hover:bg-gold-light text-navy font-bold text-base px-10 py-6 rounded-full shadow-xl hover:shadow-gold/30 hover:scale-105 transition-all duration-300"
              >
                <Link to="/contact">
                  Book a Free Consultation
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>

              <a
                href="tel:+447949956279"
                className="inline-flex items-center text-white hover:text-gold font-bold text-lg transition-colors py-3 px-6 rounded-full border border-white/20 hover:border-gold/40 shadow-sm"
              >
                <Phone className="mr-3 h-5 w-5 text-gold" />
                +44 7949 956279
              </a>
            </div>

            <div className="pt-10 flex flex-wrap justify-center items-center gap-6 text-xs text-slate-400">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-gold" /> Free Initial Consultation
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-gold" /> Fixed Quotes Upfront
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-gold" /> No Long-Term Contract Lock-in
              </span>
            </div>
          </div>
        </section>
      </Layout>
    </>
  );
};

export default AccountantsInSwindon;
