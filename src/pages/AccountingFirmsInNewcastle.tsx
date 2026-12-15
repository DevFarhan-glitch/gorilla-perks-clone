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
  Info,
  Building2,
  Calculator,
  Receipt,
  Users,
  TrendingUp,
  FileCheck,
  BookOpen,
} from "lucide-react";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import CompareAccountingFirmsSection from "@/components/common/CompareAccountingFirmsSection";

const sections = [
  { id: "accounting-services-newcastle", title: "What Accounting Services Can You Find in Newcastle?" },
  { id: "7-firms-newcastle", title: "7 Accounting Firms in Newcastle Compared" },
  { id: "robson-laidler", title: "1. Robson Laidler Accountants" },
  { id: "acumen-accounting", title: "2. Acumen Accounting" },
  { id: "acctax-services", title: "3. AccTax Services" },
  { id: "orange-umbrella", title: "4. Orange Umbrella" },
  { id: "douglas-shaw", title: "5. Douglas Shaw" },
  { id: "unw", title: "6. UNW" },
  { id: "newcastle-accountancy", title: "7. Newcastle Accountancy" },
  { id: "cost-newcastle", title: "How Much Do Accountants in Newcastle Cost?" },
  { id: "remote-accountant", title: "Can You Use an Accountant Outside Newcastle?" },
  { id: "faqs", title: "Frequently Asked Questions" },
  { id: "final-words", title: "Final Words" },
];

const comparisonData = [
  {
    firm: "Robson Laidler",
    mainAreas: "Accounts, tax, audit, business advisory and wealth management",
    clientFit: "Growing businesses, established companies and individuals",
  },
  {
    firm: "Acumen Accounting",
    mainAreas: "Accounting and bookkeeping services",
    clientFit: "Small businesses and individuals",
  },
  {
    firm: "AccTax Services",
    mainAreas: "Bookkeeping, statutory accounts, tax and management accounting",
    clientFit: "SMEs and business owners",
  },
  {
    firm: "Orange Umbrella",
    mainAreas: "Accounts, tax, bookkeeping, payroll and consultancy",
    clientFit: "Owner-managed businesses and smaller firms",
  },
  {
    firm: "Douglas Shaw",
    mainAreas: "Accounts, taxation and business advisory",
    clientFit: "Businesses, start-ups and individuals",
  },
  {
    firm: "UNW",
    mainAreas: "Accounting, audit, tax and outsourced finance support",
    clientFit: "Growing companies and larger organisations",
  },
  {
    firm: "Newcastle Accountancy",
    mainAreas: "Annual accounts, bookkeeping, payroll, VAT and tax",
    clientFit: "Small businesses and sole traders",
  },
  {
    firm: "Henleaze Tax Consultancy",
    mainAreas: "Contractor accounting, small business, landlord tax, bookkeeping, payroll, VAT & personal tax",
    clientFit: "Contractors, sole traders, landlords & SMEs across the UK",
  },
];

const faqsData = [
  {
    question: "How do I find a reliable accountant in Newcastle?",
    answer:
      "Compare firms by their experience, professional qualifications, services, fee structure and communication. Check whether they regularly work with clients in your business sector or financial situation.",
  },
  {
    question: "Do accountants in Newcastle work with small businesses?",
    answer:
      "Yes. Many Newcastle accountancy firms offer services such as bookkeeping, annual accounts, VAT returns, payroll and Corporation Tax support for small businesses.",
  },
  {
    question: "Should I choose a chartered accountant or a general accountancy firm?",
    answer:
      "Chartered accountants hold recognised professional qualifications and may offer specialist services such as audit and complex advisory work. The right choice depends on the services you need and the complexity of your finances.",
  },
  {
    question: "Can I hire an accountant online if I live in Newcastle?",
    answer:
      "Yes. Remote accounting services can handle many routine financial tasks using cloud software, online meetings and secure document sharing. Check that the firm offers a communication and record-keeping process that works for you.",
  },
];

const AccountingFirmsInNewcastle: React.FC = () => {
  const [activeSection, setActiveSection] = useState("accounting-services-newcastle");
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
    headline: "Accounting Firms in Newcastle: 7 Local Experts to Consider",
    description:
      "Compare 7 accounting firms in Newcastle by services, expertise and client suitability. Find accountants for small businesses, tax and bookkeeping.",
    image: "https://henleazetaxconsultancy.com/accounting-firms-in-newcastle.webp",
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
    datePublished: "2026-12-09",
    dateModified: "2026-12-09",
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": "https://henleazetaxconsultancy.com/accounting-firms-in-newcastle",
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
        name: "Accounting Firms in Newcastle: 7 Local Experts to Consider",
        item: "https://henleazetaxconsultancy.com/accounting-firms-in-newcastle",
      },
    ],
  };

  return (
    <>
      <Helmet>
        <title>Accounting Firms in Newcastle: 7 Local Experts to Consider</title>
        <meta
          name="description"
          content="Compare 7 accounting firms in Newcastle by services, expertise and client suitability. Find accountants for small businesses, tax and bookkeeping."
        />
        <meta
          name="keywords"
          content="accounting firms in newcastle, accountants in newcastle, newcastle accountants, chartered accountants newcastle, small business accountants newcastle, bookkeeping newcastle"
        />
        <link
          rel="canonical"
          href="https://henleazetaxconsultancy.com/accounting-firms-in-newcastle"
        />
        <meta
          property="og:title"
          content="Accounting Firms in Newcastle: 7 Local Experts to Consider"
        />
        <meta
          property="og:description"
          content="Compare 7 accounting firms in Newcastle by services, expertise and client suitability. Find accountants for small businesses, tax and bookkeeping."
        />
        <meta property="og:type" content="article" />
        <meta
          property="og:url"
          content="https://henleazetaxconsultancy.com/accounting-firms-in-newcastle"
        />
        <meta
          property="og:image"
          content="https://henleazetaxconsultancy.com/accounting-firms-in-newcastle.webp"
        />
        <meta name="twitter:card" content="summary_large_image" />
        <meta
          name="twitter:title"
          content="Accounting Firms in Newcastle: 7 Local Experts to Consider"
        />
        <meta
          name="twitter:description"
          content="Compare 7 accounting firms in Newcastle by services, expertise and client suitability. Find accountants for small businesses, tax and bookkeeping."
        />
        <meta
          name="twitter:image"
          content="https://henleazetaxconsultancy.com/accounting-firms-in-newcastle.webp"
        />
        <script type="application/ld+json">{JSON.stringify(articleSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(breadcrumbSchema)}</script>
      </Helmet>

      <Layout>
        {/* ── FEATURED IMAGE ─────────────────────────────────────────── */}
        <div className="w-full shadow-inner bg-gray-50" style={{ paddingTop: "72px" }}>
          <img
            src="/accounting-firms-in-newcastle.webp"
            alt="Accounting Firms in Newcastle: Seven Firms Compared by Services"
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
                Newcastle Accountancy Guide
              </span>
            </div>

            {/* Title (H1) */}
            <h1
              className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight mb-4"
              style={{ fontFamily: "'Georgia', serif" }}
            >
              Accounting Firms in Newcastle: 7 Firms Compared by Services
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
                Finding the right accountant can make a real difference to how confidently you manage your finances, meet tax deadlines and plan for business growth. Newcastle upon Tyne has a range of accountancy practices, from smaller firms supporting individuals and local businesses to established professional firms offering specialist tax, audit and advisory services.
              </p>
              <p>
                If you are searching for{" "}
                <Link
                  to="/accountants-in-newcastle"
                  className="text-amber-700 hover:underline font-semibold"
                >
                  accounting firms in Newcastle
                </Link>
                , it is worth comparing more than just their fees. The services available, experience with your type of business and level of ongoing support can all influence whether a firm is a good fit.
              </p>
              <p>
                This guide compares seven accountancy firms in Newcastle, outlining their services and the types of clients they may suit. Whether you need help with Self Assessment, company accounts, bookkeeping, payroll or wider business advice, the comparison can help you decide which firms to explore further.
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
              {/* ── SECTION 1: WHAT ACCOUNTING SERVICES CAN YOU FIND IN NEWCASTLE? ── */}
              <section id="accounting-services-newcastle" className="scroll-mt-28">
                <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3">
                  What Accounting Services Can You Find in Newcastle?
                </h2>
                <div className="w-12 h-1 bg-amber-500 mb-6 rounded" />

                <p className="text-gray-700 leading-relaxed mb-4">
                  Accountants in Newcastle offer support across a range of financial and compliance needs. Some focus on routine accounts and tax returns, while others provide additional services to help businesses improve their financial performance.
                </p>

                <p className="text-gray-700 leading-relaxed mb-4 font-semibold">
                  Common accountancy services include:
                </p>

                <div className="not-prose bg-gray-50 rounded-xl border border-gray-200 p-6 space-y-3.5 my-6">
                  {[
                    {
                      icon: FileCheck,
                      label: "Annual accounts and Corporation Tax:",
                      desc: "Preparing statutory accounts and calculating company tax liabilities.",
                    },
                    {
                      icon: Calculator,
                      label: "Self Assessment and personal tax:",
                      desc: "Helping individuals, directors, landlords and self-employed professionals complete tax returns.",
                    },
                    {
                      icon: BookOpen,
                      label: "Bookkeeping and cloud accounting:",
                      desc: "Maintaining accurate financial records and helping businesses manage transactions digitally.",
                    },
                    {
                      icon: Receipt,
                      label: "VAT returns:",
                      desc: "Preparing VAT calculations, submitting returns and supporting ongoing compliance.",
                    },
                    {
                      icon: Users,
                      label: "Payroll services:",
                      desc: "Processing employee wages, deductions, pension contributions and payroll reporting.",
                    },
                    {
                      icon: TrendingUp,
                      label: "Business advisory services:",
                      desc: "Supporting financial planning, cash flow management, forecasting and business growth.",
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
                  The right combination depends on your circumstances. A sole trader may need bookkeeping and Self Assessment, while a growing limited company may require management accounts, payroll, Corporation Tax and regular financial advice.
                </p>
              </section>

              {/* ── SECTION 2: 7 ACCOUNTING FIRMS IN NEWCASTLE COMPARED ── */}
              <section id="7-firms-newcastle" className="scroll-mt-28">
                <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3">
                  7 Accounting Firms in Newcastle Compared
                </h2>
                <div className="w-12 h-1 bg-amber-500 mb-6 rounded" />

                {/* Other Image */}
                <div className="not-prose my-8 rounded-xl overflow-hidden shadow-md border border-gray-200 bg-gray-50">
                  <img
                    src="/Seven Newcastle Accounting Firms.webp"
                    alt="7 Accounting Firms in Newcastle Compared"
                    className="w-full h-auto max-h-[460px] object-contain mx-auto"
                  />
                  <div className="p-3 bg-gray-100 text-center text-xs sm:text-sm text-gray-600 font-medium">
                    Comparing seven Newcastle upon Tyne accountancy firms across services and client suitability.
                  </div>
                </div>

                <p className="text-gray-700 leading-relaxed mb-6">
                  The following firms offer different types of accountancy and tax support. Their inclusion is intended to help readers compare available services, not to present an independently verified ranking.
                </p>

                {/* Comparison Table */}
                <div className="overflow-x-auto not-prose my-6 rounded-xl border border-gray-200 shadow-sm bg-white">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-amber-50 border-b border-amber-200 text-gray-900">
                        <th className="py-3.5 px-4 font-bold text-sm sm:text-base">Firm</th>
                        <th className="py-3.5 px-4 font-bold text-sm sm:text-base">Main areas of support</th>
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
                          <td className="py-3 px-4 text-gray-700">{row.mainAreas}</td>
                          <td className="py-3 px-4 text-gray-600">{row.clientFit}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>

              {/* Firm 1: Robson Laidler Accountants */}
              <section id="robson-laidler" className="scroll-mt-28">
                <div className="not-prose bg-white rounded-xl border border-gray-200 p-6 sm:p-7 shadow-sm mb-8 hover:shadow-md transition-shadow">
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                    <h3 className="text-xl sm:text-2xl font-bold text-gray-900">
                      1. Robson Laidler Accountants
                    </h3>
                    <span className="text-xs font-semibold px-2.5 py-1 bg-blue-50 text-blue-700 border border-blue-200 rounded-full">
                      Advisory &amp; Wealth Management
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600 bg-gray-50 p-3 rounded-lg mb-4">
                    <div className="flex items-start gap-2">
                      <MapPin className="h-4 w-4 text-amber-600 shrink-0 mt-0.5" />
                      <span>Fernwood House, Fernwood Road, Jesmond, Newcastle upon Tyne, NE2 1TJ</span>
                    </div>
                  </div>

                  <p className="text-gray-700 text-base leading-relaxed mb-4">
                    Robson Laidler is an established accountancy, business advisory and wealth management firm serving Newcastle, Durham and the wider North East. Its services extend beyond routine compliance, with support designed to help businesses and individuals make informed financial decisions.
                  </p>

                  <p className="text-gray-700 text-base leading-relaxed mb-4">
                    The firm provides accountancy, tax compliance and advisory services, audit, management accounts, payroll and wealth management. It also has specialist experience in areas including healthcare, property, agriculture and charities.
                  </p>

                  <p className="text-gray-700 text-base leading-relaxed m-0">
                    Robson Laidler may be worth considering if you want an accountant who can support your business as it grows and provide access to broader financial and advisory expertise.
                  </p>
                </div>
              </section>

              {/* Firm 2: Acumen Accounting */}
              <section id="acumen-accounting" className="scroll-mt-28">
                <div className="not-prose bg-white rounded-xl border border-gray-200 p-6 sm:p-7 shadow-sm mb-8 hover:shadow-md transition-shadow">
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                    <h3 className="text-xl sm:text-2xl font-bold text-gray-900">
                      2. Acumen Accounting
                    </h3>
                    <span className="text-xs font-semibold px-2.5 py-1 bg-purple-50 text-purple-700 border border-purple-200 rounded-full">
                      Local Bookkeeping &amp; Accounting
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600 bg-gray-50 p-3 rounded-lg mb-4">
                    <div className="flex items-start gap-2">
                      <MapPin className="h-4 w-4 text-amber-600 shrink-0 mt-0.5" />
                      <span>364 West Road, Newcastle upon Tyne, NE4 9JY</span>
                    </div>
                  </div>

                  <p className="text-gray-700 text-base leading-relaxed mb-4">
                    Acumen Accounting is registered as an active Newcastle accounting business, with bookkeeping also listed among its business activities. Its local presence makes it a candidate for individuals and smaller businesses looking for accountancy support in the city.
                  </p>

                  <p className="text-gray-700 text-base leading-relaxed mb-4">
                    When comparing Acumen with other Newcastle accountants, prospective clients should confirm its current service range, including whether it offers ongoing bookkeeping, annual accounts, personal tax returns and business advice.
                  </p>

                  <p className="text-gray-700 text-base leading-relaxed m-0">
                    A direct conversation with the firm can help establish whether its services and working arrangements suit your particular accounting requirements.
                  </p>
                </div>
              </section>

              {/* Firm 3: AccTax Services */}
              <section id="acctax-services" className="scroll-mt-28">
                <div className="not-prose bg-white rounded-xl border border-gray-200 p-6 sm:p-7 shadow-sm mb-8 hover:shadow-md transition-shadow">
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                    <h3 className="text-xl sm:text-2xl font-bold text-gray-900">
                      3. AccTax Services
                    </h3>
                    <span className="text-xs font-semibold px-2.5 py-1 bg-emerald-50 text-emerald-700 border border-emerald-200 rounded-full">
                      SME &amp; Outsourced Finance
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600 bg-gray-50 p-3 rounded-lg mb-4">
                    <div className="flex items-start gap-2">
                      <MapPin className="h-4 w-4 text-amber-600 shrink-0 mt-0.5" />
                      <span>The Beacon, Westgate Road, Newcastle upon Tyne, NE4 9PQ</span>
                    </div>
                  </div>

                  <p className="text-gray-700 text-base leading-relaxed mb-4">
                    AccTax Services provides accounting and tax support for small and medium-sized businesses. Its services include bookkeeping, statutory accounts, tax obligations and management accounting.
                  </p>

                  <p className="text-gray-700 text-base leading-relaxed mb-4">
                    The firm also offers outsourced finance support, allowing businesses to delegate some or all of their routine financial administration. This can be useful for business owners who need accurate records and financial reporting but do not want to employ a full internal accounts team.
                  </p>

                  <p className="text-gray-700 text-base leading-relaxed m-0">
                    AccTax Services may be a relevant option for businesses seeking practical bookkeeping, tax compliance and management information support.
                  </p>
                </div>
              </section>

              {/* Firm 4: Orange Umbrella */}
              <section id="orange-umbrella" className="scroll-mt-28">
                <div className="not-prose bg-white rounded-xl border border-gray-200 p-6 sm:p-7 shadow-sm mb-8 hover:shadow-md transition-shadow">
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                    <h3 className="text-xl sm:text-2xl font-bold text-gray-900">
                      4. Orange Umbrella
                    </h3>
                    <span className="text-xs font-semibold px-2.5 py-1 bg-amber-50 text-amber-700 border border-amber-200 rounded-full">
                      Owner-Managed Business Support
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600 bg-gray-50 p-3 rounded-lg mb-4">
                    <div className="flex items-start gap-2">
                      <MapPin className="h-4 w-4 text-amber-600 shrink-0 mt-0.5" />
                      <span>Riverside Studios, Amethyst Road, Newcastle Business Park, Newcastle upon Tyne, NE4 7YL (confirm current office details directly with the firm)</span>
                    </div>
                  </div>

                  <p className="text-gray-700 text-base leading-relaxed mb-4">
                    Orange Umbrella offers accounting and business support services for individuals and businesses. Its services include accounts and tax returns, bookkeeping, payroll, cloud accounting, company secretarial support and financial consultancy.
                  </p>

                  <p className="text-gray-700 text-base leading-relaxed mb-4">
                    The range of services may appeal to owner-managed businesses that want assistance with regular financial administration as well as annual compliance work. Having bookkeeping, payroll and tax support available through one provider can also simplify the process of managing business finances.
                  </p>

                  <p className="text-gray-700 text-base leading-relaxed m-0">
                    If you are comparing accountancy firms in Newcastle, Orange Umbrella is worth considering for its combination of accounting services and practical business support.
                  </p>
                </div>
              </section>

              {/* Firm 5: Douglas Shaw */}
              <section id="douglas-shaw" className="scroll-mt-28">
                <div className="not-prose bg-white rounded-xl border border-gray-200 p-6 sm:p-7 shadow-sm mb-8 hover:shadow-md transition-shadow">
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                    <h3 className="text-xl sm:text-2xl font-bold text-gray-900">
                      5. Douglas Shaw
                    </h3>
                    <span className="text-xs font-semibold px-2.5 py-1 bg-indigo-50 text-indigo-700 border border-indigo-200 rounded-full">
                      Chartered Accountancy Practice
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600 bg-gray-50 p-3 rounded-lg mb-4">
                    <div className="flex items-start gap-2">
                      <MapPin className="h-4 w-4 text-amber-600 shrink-0 mt-0.5" />
                      <span>7 Brenkley Way, Blezard Business Park, Seaton Burn, Newcastle upon Tyne, NE13 6DS</span>
                    </div>
                  </div>

                  <p className="text-gray-700 text-base leading-relaxed mb-4">
                    Douglas Shaw is a chartered accountancy firm based in Newcastle upon Tyne. It provides accounts, taxation, business advisory and support services to a range of businesses and individuals.
                  </p>

                  <p className="text-gray-700 text-base leading-relaxed mb-4">
                    The firm also offers advice to start-ups and business owners who need help understanding their financial responsibilities and planning their next steps. Its approach includes working with clients to understand their goals and provide tailored financial support.
                  </p>

                  <p className="text-gray-700 text-base leading-relaxed m-0">
                    Douglas Shaw may suit businesses and individuals looking for an established accountancy practice that combines routine accounts and tax work with ongoing business advice.
                  </p>
                </div>
              </section>

              {/* Firm 6: UNW */}
              <section id="unw" className="scroll-mt-28">
                <div className="not-prose bg-white rounded-xl border border-gray-200 p-6 sm:p-7 shadow-sm mb-8 hover:shadow-md transition-shadow">
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                    <h3 className="text-xl sm:text-2xl font-bold text-gray-900">
                      6. UNW
                    </h3>
                    <span className="text-xs font-semibold px-2.5 py-1 bg-teal-50 text-teal-700 border border-teal-200 rounded-full">
                      Audit, Tax &amp; Corporate Advisory
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600 bg-gray-50 p-3 rounded-lg mb-4">
                    <div className="flex items-start gap-2">
                      <MapPin className="h-4 w-4 text-amber-600 shrink-0 mt-0.5" />
                      <span>Citygate, St James’ Boulevard, Newcastle upon Tyne, NE1 4JE</span>
                    </div>
                  </div>

                  <p className="text-gray-700 text-base leading-relaxed mb-4">
                    UNW is a professional accountancy and advisory firm with a broad service offering. Its work includes accounting services, audit and assurance, tax, corporate finance and specialist support for organisations with more complex financial requirements.
                  </p>

                  <p className="text-gray-700 text-base leading-relaxed mb-4">
                    Its accounting services include statutory accounts, management information, bookkeeping, VAT returns, budgeting, forecasting and outsourced finance functions. The firm also works with growing businesses and organisations across different sectors.
                  </p>

                  <p className="text-gray-700 text-base leading-relaxed m-0">
                    UNW may be particularly relevant to companies looking for more extensive accounting support, financial reporting or specialist advisory services as their operations develop.
                  </p>
                </div>
              </section>

              {/* Firm 7: Newcastle Accountancy */}
              <section id="newcastle-accountancy" className="scroll-mt-28">
                <div className="not-prose bg-white rounded-xl border border-gray-200 p-6 sm:p-7 shadow-sm mb-8 hover:shadow-md transition-shadow">
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                    <h3 className="text-xl sm:text-2xl font-bold text-gray-900">
                      7. Newcastle Accountancy
                    </h3>
                    <span className="text-xs font-semibold px-2.5 py-1 bg-cyan-50 text-cyan-700 border border-cyan-200 rounded-full">
                      Small Business &amp; Sole Traders
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600 bg-gray-50 p-3 rounded-lg mb-4">
                    <div className="flex items-start gap-2">
                      <MapPin className="h-4 w-4 text-amber-600 shrink-0 mt-0.5" />
                      <span>32 Grainger Park Road, Newcastle upon Tyne, NE4 8SA</span>
                    </div>
                  </div>

                  <p className="text-gray-700 text-base leading-relaxed mb-4">
                    Newcastle Accountancy lists services including annual accounts, management accounts, bookkeeping, payroll and pensions, VAT registrations, personal tax, Corporation Tax and sole trader tax.
                  </p>

                  <p className="text-gray-700 text-base leading-relaxed mb-4">
                    The firm also lists company formation and business start-up advice, which may be relevant to people setting up a new business or moving from self-employment to a limited company.
                  </p>

                  <div className="bg-amber-50/70 border-l-4 border-amber-500 rounded-r-lg p-3.5 text-sm text-gray-800 flex items-start gap-2.5">
                    <Info className="h-4 w-4 text-amber-600 shrink-0 mt-0.5" />
                    <p className="m-0">
                      However, its website currently states that it is not taking on further clients. Readers should check its current availability before considering it for new work.
                    </p>
                  </div>
                </div>
              </section>

              {/* ── SECTION 3: HOW MUCH DO ACCOUNTANTS IN NEWCASTLE COST? ── */}
              <section id="cost-newcastle" className="scroll-mt-28">
                <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3">
                  How Much Do Accountants in Newcastle Cost?
                </h2>
                <div className="w-12 h-1 bg-amber-500 mb-6 rounded" />

                <p className="text-gray-700 leading-relaxed mb-4">
                  Accountant fees in Newcastle vary depending on the size of the business, number of transactions, complexity of the accounts and services required.
                </p>

                <p className="text-gray-700 leading-relaxed mb-4">
                  A self-employed individual with straightforward income may pay less than a limited company requiring bookkeeping, payroll, VAT returns, year-end accounts and regular business advice.
                </p>

                <p className="text-gray-700 leading-relaxed mb-4">
                  Some accountancy firms charge an annual fee, while others offer monthly fixed-fee packages or price services individually. Before choosing a provider, ask for a written quotation and check which services are included.
                </p>

                <p className="text-gray-700 leading-relaxed m-0">
                  Comparing the scope of support is often more useful than selecting an accountant based solely on the lowest advertised price.
                </p>
              </section>

              {/* ── SECTION 4: CAN YOU USE AN ACCOUNTANT OUTSIDE NEWCASTLE? ── */}
              <section id="remote-accountant" className="scroll-mt-28">
                <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3">
                  Can You Use an Accountant Outside Newcastle?
                </h2>
                <div className="w-12 h-1 bg-amber-500 mb-6 rounded" />

                <p className="text-gray-700 leading-relaxed mb-4">
                  Yes. Many accounting services can be provided remotely using cloud accounting software, secure document sharing, email and video meetings. This means you can work with an accountant outside Newcastle without needing to visit their office for routine financial matters.
                </p>

                <p className="text-gray-700 leading-relaxed mb-6">
                  For businesses that value flexible communication and online access to financial records, a remote accountant can be a practical alternative to a local firm.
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
                    is based in Bristol and provides remote tax and accounting support to clients across the UK. Its services include{" "}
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
                      to="/services/landlord-accountants"
                      className="text-amber-700 hover:underline font-semibold"
                    >
                      landlord tax support
                    </Link>
                    ,{" "}
                    <Link
                      to="/services/vat-and-bookkeeping-accounting-services"
                      className="text-amber-700 hover:underline font-semibold"
                    >
                      bookkeeping
                    </Link>
                    ,{" "}
                    <Link
                      to="/services/payroll-and-hr-services"
                      className="text-amber-700 hover:underline font-semibold"
                    >
                      payroll
                    </Link>
                    , VAT and{" "}
                    <Link
                      to="/services/personal-tax-and-self-assessment-service"
                      className="text-amber-700 hover:underline font-semibold"
                    >
                      personal tax returns
                    </Link>
                    .
                  </p>

                  <p className="text-gray-700 text-base leading-relaxed mb-6">
                    Businesses and individuals in Newcastle can explore this option if they prefer online accountancy support and want to compare services beyond firms with a local office. See our dedicated{" "}
                    <Link
                      to="/accountants-in-newcastle"
                      className="text-amber-700 hover:underline font-semibold"
                    >
                      accountants in Newcastle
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
                        Looking for flexible online accounting at a fixed fee?
                      </p>
                      <p className="text-gray-300 text-sm leading-relaxed">
                        Book a free remote consultation to discuss your personal tax, contractor or business accounting requirements.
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

              {/* ── SECTION 5: FREQUENTLY ASKED QUESTIONS ────────────────── */}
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

              {/* ── SECTION 6: FINAL WORDS ───────────────────────────────── */}
              <section id="final-words" className="scroll-mt-28">
                <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3">
                  Final Words
                </h2>
                <div className="w-12 h-1 bg-amber-500 mb-6 rounded" />

                <p className="text-gray-700 leading-relaxed mb-4">
                  The best accounting firm for you will depend on your financial needs, business structure and preferred level of support. Newcastle has firms offering everything from routine tax returns and bookkeeping to specialist audit, business advisory and outsourced finance services.
                </p>

                <p className="text-gray-700 leading-relaxed mb-4">
                  Before making a decision, compare the services offered, ask for transparent pricing and consider how well the accountant understands your goals.
                </p>

                <p className="text-gray-700 leading-relaxed mb-6">
                  If you are open to remote support, Henleaze Tax Consultancy also provides accounting and tax services to individuals, contractors, landlords and businesses across the UK, with flexible online support from its Bristol base.
                </p>

                {/* Final Banner */}
                <div className="not-prose bg-gradient-to-r from-gray-900 to-gray-800 text-white rounded-xl p-8 my-8 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-md">
                  <div className="space-y-2">
                    <h3 className="text-xl font-bold text-white">
                      Ready to speak with a tax and accounting specialist?
                    </h3>
                    <p className="text-gray-300 text-sm max-w-xl leading-relaxed">
                      Discover transparent, fixed-fee accountancy solutions designed for individuals, sole traders, contractors, landlords and growing companies across Newcastle and the UK.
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

export default AccountingFirmsInNewcastle;
