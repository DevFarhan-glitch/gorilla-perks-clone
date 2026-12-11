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
  FileText,
  Receipt,
  Sparkles,
  UserCheck,
  TrendingUp,
  Phone,
  FlaskConical,
  Atom,
  Globe,
} from "lucide-react";
import TrustBar from "@/components/home/TrustBar";

interface ServiceItem {
  id: string;
  category: "contractor" | "startup" | "business" | "landlord" | "tax";
  title: string;
  tag: string;
  description: React.ReactNode;
  covers: string[];
  ctaText: string;
  ctaLink: string;
  icon: React.ElementType;
  extraLink?: { label: string; to: string };
}

const oxfordSituations = [
  {
    ifYouAre: "A contractor at a university, hospital or institute",
    question: "Who decides my IR35 status?",
    helpText: "Contractor accounting",
    helpLink: "/services/contractor-accountants",
    icon: Briefcase,
  },
  {
    ifYouAre: "A founder on the Science Park or at Begbroke",
    question: "How do I set up the company before investors arrive?",
    helpText: "Company formation and secretarial",
    helpLink: "/services/company-secretarial-services",
    icon: Atom,
  },
  {
    ifYouAre: "A technical firm near Harwell, Culham or Milton Park",
    question: "Could our work count as R&D?",
    helpText: "R&D tax relief",
    helpLink: "/services/rd-tax-credit-claim",
    icon: FlaskConical,
  },
  {
    ifYouAre: "A café, shop or practice on Cowley Road or in Summertown",
    question: "Can I see my numbers monthly?",
    helpText: "Small business accounting",
    helpLink: "/services/small-business-accountants",
    icon: Building2,
  },
  {
    ifYouAre: "A landlord in East Oxford or Headington",
    question: "How is HMO or student-let income taxed?",
    helpText: "Landlord accounting",
    helpLink: "/services/landlord-accountants",
    icon: Home,
  },
  {
    ifYouAre: "An Oxfordshire employer",
    question: "How do I run payroll for my first hire?",
    helpText: "Payroll and HR",
    helpLink: "/services/payroll-and-hr-services",
    icon: Users,
  },
];

const servicesData: ServiceItem[] = [
  {
    id: "oxford-contractors",
    category: "contractor",
    title: "Contractors at Oxford Universities, Hospitals and Institutes",
    tag: "IR35 & Limited Companies",
    description: (
      <>
        <p className="mb-3">
          Oxford's universities, the hospital sites and the research institutes
          offer a steady flow of fixed-term and project work. If you take it
          through your own limited company, IR35 is the first thing to get
          right.
        </p>
        <p>
          Here's what many contractors miss. If your end client is a public
          body, the client decides your IR35 status, not you. Universities and
          research organisations can fall into that group. You can ask how they
          reached their decision, and we'll compare it with your contract and
          how you actually work.
        </p>
      </>
    ),
    covers: [
      "Set up and run your limited company.",
      "Plan salary, dividends and pension contributions.",
      "Handle VAT, payroll, annual accounts and Corporation Tax.",
      "File your Self Assessment return.",
    ],
    ctaText: "Explore Contractor Accounting",
    ctaLink: "/services/contractor-accountants",
    extraLink: { label: "Our IR35 guide", to: "/what-is-ir35-uk" },
    icon: Briefcase,
  },
  {
    id: "startups-spinouts",
    category: "startup",
    title: "Startups and Spinouts at Oxford Science Park, Begbroke and Harwell",
    tag: "Investor-Ready Finances",
    description: (
      <>
        New companies often grow out of research at the University of Oxford,
        Begbroke Science Park, Oxford Science Park or the Harwell and Culham
        campuses. These companies need clean records from the start. Investors
        arrive, shareholders change, and untidy Companies House filings become a
        problem at exactly the wrong moment.
      </>
    ),
    covers: [
      "Company formation and a clear share structure.",
      "Confirmation statements and director or shareholder changes.",
      "Cloud bookkeeping that's ready for investors.",
      "Management figures and cash flow forecasts.",
      "Part-time finance support when the books outgrow your evenings.",
    ],
    ctaText: "Outsourced Accounting",
    ctaLink: "/services/outsourced-accounting-services",
    extraLink: { label: "Company secretarial services", to: "/services/company-secretarial-services" },
    icon: Atom,
  },
  {
    id: "rd-tax-relief",
    category: "startup",
    title: "R&D Tax Relief Across Oxfordshire",
    tag: "Harwell, Culham & Milton Park",
    description: (
      <>
        <p className="mb-3">
          Oxfordshire has science and technology clusters at Harwell, Culham,
          Milton Park and Oxford Science Park, plus advanced manufacturing in
          towns such as Bicester. Many firms in these places have claimable
          work, and many more assume they don't.
        </p>
        <p>
          We'll test whether your projects seek to resolve genuine scientific or
          technological uncertainty, then prepare the technical and financial
          case if they do. Companies claiming for the first time usually have to
          notify HMRC in advance, so speak to us early. If a claim wouldn't
          stand up, we'll tell you.
        </p>
      </>
    ),
    covers: [
      "Testing projects against HMRC scientific & technological uncertainty criteria.",
      "Early guidance on mandatory HMRC advance claim notifications.",
      "Preparing technical narratives and qualifying expenditure schedules.",
      "Honest eligibility reviews before committing to a submission.",
    ],
    ctaText: "R&D Tax Credit Services",
    ctaLink: "/services/rd-tax-credit-claim",
    icon: FlaskConical,
  },
  {
    id: "selling-overseas",
    category: "business",
    title: "Selling Services Overseas from Oxford",
    tag: "Cross-Border VAT & MTD",
    description: (
      <>
        Research and software firms often sell abroad. That raises "place of
        supply" questions that a plain VAT return doesn't cover. We'll work out
        how your sales should be treated, register you at the right time, file
        your returns and keep your digital records in line with HMRC rules.
      </>
    ),
    covers: [
      "Place of supply VAT assessments for international clients.",
      "Timely VAT registration and Making Tax Digital filing.",
      "Digital bookkeeping & cross-border transaction tracking.",
      "Ongoing HMRC compliance and audit-ready financial records.",
    ],
    ctaText: "VAT and Bookkeeping",
    ctaLink: "/services/vat-and-bookkeeping-accounting-services",
    icon: Globe,
  },
  {
    id: "oxford-shops-practices",
    category: "business",
    title: "Oxford Shops, Practices and Agencies",
    tag: "Cowley Rd, Summertown & Jericho",
    description: (
      <>
        <p className="mb-3">
          Cafes on Cowley Road, practices in Summertown, studios in Jericho and
          agencies across the city need figures that are ready when decisions
          are. As your small business accountant in Oxford, we provide regular
          bookkeeping, VAT, payroll, annual accounts and simple reports. You'll
          see how the business is doing as you go.
        </p>
        <p>
          When you take on your first employee, we also handle payslips, pension
          auto-enrolment and your monthly HMRC reports.
        </p>
      </>
    ),
    covers: [
      "Regular cloud bookkeeping, VAT returns and annual accounts.",
      "Simple monthly management reports for real-time visibility.",
      "Employee payslips, pension auto-enrolment and RTI reporting.",
      "Corporation Tax preparation and Companies House submissions.",
    ],
    ctaText: "Small Business Accounting",
    ctaLink: "/services/small-business-accountants",
    extraLink: { label: "Payroll and HR services", to: "/services/payroll-and-hr-services" },
    icon: Building2,
  },
  {
    id: "oxford-landlords",
    category: "landlord",
    title: "Landlords in East Oxford, Cowley, Headington and Jericho",
    tag: "HMO & Student Lets",
    description: (
      <>
        <p className="mb-3">
          Oxford has a large student and sharer rental market, centred on East
          Oxford, Cowley Road, Iffley Road, Headington and Jericho. Demand comes
          from both universities, hospital staff and young professionals.
        </p>
        <p>
          Oxford's additional HMO licensing scheme was renewed from January
          2026, so shared-house landlords face compliance costs as well as tax.
          Licensing is a legal matter, but the costs, repairs and fees you incur
          affect your accounts. As your HMO and student landlord accountant in
          Oxford, we'll make sure you claim what you're allowed to and nothing
          you're not.
        </p>
      </>
    ),
    covers: [
      "Rental income and allowable expenses for lets, HMOs and student houses.",
      "The mortgage interest rules, which give a basic-rate tax credit rather than a deduction.",
      "Property bookkeeping and portfolio reporting.",
      "Capital Gains Tax planning before a sale.",
      "Whether to hold property personally or through a company.",
    ],
    ctaText: "Landlord Accounting Services",
    ctaLink: "/services/landlord-accountants",
    icon: Home,
  },
  {
    id: "one-tax-return",
    category: "tax",
    title: "One Tax Return for Everything",
    tag: "Self Assessment & Tax Planning",
    description: (
      <>
        Your day rate, dividends, rental profit and any share sales all land on
        the same Self Assessment return. We'll prepare it and explain each
        figure. If you're a director, we'll also review salary, dividends and
        pension contributions before your year end, while changes still count.
      </>
    ),
    covers: [
      "Consolidated Self Assessment returns for multi-source income.",
      "Dividend, rental profit and share disposal reporting.",
      "Pre-year-end director salary, dividend and pension planning.",
      "Clear tax liability forecasts with zero deadline surprises.",
    ],
    ctaText: "Personal Tax and Self Assessment",
    ctaLink: "/services/personal-tax-and-self-assessment-service",
    extraLink: { label: "Tax planning", to: "/services/tax-planning" },
    icon: UserCheck,
  },
];

const oxfordCoverageAreas = [
  {
    region: "Oxford city",
    places:
      "Headington, Summertown, Jericho, Cowley, Iffley, Marston, Botley, Wolvercote, Littlemore and the city centre.",
  },
  {
    region: "North Oxfordshire",
    places: "Kidlington, Bicester, Woodstock and Banbury.",
  },
  {
    region: "South and west Oxfordshire",
    places: "Abingdon, Didcot, Wantage, Witney and Eynsham.",
  },
  {
    region: "Science and business sites",
    places:
      "Oxford Science Park, Begbroke, Harwell, Culham and Milton Park.",
  },
];

const faqs = [
  {
    q: "Who are the best accountants in Oxford?",
    a: "It depends on your work. Look for a fixed price, experience with research-based or student-let income, and quick answers. We work with Oxford contractors, founders, small businesses and landlords, all online from Bristol.",
  },
  {
    q: "Do I need to travel to meet you in Oxford?",
    a: "No. We don't have an Oxford office. Everything happens through video calls, phone, email and secure document sharing.",
  },
  {
    q: "I'm a contractor at an Oxford university or hospital. Who decides my IR35 status?",
    a: "If your end client is a public body, the client makes the decision. Universities, hospitals and research organisations can fall into that group. You can ask how they reached it, and we'll compare it with your contract and real working practices.",
  },
  {
    q: "Can a University of Oxford spinout claim R&D tax relief?",
    a: "Often, yes, if the work seeks to resolve genuine scientific or technological uncertainty. First-time claims usually need advance notification to HMRC, so speak to us early.",
  },
  {
    q: "Can you help a startup on Oxford Science Park or at Harwell?",
    a: "Yes. We handle company formation, Companies House filings, bookkeeping, VAT, payroll and R&D claims. We can also keep your records clean and investor-ready as shareholders change.",
  },
  {
    q: "Does Oxford's HMO licensing affect my tax return?",
    a: "Licence fees and some compliance costs may be allowable expenses, but it depends on the cost. Capital improvements are treated differently from repairs. Send us the details and we'll tell you how each item should be reported.",
  },
];

const AccountantsInOxford: React.FC = () => {
  const [activeTab, setActiveTab] = useState<
    "all" | "contractor" | "startup" | "business" | "landlord" | "tax"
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
    name: "Henleaze Tax Consultancy - Accountants in Oxford",
    image: "https://henleazetaxconsultancy.com/oxford.png",
    url: "https://henleazetaxconsultancy.com/accountants-in-oxford",
    description:
      "Accountants in Oxford for research contractors, spinout founders, small businesses and landlords. Fixed quotes, IR35 checks, R&D relief & VAT, all online.",
    telephone: "+447949956279",
    email: "info@henleazetaxconsultancy.com",
    areaServed: [
      { "@type": "City", name: "Oxford" },
      { "@type": "AdministrativeArea", name: "Oxfordshire" },
    ],
    serviceType: [
      "Contractor Accounting & IR35 Checks",
      "Startup & Spinout Accounting",
      "R&D Tax Relief",
      "Overseas VAT & Bookkeeping",
      "Small Business Accounting",
      "HMO & Student Landlord Accounting",
      "Payroll & HR",
      "Personal Tax & Self Assessment",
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
        name: "Accountants in Oxford",
        item: "https://henleazetaxconsultancy.com/accountants-in-oxford",
      },
    ],
  };

  return (
    <>
      <Helmet>
        <title>Accountants in Oxford | Henleaze Tax Consultancy</title>
        <meta
          name="description"
          content="Accountants in Oxford for research contractors, spinout founders, small businesses and landlords. Fixed quotes, IR35 checks, R&D relief & VAT, all online."
        />
        <meta
          name="keywords"
          content="accountants in oxford, oxford accountants, contractor accountant oxford, startup accountant oxford, spinout R&D tax relief oxford, landlord accountant oxford, HMO tax oxford, cowley road accountant"
        />
        <link
          rel="canonical"
          href="https://henleazetaxconsultancy.com/accountants-in-oxford"
        />
        <meta
          property="og:title"
          content="Accountants in Oxford | Henleaze Tax Consultancy"
        />
        <meta
          property="og:description"
          content="Accountants in Oxford for research contractors, spinout founders, small businesses and landlords. Fixed quotes, IR35 checks, R&D relief & VAT, all online."
        />
        <meta
          property="og:url"
          content="https://henleazetaxconsultancy.com/accountants-in-oxford"
        />
        <meta property="og:type" content="website" />
        <meta
          property="og:image"
          content="https://henleazetaxconsultancy.com/oxford.png"
        />
        <meta name="twitter:card" content="summary_large_image" />
        <meta
          name="twitter:title"
          content="Accountants in Oxford | Henleaze Tax Consultancy"
        />
        <meta
          name="twitter:description"
          content="Accountants in Oxford for research contractors, spinout founders, small businesses and landlords. Fixed quotes, IR35 checks, R&D relief & VAT, all online."
        />
        <meta
          name="twitter:image"
          content="https://henleazetaxconsultancy.com/oxford.png"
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
                  src="/oxford.png"
                  alt="Accountants in Oxford for Researchers, Founders, Contractors & Landlords - Henleaze Tax Consultancy"
                  className="w-full h-64 sm:h-80 md:h-96 object-cover object-center group-hover:scale-105 transition-transform duration-700"
                  width={1200}
                  height={600}
                  loading="eager"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy/90 via-navy/30 to-transparent flex items-end p-6 sm:p-8">
                  <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-navy/80 backdrop-blur-md border border-gold/40 text-gold text-xs sm:text-sm font-semibold shadow-md">
                    <MapPin className="w-4 h-4 text-gold" />
                    <span>Oxford &amp; Oxfordshire &bull; Fixed-Price Online Support</span>
                    <span className="w-1.5 h-1.5 rounded-full bg-gold animate-ping" />
                  </div>
                </div>
              </div>
            </div>

            <div className="max-w-4xl mx-auto text-center">
              <h1 className="font-display text-3xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white leading-tight mb-6">
                Accountants in Oxford for{" "}
                <span className="text-gold block sm:inline">
                  Researchers, Founders, Contractors &amp; Landlords
                </span>
              </h1>

              <p className="text-lg sm:text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed mb-6">
                Oxford is a small city with an unusual mix of people: university
                researchers, hospital and science staff, founders of the science
                parks, shop owners on Cowley Road and landlords letting shared
                houses in East Oxford and Headington. Their accounts rarely look
                alike, and a generic accountant can miss what matters to each.
              </p>

              <p className="text-base sm:text-lg text-slate-300 max-w-3xl mx-auto leading-relaxed mb-6">
                Henleaze Tax Consultancy provides accounting and tax support for
                Oxford contractors, startup founders, small businesses and
                landlords. We're based in Bristol and work with you online by
                video call, phone, email and cloud software. Every job is quoted
                at a fixed price before we start.
              </p>

              <p className="text-sm sm:text-base text-slate-400 max-w-3xl mx-auto leading-relaxed mb-10">
                We look after clients across Oxford, including Headington,
                Summertown, Jericho, Cowley, Iffley, Marston, Botley and
                Wolvercote. We also work across Oxfordshire in Kidlington,
                Abingdon, Witney, Bicester, Didcot and Wantage.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 mb-12">
                <Button
                  asChild
                  size="lg"
                  className="w-full sm:w-auto bg-gold hover:bg-gold-light text-navy font-bold text-base px-8 py-6 rounded-full shadow-xl hover:shadow-gold/30 hover:scale-105 transition-all duration-300"
                >
                  <Link to="/contact">
                    Tell Us What You're Working On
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
                    Explore Services
                    <ChevronDown className="ml-2 h-5 w-5 text-gold" />
                  </a>
                </Button>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-3xl mx-auto pt-6 border-t border-white/10 text-xs sm:text-sm text-slate-300">
                {[
                  "Fixed Upfront Quotes",
                  "Public-Body IR35 Checks",
                  "Spinout & R&D Relief",
                  "HMO & Student Lets",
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

        {/* ── WHICH OXFORD SITUATION IS YOURS? ──────────────────────── */}
        <section className="py-20 bg-white relative">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
            <div className="text-center max-w-3xl mx-auto mb-12">
              <span className="text-xs font-extrabold uppercase tracking-widest text-gold bg-gold/10 px-3.5 py-1.5 rounded-full inline-block mb-3 border border-gold/20">
                Oxford Situations
              </span>
              <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold text-navy tracking-tight">
                Which Oxford Situation is Yours?
              </h2>
              <div className="w-20 h-1 bg-gold mx-auto mt-4 rounded-full" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
              {oxfordSituations.map((item, idx) => {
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
                      <p className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">
                        If you are…
                      </p>
                      <h3 className="font-display font-bold text-navy text-lg mb-3">
                        {item.ifYouAre}
                      </h3>
                      <div className="mb-4">
                        <span className="text-xs font-bold uppercase tracking-wider text-slate-500 block mb-1">
                          Oxford-Specific Question:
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
                Oxford Specialist Support
              </span>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white">
                Accounting &amp; Tax Services Across Oxford
              </h2>
              <p className="text-blue-100/90 text-base sm:text-lg mt-4 max-w-2xl mx-auto">
                Tailored support for Oxford universities, science park spinouts,
                R&amp;D firms, Cowley Road businesses, and student/HMO landlords.
              </p>
              <div className="w-24 h-1.5 bg-gold mx-auto mt-5 rounded-full shadow-lg shadow-gold/30" />
            </div>

            {/* Filter Tabs */}
            <div className="flex flex-wrap items-center justify-center gap-3 mb-14">
              {[
                { key: "all", label: "All Support" },
                { key: "contractor", label: "Contractors & IR35" },
                { key: "startup", label: "Spinouts & R&D" },
                { key: "business", label: "Shops, VAT & Payroll" },
                { key: "landlord", label: "HMO & Landlords" },
                { key: "tax", label: "Self Assessment & Directors" },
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
                          How We Help:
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
                      {service.extraLink && (
                        <div>
                          <Link
                            to={service.extraLink.to}
                            className="inline-flex items-center gap-1.5 text-xs font-semibold text-gold hover:underline"
                          >
                            <span>More: {service.extraLink.label}</span>
                            <ArrowRight className="h-3 w-3" />
                          </Link>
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
                Explore our full suite of personal tax, secretarial, and business
                accounting solutions.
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

        {/* ── AREAS WE COVER IN AND AROUND OXFORD ──────────────────── */}
        <section className="py-20 bg-white relative">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
            <div className="text-center max-w-3xl mx-auto mb-14">
              <span className="text-xs font-extrabold uppercase tracking-widest text-gold bg-gold/10 px-3.5 py-1.5 rounded-full inline-block mb-3 border border-gold/20">
                Oxfordshire Coverage
              </span>
              <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold text-navy tracking-tight">
                Areas We Cover In and Around Oxford
              </h2>
              <div className="w-20 h-1 bg-gold mx-auto mt-4 rounded-full" />
              <p className="mt-4 text-slate-600 text-base sm:text-lg">
                We work online with clients across:
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
              {oxfordCoverageAreas.map((area, idx) => (
                <div
                  key={idx}
                  className="bg-slate-50 border border-slate-200 rounded-2xl p-6 shadow-sm hover:border-gold/60 hover:-translate-y-1 transition-all"
                >
                  <MapPin className="w-6 h-6 text-gold mb-3" />
                  <h3 className="font-display font-bold text-navy text-lg mb-2">
                    {area.region}
                  </h3>
                  <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                    {area.places}
                  </p>
                </div>
              ))}
            </div>

            <div className="text-center max-w-2xl mx-auto p-4 rounded-2xl bg-amber-50/80 border border-amber-200/60 text-xs sm:text-sm text-navy font-medium">
              💡 <strong>Please note:</strong> We don't have an Oxford office.
              These are the places where our clients live and work.
            </div>
          </div>
        </section>

        {/* ── A FIXED QUOTE, NOT A RUNNING METER ───────────────────── */}
        <section className="py-20 bg-slate-50 relative">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
            <div className="bg-gradient-to-br from-slate-900 via-navy to-slate-900 text-white rounded-3xl p-8 sm:p-14 shadow-2xl border border-white/10 relative overflow-hidden text-center">
              <div className="absolute -right-20 -top-20 w-60 h-60 bg-gold/20 rounded-full blur-3xl pointer-events-none" />

              <span className="text-xs font-extrabold uppercase tracking-widest text-gold bg-gold/15 px-3.5 py-1.5 rounded-full inline-block mb-4 border border-gold/30">
                Fixed Pricing
              </span>

              <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold text-white mb-6">
                A Fixed Quote, Not a Running Meter
              </h2>

              <p className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-2xl mx-auto mb-8">
                Tell us what you need and we'll quote one price. Nothing is
                billed by the hour, and extra questions don't change it. If
                something material changes, such as registering for VAT or hiring
                staff, we agree a revised price with you before doing any extra
                work.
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
                  <Link to="/contact">Tell Us What You Need</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* ── QUESTIONS OXFORD CLIENTS ASK US (FAQ) ────────────────── */}
        <section className="py-24 bg-gradient-to-b from-navy via-slate-900 to-navy text-white relative overflow-hidden">
          <div className="absolute top-10 right-10 w-80 h-80 bg-blue-600/15 rounded-full blur-3xl pointer-events-none" />
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl relative z-10">
            <div className="text-center mb-16">
              <span className="text-xs font-extrabold uppercase tracking-widest text-gold bg-white/10 border border-gold/30 px-3.5 py-1.5 rounded-full inline-block mb-3">
                Clear Answers
              </span>
              <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-white">
                Questions Oxford Clients Ask Us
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
        <NearbyLocationsSection currentCity="Oxford" />

        {/* ── LATEST BLOGS & GUIDES ─────────────────────────────────── */}
        <LatestBlogsSection />

        {/* ── BRING US THE MESSY VERSION (FINAL CTA) ───────────────── */}
        <section className="py-24 bg-navy text-white relative overflow-hidden">
          <div className="absolute inset-0 opacity-20 pointer-events-none">
            <div className="absolute top-0 right-0 w-[650px] h-[650px] bg-gradient-to-br from-gold via-blue-600 to-navy rounded-full blur-3xl" />
          </div>

          <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center max-w-4xl">
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold text-white mb-6">
              Bring Us the Messy Version
            </h2>

            <p className="text-slate-300 text-lg sm:text-xl max-w-2xl mx-auto leading-relaxed mb-10">
              If you want accountants in Oxford who quote a fixed price and
              explain what they're doing, bring us the messy version of your
              finances. We'll tell you what needs doing, what it costs and
              whether we're the right fit. Then you decide.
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

export default AccountantsInOxford;
