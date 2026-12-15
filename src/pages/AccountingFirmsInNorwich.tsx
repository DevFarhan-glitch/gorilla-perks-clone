import React, { useEffect, useState } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  Calendar,
  Clock,
  User,
  MapPin,
  CheckCircle2,
  Layers,
  Globe,
  Info,
  Building2,
  Briefcase,
  Calculator,
  Receipt,
  Users,
  TrendingUp,
  FileCheck,
} from "lucide-react";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import CompareAccountingFirmsSection from "@/components/common/CompareAccountingFirmsSection";

const sections = [
  { id: "accounting-services-norwich", title: "What Accounting Services Can You Get in Norwich?" },
  { id: "7-firms-comparison", title: "7 Accounting Firms in Norwich to Consider" },
  { id: "ma-partners", title: "1. M+A Partners" },
  { id: "larking-gowen", title: "2. Larking Gowen" },
  { id: "aston-shaw", title: "3. Aston Shaw" },
  { id: "glx-accountants", title: "4. GLX Accountants" },
  { id: "together-accounting", title: "5. Together Accounting" },
  { id: "taxassist-norwich-south", title: "6. TaxAssist Accountants Norwich South" },
  { id: "shaw-co", title: "7. Shaw & Co Accountants" },
  { id: "how-to-choose", title: "How Do You Choose the Right Accountant in Norwich?" },
  { id: "local-vs-remote", title: "Do You Need a Local Accountant or Can You Work Remotely?" },
  { id: "faqs", title: "Frequently Asked Questions" },
  { id: "final-words", title: "Final Words" },
];

const comparisonData = [
  {
    firm: "M+A Partners",
    mainServices: "Accounting, audit, tax and business advice",
    clientFit: "Individuals and businesses",
  },
  {
    firm: "Larking Gowen",
    mainServices: "Accountancy, tax and business advisory",
    clientFit: "Small to large businesses and personal clients",
  },
  {
    firm: "Aston Shaw",
    mainServices: "Accounting, tax and financial management",
    clientFit: "Individuals and businesses",
  },
  {
    firm: "GLX Accountants",
    mainServices: "Accounting, company tax and business advisory",
    clientFit: "Growing and established businesses",
  },
  {
    firm: "Together Accounting",
    mainServices: "Bookkeeping, VAT, payroll and tax",
    clientFit: "Small businesses and owner-managed companies",
  },
  {
    firm: "TaxAssist Accountants Norwich South",
    mainServices: "Accounting, tax returns, payroll and tax planning",
    clientFit: "Individuals and small businesses",
  },
  {
    firm: "Shaw & Co Accountants",
    mainServices: "Accounting, audit and bookkeeping",
    clientFit: "Individuals, sole traders and businesses",
  },
  {
    firm: "Henleaze Tax Consultancy",
    mainServices: "Contractor accounting, small business, bookkeeping, VAT, payroll & tax planning",
    clientFit: "Contractors, sole traders, landlords & SMEs",
  },
];

const faqsData = [
  {
    question: "How do I find a reliable accountant in Norwich?",
    answer:
      "Compare the firm's experience, services, qualifications, communication and fee structure. Check whether it understands your type of income or business and ask for a clear explanation of what its service includes.",
  },
  {
    question: "What services do accountants in Norwich offer?",
    answer:
      "Local accountants provide services such as Self Assessment, company accounts, Corporation Tax, bookkeeping, VAT Returns, payroll and business advice. The range depends on the individual firm.",
  },
  {
    question: "Do small businesses need an accountant?",
    answer:
      "A small business may manage basic records itself, but professional accounting support can help with tax returns, financial reporting, payroll and compliance. The level of support needed depends on the business's structure and complexity.",
  },
  {
    question: "Can I use an accountant outside Norwich?",
    answer:
      "Yes. Many accountants work with clients remotely across the UK using cloud accounting, online meetings and secure document sharing. You should choose a provider that offers suitable communication and support for your needs.",
  },
  {
    question: "Should I choose a chartered accountant or a general accounting firm?",
    answer:
      "A chartered accountant has a recognised professional qualification and may offer a broad range of accounting, audit and advisory expertise. Other accounting firms can also provide valuable services, so compare relevant experience, qualifications and the support you need.",
  },
];

const AccountingFirmsInNorwich: React.FC = () => {
  const [activeSection, setActiveSection] = useState("accounting-services-norwich");
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 130;
      for (const section of sections) {
        const el = document.getElementById(section.id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section.id);
            break;
          }
        }
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const offset = 90;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = el.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;
      window.scrollTo({ top: offsetPosition, behavior: "smooth" });
      setActiveSection(id);
    }
  };

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "Accounting Firms in Norwich: 7 Firms to Compare",
    description:
      "Compare 7 accounting firms in Norwich, explore their services and find the right accountant for personal tax, small business accounting & company finances.",
    image: "https://henleazetaxconsultancy.com/Accounting%20Firms%20in%20Norwich.webp",
    author: {
      "@type": "Organization",
      name: "Henleaze Tax Consultancy",
    },
    publisher: {
      "@type": "Organization",
      name: "Henleaze Tax Consultancy",
      logo: {
        "@type": "ImageObject",
        url: "https://henleazetaxconsultancy.com/logo.jpg",
      },
    },
    datePublished: "2026-12-07",
    dateModified: "2026-12-07",
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": "https://henleazetaxconsultancy.com/accounting-firms-in-norwich",
    },
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqsData.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  const breadcrumbSchema = {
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
        name: "Blog",
        item: "https://henleazetaxconsultancy.com/blog",
      },
      {
        "@type": "ListItem",
        position: 3,
        name: "Accounting Firms in Norwich: 7 Firms to Compare",
        item: "https://henleazetaxconsultancy.com/accounting-firms-in-norwich",
      },
    ],
  };

  return (
    <>
      <Helmet>
        <title>Accounting Firms in Norwich: 7 Firms to Compare</title>
        <meta
          name="description"
          content="Compare 7 accounting firms in Norwich, explore their services and find the right accountant for personal tax, small business accounting & company finances."
        />
        <meta
          name="keywords"
          content="accounting firms in norwich, accountants in norwich, norwich accountants, chartered accountants norwich, small business accountants norwich, accountancy firms norwich"
        />
        <link
          rel="canonical"
          href="https://henleazetaxconsultancy.com/accounting-firms-in-norwich"
        />
        <meta
          property="og:title"
          content="Accounting Firms in Norwich: 7 Firms to Compare"
        />
        <meta
          property="og:description"
          content="Compare 7 accounting firms in Norwich, explore their services and find the right accountant for personal tax, small business accounting & company finances."
        />
        <meta property="og:type" content="article" />
        <meta
          property="og:url"
          content="https://henleazetaxconsultancy.com/accounting-firms-in-norwich"
        />
        <meta
          property="og:image"
          content="https://henleazetaxconsultancy.com/Accounting%20Firms%20in%20Norwich.webp"
        />
        <meta name="twitter:card" content="summary_large_image" />
        <meta
          name="twitter:title"
          content="Accounting Firms in Norwich: 7 Firms to Compare"
        />
        <meta
          name="twitter:description"
          content="Compare 7 accounting firms in Norwich, explore their services and find the right accountant for personal tax, small business accounting & company finances."
        />
        <meta
          name="twitter:image"
          content="https://henleazetaxconsultancy.com/Accounting%20Firms%20in%20Norwich.webp"
        />
        <script type="application/ld+json">{JSON.stringify(articleSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(breadcrumbSchema)}</script>
      </Helmet>

      <Layout>
        {/* ── FEATURED IMAGE ─────────────────────────────────────────── */}
        <div className="w-full shadow-inner bg-gray-50" style={{ paddingTop: "72px" }}>
          <img
            src="/Accounting Firms in Norwich.webp"
            alt="Accounting Firms in Norwich: 7 Firms for Individuals and Businesses"
            className="w-full h-auto max-h-[520px] object-contain bg-gray-50 mx-auto"
          />
        </div>

        {/* ── ARTICLE CONTENT WRAPPER ────────────────────────────────── */}
        <div className="bg-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            {/* Back link */}
            <div className="mb-6">
              <Link
                to="/blog"
                className="inline-flex items-center gap-2 text-sm font-semibold text-gray-700 bg-gray-100 hover:bg-amber-500 hover:text-white border border-gray-200 hover:border-amber-500 px-4 py-2 rounded-full transition-all duration-200 group shadow-sm hover:shadow-md"
              >
                <ArrowLeft className="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-0.5" />
                Back to Blog
              </Link>
            </div>

            {/* Category tag */}
            <div className="mb-4">
              <span className="inline-block text-xs font-semibold uppercase tracking-widest text-amber-700 bg-amber-50 border border-amber-200 rounded px-3 py-1">
                Norwich Accountancy Guide
              </span>
            </div>

            {/* Title (H1) */}
            <h1
              className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight mb-4"
              style={{ fontFamily: "'Georgia', serif" }}
            >
              Accounting Firms in Norwich: 7 Firms for Individuals and Businesses
            </h1>

            {/* Metadata bar */}
            <div className="flex flex-wrap items-center gap-5 text-sm text-gray-500 border-b border-gray-200 pb-6 mb-8">
              <span className="flex items-center gap-1.5">
                <User className="h-4 w-4 text-amber-600" />
                Henleaze Team
              </span>
              <span className="flex items-center gap-1.5">
                <Calendar className="h-4 w-4 text-amber-600" />
                December 2026
              </span>
              <span className="flex items-center gap-1.5">
                <Clock className="h-4 w-4 text-amber-600" />
                9 min read
              </span>
            </div>

            {/* Intro paragraphs */}
            <div className="text-lg text-gray-700 leading-relaxed space-y-4 mb-8">
              <p>
                Finding the right accountant can make managing your finances easier, whether you are self-employed, running a small business or handling your personal tax affairs. Accounting firms in Norwich offer a range of services, from bookkeeping and Self Assessment to company accounts, payroll and business advice.
              </p>
              <p>
                However, not every accountant provides the same level of support. Some firms work with larger organisations and established businesses, while others focus on sole traders, contractors, landlords and smaller companies.
              </p>
              <p>
                In this guide, we explore seven accounting firms in Norwich, their main services and the types of clients they may suit. We also explain what to consider when choosing an accountant and how to compare fees before making a decision.
              </p>
            </div>

            {/* In This Guide (Table of Contents) */}
            <div className="bg-gray-50 border border-gray-200 rounded-xl p-6 mb-12 shadow-sm">
              <h2 className="text-sm font-bold uppercase tracking-widest text-gray-500 mb-4 flex items-center gap-2">
                <Layers className="h-4 w-4 text-amber-600" />
                In This Guide
              </h2>
              <nav>
                <ol className="space-y-2.5">
                  {sections.map((section, idx) => (
                    <li key={section.id}>
                      <button
                        onClick={() => scrollToSection(section.id)}
                        className={`group flex items-baseline gap-3 w-full text-left text-sm transition-colors duration-150 ${activeSection === section.id
                            ? "text-amber-700 font-semibold"
                            : "text-gray-600 hover:text-gray-900"
                          }`}
                      >
                        <span
                          className={`text-xs font-mono shrink-0 w-5 ${activeSection === section.id
                              ? "text-amber-600 font-bold"
                              : "text-gray-400"
                            }`}
                        >
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                        <span className="group-hover:underline underline-offset-2">
                          {section.title}
                        </span>
                        {activeSection === section.id && (
                          <span className="ml-auto shrink-0 w-1.5 h-1.5 rounded-full bg-amber-500 self-center" />
                        )}
                      </button>
                    </li>
                  ))}
                </ol>
              </nav>
            </div>

            {/* Article Body */}
            <div
              className="prose prose-lg prose-gray max-w-none space-y-12"
              style={{ fontFamily: "'Georgia', 'Times New Roman', serif" }}
            >
              {/* ── SECTION 1: WHAT ACCOUNTING SERVICES CAN YOU GET IN NORWICH? ── */}
              <section id="accounting-services-norwich" className="scroll-mt-28">
                <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3">
                  What Accounting Services Can You Get in Norwich?
                </h2>
                <div className="w-12 h-1 bg-amber-500 mb-6 rounded" />

                <p className="text-gray-700 leading-relaxed mb-4">
                  Accountants in Norwich provide financial, tax and business support to individuals and organisations. The services you need will depend on your income, business structure and reporting responsibilities.
                </p>

                <p className="text-gray-700 leading-relaxed mb-4 font-semibold">
                  Common accounting services include:
                </p>

                <div className="not-prose bg-gray-50 rounded-xl border border-gray-200 p-6 space-y-3.5 my-6">
                  {[
                    {
                      icon: Calculator,
                      label: "Personal Tax and Self Assessment:",
                      desc: "Preparing tax returns, calculating tax liabilities and helping individuals meet HMRC deadlines.",
                    },
                    {
                      icon: Building2,
                      label: "Small Business Accounting:",
                      desc: "Managing accounts, reviewing business performance and supporting financial planning.",
                    },
                    {
                      icon: FileCheck,
                      label: "Limited Company Accounts:",
                      desc: "Preparing annual accounts, Corporation Tax Returns and maintaining financial records.",
                    },
                    {
                      icon: Receipt,
                      label: "Bookkeeping and VAT:",
                      desc: "Recording transactions, reconciling accounts and preparing VAT Returns.",
                    },
                    {
                      icon: Users,
                      label: "Payroll Services:",
                      desc: "Processing employee wages, calculating deductions and managing payroll reporting.",
                    },
                    {
                      icon: TrendingUp,
                      label: "Tax Planning and Business Advice:",
                      desc: "Reviewing financial decisions, identifying suitable tax planning opportunities and supporting business growth.",
                    },
                  ].map((item, i) => {
                    const IconComponent = item.icon;
                    return (
                      <div key={i} className="flex items-start gap-3">
                        <IconComponent className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" />
                        <span className="text-gray-800 text-sm sm:text-base leading-relaxed">
                          <strong>{item.label}</strong> {item.desc}
                        </span>
                      </div>
                    );
                  })}
                </div>

                <p className="text-gray-700 leading-relaxed m-0">
                  When comparing accountancy firms in Norwich, it is worth checking whether the provider offers the services you need now and whether it can support your business as it grows.
                </p>
              </section>

              {/* ── SECTION 2: 7 ACCOUNTING FIRMS IN NORWICH TO CONSIDER ── */}
              <section id="7-firms-comparison" className="scroll-mt-28">
                <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3">
                  7 Accounting Firms in Norwich to Consider
                </h2>
                <div className="w-12 h-1 bg-amber-500 mb-6 rounded" />

                <p className="text-gray-700 leading-relaxed mb-6">
                  The following firms have Norwich offices and offer accounting or related financial services. This is a comparison guide rather than a formal ranking, as the right firm will depend on your circumstances and requirements.
                </p>

                {/* Other Image */}
                <div className="not-prose my-8 rounded-xl overflow-hidden shadow-md border border-gray-200 bg-gray-50">
                  <img
                    src="/Top 7 Accounting Firms in Norwich.webp"
                    alt="7 Accounting Firms in Norwich to Consider"
                    className="w-full h-auto max-h-[460px] object-contain mx-auto"
                  />
                  <div className="p-3 bg-gray-100 text-center text-xs sm:text-sm text-gray-600 font-medium">
                    Overview of seven accountancy practices operating across Norwich and Norfolk.
                  </div>
                </div>

                {/* Comparison Table */}
                <div className="overflow-x-auto not-prose my-6 rounded-xl border border-gray-200 shadow-sm bg-white">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-amber-50 border-b border-amber-200 text-gray-900">
                        <th className="py-3.5 px-4 font-bold text-sm sm:text-base">Firm</th>
                        <th className="py-3.5 px-4 font-bold text-sm sm:text-base">Main services</th>
                        <th className="py-3.5 px-4 font-bold text-sm sm:text-base">Potential client fit</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100 text-sm sm:text-base">
                      {comparisonData.map((row, index) => (
                        <tr
                          key={index}
                          className={
                            row.firm.includes("Henleaze")
                              ? "bg-amber-50/40 hover:bg-amber-50/60 font-medium"
                              : index % 2 === 0
                                ? "bg-white hover:bg-gray-50/80"
                                : "bg-gray-50/40 hover:bg-gray-50"
                          }
                        >
                          <td className="py-3 px-4 font-bold text-gray-900">
                            {row.firm.includes("Henleaze") ? (
                              <span className="text-amber-800 flex items-center gap-1.5">
                                {row.firm}
                                <span className="text-xs bg-amber-100 text-amber-800 px-2 py-0.5 rounded-full font-semibold">
                                  Remote
                                </span>
                              </span>
                            ) : (
                              row.firm
                            )}
                          </td>
                          <td className="py-3 px-4 text-gray-700">{row.mainServices}</td>
                          <td className="py-3 px-4 text-gray-600">{row.clientFit}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>

              {/* ── SECTION 3: THE 7 FIRMS IN DETAIL ───────────────────── */}
              <div className="pt-2">
                <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3">
                  The 7 Firms in Detail
                </h2>
                <div className="w-12 h-1 bg-amber-500 mb-8 rounded" />
              </div>

              {/* Firm 1: M+A Partners */}
              <section id="ma-partners" className="scroll-mt-28">
                <div className="not-prose bg-white rounded-xl border border-gray-200 p-6 sm:p-7 shadow-sm mb-8 hover:shadow-md transition-shadow">
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                    <h3 className="text-xl sm:text-2xl font-bold text-gray-900">
                      1. M+A Partners
                    </h3>
                    <span className="text-xs font-semibold px-2.5 py-1 bg-blue-50 text-blue-700 border border-blue-200 rounded-full">
                      Chartered Accountancy &amp; Tax Advisory
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600 bg-gray-50 p-3 rounded-lg mb-4">
                    <div className="flex items-start gap-2">
                      <MapPin className="h-4 w-4 text-amber-600 shrink-0 mt-0.5" />
                      <span>7 The Close, Norwich, NR1 4DJ</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-amber-700 hover:underline">
                      <Globe className="h-3.5 w-3.5" />
                      <a href="https://mapartners.co.uk" target="_blank" rel="noopener noreferrer">
                        mapartners.co.uk
                      </a>
                    </div>
                  </div>

                  <p className="text-gray-700 text-base leading-relaxed mb-4">
                    M+A Partners is an established chartered accountancy and tax advisory firm with a Norwich office in Cathedral Close. The firm supports clients ranging from start-ups and sole traders to established businesses and private individuals.
                  </p>

                  <p className="text-gray-700 text-base leading-relaxed m-0">
                    Its services cover accounts preparation, tax returns, payroll, VAT, corporate taxation, business start-ups, inheritance tax planning and corporate finance. It may be worth considering for clients who want access to a broad range of accountancy and advisory expertise.
                  </p>
                </div>
              </section>

              {/* Firm 2: Larking Gowen */}
              <section id="larking-gowen" className="scroll-mt-28">
                <div className="not-prose bg-white rounded-xl border border-gray-200 p-6 sm:p-7 shadow-sm mb-8 hover:shadow-md transition-shadow">
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                    <h3 className="text-xl sm:text-2xl font-bold text-gray-900">
                      2. Larking Gowen
                    </h3>
                    <span className="text-xs font-semibold px-2.5 py-1 bg-purple-50 text-purple-700 border border-purple-200 rounded-full">
                      Regional Chartered Practice
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600 bg-gray-50 p-3 rounded-lg mb-4">
                    <div className="flex items-start gap-2">
                      <MapPin className="h-4 w-4 text-amber-600 shrink-0 mt-0.5" />
                      <span>Prospect House, Rouen Road, Norwich, NR1 1RE</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-amber-700 hover:underline">
                      <Globe className="h-3.5 w-3.5" />
                      <a href="https://larking-gowen.co.uk" target="_blank" rel="noopener noreferrer">
                        larking-gowen.co.uk
                      </a>
                    </div>
                  </div>

                  <p className="text-gray-700 text-base leading-relaxed mb-4">
                    Larking Gowen is a chartered accountancy and business advisory firm with a long-established Norwich presence. It works with small, medium and large businesses, as well as personal clients who need accounting and tax support.
                  </p>

                  <p className="text-gray-700 text-base leading-relaxed m-0">
                    Its services include accountancy, tax advice and wider business support. The firm's range of expertise makes it an option for organisations looking for more than routine accounts preparation, including ongoing professional advice as their financial needs develop.
                  </p>
                </div>
              </section>

              {/* Firm 3: Aston Shaw */}
              <section id="aston-shaw" className="scroll-mt-28">
                <div className="not-prose bg-white rounded-xl border border-gray-200 p-6 sm:p-7 shadow-sm mb-8 hover:shadow-md transition-shadow">
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                    <h3 className="text-xl sm:text-2xl font-bold text-gray-900">
                      3. Aston Shaw
                    </h3>
                    <span className="text-xs font-semibold px-2.5 py-1 bg-emerald-50 text-emerald-700 border border-emerald-200 rounded-full">
                      East Anglia Advisory
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600 bg-gray-50 p-3 rounded-lg mb-4">
                    <div className="flex items-start gap-2">
                      <MapPin className="h-4 w-4 text-amber-600 shrink-0 mt-0.5" />
                      <span>The Union Building, 51–59 Rose Lane, Norwich, NR1 1BY</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-amber-700 hover:underline">
                      <Globe className="h-3.5 w-3.5" />
                      <a href="https://astonshaw.co.uk" target="_blank" rel="noopener noreferrer">
                        astonshaw.co.uk
                      </a>
                    </div>
                  </div>

                  <p className="text-gray-700 text-base leading-relaxed mb-4">
                    Aston Shaw is an accountancy practice serving individuals, sole traders and business owners across East Anglia. Its approach includes providing clients with a dedicated team of advisers and accountants to help with financial and business matters.
                  </p>

                  <p className="text-gray-700 text-base leading-relaxed m-0">
                    The firm offers support ranging from personal tax returns to business accounting and financial management. It may suit clients looking for ongoing accounting support alongside advice on wider business decisions.
                  </p>
                </div>
              </section>

              {/* Firm 4: GLX Accountants */}
              <section id="glx-accountants" className="scroll-mt-28">
                <div className="not-prose bg-white rounded-xl border border-gray-200 p-6 sm:p-7 shadow-sm mb-8 hover:shadow-md transition-shadow">
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                    <h3 className="text-xl sm:text-2xl font-bold text-gray-900">
                      4. GLX Accountants
                    </h3>
                    <span className="text-xs font-semibold px-2.5 py-1 bg-indigo-50 text-indigo-700 border border-indigo-200 rounded-full">
                      Independent Commercial Practice
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600 bg-gray-50 p-3 rounded-lg mb-4">
                    <div className="flex items-start gap-2">
                      <MapPin className="h-4 w-4 text-amber-600 shrink-0 mt-0.5" />
                      <span>69–75 Thorpe Road, Norwich, NR1 1UA</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-amber-700 hover:underline">
                      <Globe className="h-3.5 w-3.5" />
                      <a href="https://glx.co.uk" target="_blank" rel="noopener noreferrer">
                        glx.co.uk
                      </a>
                    </div>
                  </div>

                  <p className="text-gray-700 text-base leading-relaxed mb-4">
                    GLX is an independent firm of chartered accountants based in Norwich, serving businesses locally and across the UK. It focuses on commercially minded accountancy and advisory support, helping organisations manage financial challenges and plan for growth.
                  </p>

                  <p className="text-gray-700 text-base leading-relaxed m-0">
                    Its services include accountancy, limited company accounts and tax, as well as outsourced finance director support. This may be useful for businesses that need help with financial planning and decision-making in addition to compliance work.
                  </p>
                </div>
              </section>

              {/* Firm 5: Together Accounting */}
              <section id="together-accounting" className="scroll-mt-28">
                <div className="not-prose bg-white rounded-xl border border-gray-200 p-6 sm:p-7 shadow-sm mb-8 hover:shadow-md transition-shadow">
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                    <h3 className="text-xl sm:text-2xl font-bold text-gray-900">
                      5. Together Accounting
                    </h3>
                    <span className="text-xs font-semibold px-2.5 py-1 bg-teal-50 text-teal-700 border border-teal-200 rounded-full">
                      Owner-Managed &amp; Cloud Accounting
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600 bg-gray-50 p-3 rounded-lg mb-4">
                    <div className="flex items-start gap-2">
                      <MapPin className="h-4 w-4 text-amber-600 shrink-0 mt-0.5" />
                      <span>17–19 St Georges Street, Norwich, NR3 1AB</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-amber-700 hover:underline">
                      <Globe className="h-3.5 w-3.5" />
                      <a href="https://togetheraccounting.co.uk" target="_blank" rel="noopener noreferrer">
                        togetheraccounting.co.uk
                      </a>
                    </div>
                  </div>

                  <p className="text-gray-700 text-base leading-relaxed mb-4">
                    Together Accounting provides accountancy services to small businesses in Norwich. Its services include bookkeeping, VAT, payroll, Self Assessment, tax returns and support with business finances.
                  </p>

                  <p className="text-gray-700 text-base leading-relaxed m-0">
                    The firm also offers finance director support and works with accounting software such as Xero and QuickBooks. It may be a suitable option for owner-managed businesses that want help with routine accounting and ongoing financial management without handling everything in-house.
                  </p>
                </div>
              </section>

              {/* Firm 6: TaxAssist Accountants Norwich South */}
              <section id="taxassist-norwich-south" className="scroll-mt-28">
                <div className="not-prose bg-white rounded-xl border border-gray-200 p-6 sm:p-7 shadow-sm mb-8 hover:shadow-md transition-shadow">
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                    <h3 className="text-xl sm:text-2xl font-bold text-gray-900">
                      6. TaxAssist Accountants Norwich South
                    </h3>
                    <span className="text-xs font-semibold px-2.5 py-1 bg-amber-50 text-amber-700 border border-amber-200 rounded-full">
                      Small Business &amp; Personal Tax
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600 bg-gray-50 p-3 rounded-lg mb-4">
                    <div className="flex items-start gap-2">
                      <MapPin className="h-4 w-4 text-amber-600 shrink-0 mt-0.5" />
                      <span>113–119 Ber Street, Norwich, NR1 3EY</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-amber-700 hover:underline">
                      <Globe className="h-3.5 w-3.5" />
                      <a
                        href="https://taxassist.co.uk/accountants/norwich-south"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        taxassist.co.uk/accountants/norwich-south
                      </a>
                    </div>
                  </div>

                  <p className="text-gray-700 text-base leading-relaxed mb-4">
                    TaxAssist Accountants Norwich South provides accounting and tax services to individuals and businesses in the local area. Its client groups include start-ups, sole traders, limited companies, contractors, freelancers, landlords and individual taxpayers.
                  </p>

                  <p className="text-gray-700 text-base leading-relaxed m-0">
                    Services include business accounting, tax returns, tax planning and payroll. The firm may be worth considering for smaller businesses and individuals looking for ongoing accounting support and practical help with their tax responsibilities.
                  </p>
                </div>
              </section>

              {/* Firm 7: Shaw & Co Accountants */}
              <section id="shaw-co" className="scroll-mt-28">
                <div className="not-prose bg-white rounded-xl border border-gray-200 p-6 sm:p-7 shadow-sm mb-8 hover:shadow-md transition-shadow">
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                    <h3 className="text-xl sm:text-2xl font-bold text-gray-900">
                      7. Shaw &amp; Co Accountants
                    </h3>
                    <span className="text-xs font-semibold px-2.5 py-1 bg-cyan-50 text-cyan-700 border border-cyan-200 rounded-full">
                      Local Accountancy Practice
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600 bg-gray-50 p-3 rounded-lg mb-4">
                    <div className="flex items-start gap-2">
                      <MapPin className="h-4 w-4 text-amber-600 shrink-0 mt-0.5" />
                      <span>3 Colegate, Norwich, NR3 1BN</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-amber-700 hover:underline">
                      <Globe className="h-3.5 w-3.5" />
                      <a href="https://shawco.co.uk" target="_blank" rel="noopener noreferrer">
                        shawco.co.uk
                      </a>
                    </div>
                  </div>

                  <p className="text-gray-700 text-base leading-relaxed mb-4">
                    Shaw &amp; Co is a Norwich-based accountancy practice offering accounting, audit, bookkeeping and business-related services. Its local office provides an option for individuals and businesses seeking support with their financial records and reporting obligations.
                  </p>

                  <p className="text-gray-700 text-base leading-relaxed m-0">
                    The firm may be suitable for sole traders, owner-managed businesses and clients looking for accounting support from a local practice. Before appointing an accountant, it is worth discussing your specific requirements to confirm the firm's current service scope and fees.
                  </p>
                </div>
              </section>

              {/* ── SECTION 4: HOW DO YOU CHOOSE THE RIGHT ACCOUNTANT IN NORWICH? ── */}
              <section id="how-to-choose" className="scroll-mt-28">
                <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3">
                  How Do You Choose the Right Accountant in Norwich?
                </h2>
                <div className="w-12 h-1 bg-amber-500 mb-6 rounded" />

                <p className="text-gray-700 leading-relaxed mb-4">
                  The right accountant should understand your financial situation, offer the services you need and communicate clearly about costs and responsibilities. Comparing a few providers before making a decision can help you find a suitable long-term working relationship.
                </p>

                <p className="text-gray-700 leading-relaxed mb-4 font-semibold">
                  Consider the following points:
                </p>

                <div className="not-prose bg-gray-50 rounded-xl border border-gray-200 p-6 space-y-3.5 my-6">
                  {[
                    {
                      label: "Experience:",
                      desc: "Ask whether the accountant regularly works with clients in your industry or business structure.",
                    },
                    {
                      label: "Services:",
                      desc: "Check whether bookkeeping, VAT, payroll, annual accounts and tax planning are included or charged separately.",
                    },
                    {
                      label: "Fees:",
                      desc: "Request a clear breakdown of charges and understand what is covered by any fixed-fee package.",
                    },
                    {
                      label: "Communication:",
                      desc: "Find out who will handle your account, how quickly they normally respond and whether meetings are available.",
                    },
                    {
                      label: "Professional credentials:",
                      desc: "Check relevant qualifications and professional body membership where applicable.",
                    },
                    {
                      label: "Software and reporting:",
                      desc: "Ask how records are shared, whether cloud accounting is supported and how you will receive financial updates.",
                    },
                  ].map((item, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <CheckCircle2 className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" />
                      <span className="text-gray-800 text-sm sm:text-base leading-relaxed">
                        <strong>{item.label}</strong> {item.desc}
                      </span>
                    </div>
                  ))}
                </div>

                <p className="text-gray-700 leading-relaxed mb-4">
                  A good accountant should help you understand your obligations and explain financial matters in a way that supports informed decisions.
                </p>

                <div className="not-prose bg-amber-50/70 border-l-4 border-amber-500 rounded-r-xl p-5 my-6 flex items-start gap-3">
                  <Info className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" />
                  <p className="text-sm sm:text-base text-gray-800 leading-relaxed m-0">
                    <strong>Tip:</strong> When comparing quotes, check whether year-end accounts, Self Assessment returns, and ongoing software licences are included in the monthly fee or billed separately.
                  </p>
                </div>
              </section>

              {/* ── SECTION 5: DO YOU NEED A LOCAL ACCOUNTANT OR CAN YOU WORK REMOTELY? ── */}
              <section id="local-vs-remote" className="scroll-mt-28">
                <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3">
                  Do You Need a Local Accountant or Can You Work Remotely?
                </h2>
                <div className="w-12 h-1 bg-amber-500 mb-6 rounded" />

                <p className="text-gray-700 leading-relaxed mb-4">
                  You do not always need an accountant with an office in your city. Many accounting services can be provided remotely through cloud accounting software, secure document sharing, email and video meetings.
                </p>

                <p className="text-gray-700 leading-relaxed mb-6">
                  A local office may be useful if you prefer face-to-face discussions or want to build a relationship through regular in-person meetings. However, remote support can give businesses and individuals access to accountants outside their immediate area while still managing accounts, tax and payroll efficiently.
                </p>

                {/* Henleaze Remote Spotlight Card */}
                <div className="not-prose bg-gradient-to-br from-amber-50/80 via-white to-amber-50/30 rounded-xl border-2 border-amber-300 p-6 sm:p-7 shadow-sm mb-8 hover:shadow-md transition-shadow">
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                    <h3 className="text-xl sm:text-2xl font-bold text-gray-900">
                      Henleaze Tax Consultancy (Remote UK Support)
                    </h3>
                    <span className="text-xs font-semibold px-2.5 py-1 bg-amber-100 text-amber-800 border border-amber-300 rounded-full">
                      Fixed-Fee Remote Specialist
                    </span>
                  </div>

                  <p className="text-gray-700 text-base leading-relaxed mb-4">
                    <Link to="/" className="text-amber-700 hover:underline font-semibold">
                      Henleaze Tax Consultancy
                    </Link>{" "}
                    is based in Bristol and provides accounting and tax support to clients across the UK through remote consultations. Its services include{" "}
                    <Link
                      to="/services/contractor-accountants"
                      className="text-amber-700 hover:underline font-semibold"
                    >
                      contractor accounting
                    </Link>
                    ,{" "}
                    <Link
                      to="/services/small-business-accountants"
                      className="text-amber-700 hover:underline font-semibold"
                    >
                      small business accounting
                    </Link>
                    ,{" "}
                    <Link
                      to="/services/vat-and-bookkeeping-accounting-services"
                      className="text-amber-700 hover:underline font-semibold"
                    >
                      bookkeeping, VAT
                    </Link>
                    ,{" "}
                    <Link
                      to="/services/payroll-and-hr-services"
                      className="text-amber-700 hover:underline font-semibold"
                    >
                      payroll
                    </Link>{" "}
                    and{" "}
                    <Link
                      to="/services/tax-planning"
                      className="text-amber-700 hover:underline font-semibold"
                    >
                      tax planning
                    </Link>
                    . Norwich-based individuals and businesses can explore this option if they are comfortable working online and want professional support without needing a local office.
                  </p>

                  <p className="text-gray-700 text-sm sm:text-base leading-relaxed mb-6">
                    You can also explore our dedicated{" "}
                    <Link
                      to="/accountancy-in-norwich"
                      className="text-amber-700 hover:underline font-semibold"
                    >
                      accountancy in Norwich
                    </Link>{" "}
                    page or view our{" "}
                    <Link
                      to="/pricing"
                      className="text-amber-700 hover:underline font-semibold"
                    >
                      fixed-fee pricing packages
                    </Link>
                    .
                  </p>

                  {/* Consultation Card */}
                  <div className="bg-gray-900 text-white rounded-xl p-6 flex flex-col sm:flex-row items-center justify-between gap-5">
                    <div>
                      <p className="font-bold text-lg text-white mb-1">
                        Looking for fixed-fee accounting without needing a local office?
                      </p>
                      <p className="text-gray-300 text-sm leading-relaxed">
                        Book a free remote consultation to discuss your personal tax, contractor or business accounting needs.
                      </p>
                    </div>
                    <Button
                      asChild
                      className="shrink-0 bg-amber-500 hover:bg-amber-400 text-gray-900 font-bold px-6 py-2.5 rounded-lg border-none"
                    >
                      <Link to="/contact">Book Free Consultation</Link>
                    </Button>
                  </div>
                </div>
              </section>

              {/* ── SECTION 6: FREQUENTLY ASKED QUESTIONS ────────────────── */}
              <section id="faqs" className="scroll-mt-28">
                <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3">
                  Frequently Asked Questions
                </h2>
                <div className="w-12 h-1 bg-amber-500 mb-6 rounded" />

                <div className="divide-y divide-gray-200 border border-gray-200 rounded-xl overflow-hidden mb-8 not-prose bg-white shadow-sm">
                  {faqsData.map((faq, idx) => (
                    <div key={idx}>
                      <button
                        onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                        className="w-full text-left flex items-start justify-between gap-4 px-6 py-5 hover:bg-gray-50 transition-colors"
                      >
                        <span className="font-semibold text-gray-900 text-base leading-snug">
                          {faq.question}
                        </span>
                        <span className="shrink-0 text-amber-600 font-bold text-xl leading-none mt-0.5">
                          {openFaq === idx ? "−" : "+"}
                        </span>
                      </button>
                      {openFaq === idx && (
                        <div className="px-6 pb-5 text-gray-600 text-sm sm:text-base leading-relaxed bg-gray-50/60 border-t border-gray-100">
                          {faq.answer}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </section>

              {/* ── SECTION 7: FINAL WORDS ───────────────────────────────── */}
              <section id="final-words" className="scroll-mt-28">
                <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3">
                  Final Words
                </h2>
                <div className="w-12 h-1 bg-amber-500 mb-6 rounded" />

                <p className="text-gray-700 leading-relaxed mb-4">
                  Norwich has a range of accounting firms serving individuals, sole traders, small businesses and established companies. The best choice depends on your financial needs, the services you require, your preferred way of working and the level of advice you expect.
                </p>

                <p className="text-gray-700 leading-relaxed mb-6">
                  Take time to compare services, fees and experience before appointing an accountant. Whether you choose a Norwich-based practice or a provider offering remote support, the right accounting partner can help you manage your financial responsibilities and make more informed decisions.
                </p>

                {/* Final Banner */}
                <div className="not-prose bg-gradient-to-r from-gray-900 to-gray-800 text-white rounded-xl p-8 my-8 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-md">
                  <div className="space-y-2">
                    <h3 className="text-xl font-bold text-white">
                      Ready to speak with a tax and accounting specialist?
                    </h3>
                    <p className="text-gray-300 text-sm max-w-xl leading-relaxed">
                      Discover transparent, fixed-fee accountancy solutions designed for individuals, sole traders, contractors, landlords and growing companies across Norwich and the UK.
                    </p>
                  </div>
                  <div className="flex flex-col sm:flex-row gap-3 shrink-0">
                    <Button
                      asChild
                      className="bg-amber-500 hover:bg-amber-400 text-gray-900 font-bold px-6 py-3 rounded-lg border-none"
                    >
                      <Link to="/contact">Contact Us Today</Link>
                    </Button>
                    <Button
                      asChild
                      variant="outline"
                      className="border-gray-600 text-black hover:bg-gray-800 hover:text-white font-semibold px-5 py-3 rounded-lg"
                    >
                      <Link to="/services">View Services</Link>
                    </Button>
                  </div>
                </div>
              </section>
            </div>
          </div>
        </div>

        <CompareAccountingFirmsSection currentCity="Derby" />

      </Layout>
    </>
  );
};

export default AccountingFirmsInNorwich;
