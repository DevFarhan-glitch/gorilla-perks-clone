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
  Globe,
} from "lucide-react";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import NearbyLocationsSection from "@/components/common/NearbyLocationsSection";
import CompareAccountingFirmsSection from "@/components/common/CompareAccountingFirmsSection";

const sections = [
  { id: "services-offered", title: "What Services Do Accountants in Ballymena Offer?" },
  { id: "firms-to-consider", title: "5 Accountancy Firms in Ballymena to Consider" },
  { id: "taxassist-accountants", title: "1. TaxAssist Accountants" },
  { id: "keith-a-dinsmore", title: "2. Keith A Dinsmore & Co" },
  { id: "ja-mcnicholl", title: "3. J.A. McNicholl & Company Ltd" },
  { id: "stevenson-wilson", title: "4. Stevenson & Wilson" },
  { id: "tag-accountants", title: "5. TAG Accountants (N.I.) Ltd" },
  { id: "henleaze", title: "6. Henleaze Tax Consultancy: Remote Accounting" },
  { id: "comparing-firms", title: "Comparing the Accountancy Firms" },
  { id: "final-thoughts", title: "Final Thoughts" },
];

const comparisonData = [
  {
    firm: "TaxAssist Accountants",
    location: "41 Linenhall Street",
    areas: "Personal tax, business accounting and Self Assessment",
  },
  {
    firm: "Keith A Dinsmore & Co",
    location: "15 Duke Street",
    areas: "Chartered accountancy, cloud accounting and tax compliance",
  },
  {
    firm: "J.A. McNicholl & Company Ltd",
    location: "18 Market Road",
    areas: "Accounting and financial management",
  },
  {
    firm: "Stevenson & Wilson",
    location: "22–30 Broadway Avenue",
    areas: "Accountancy and audit services",
  },
  {
    firm: "TAG Accountants (N.I.) Ltd",
    location: "81A Galgorm Road",
    areas: "Accounts, tax, VAT and payroll",
  },
  {
    firm: "Henleaze Tax Consultancy",
    location: "Bristol, remote UK-wide service",
    areas: "Personal tax, business tax, bookkeeping, VAT and payroll",
  },
];

const ballymenaServices = [
  {
    title: "Accounts preparation",
    description: "Preparing annual accounts and financial statements for businesses.",
    to: null,
  },
  {
    title: "Bookkeeping",
    description: "Recording income, expenses, invoices and other financial transactions.",
    to: "/services/vat-and-bookkeeping-accounting-services",
  },
  {
    title: "Tax returns",
    description: "Preparing Self Assessment returns and helping individuals or businesses meet their tax obligations.",
    to: "/services/tax-planning",
  },
  {
    title: "VAT returns",
    description: "Keeping VAT records and preparing returns for submission to HMRC.",
    to: null,
  },
  {
    title: "Payroll",
    description: "Calculating wages, managing deductions and handling payroll reporting.",
    to: "/services/payroll-and-hr-services",
  },
  {
    title: "Business advice",
    description: "Helping with cash flow, financial planning, business performance and decisions about growth.",
    to: null,
  },
];

const henleazeServices = [
  "Personal Tax and Self Assessment",
  "Corporation Tax",
  "Bookkeeping and VAT returns",
  "Payroll",
  "Capital Gains Tax",
  "Inheritance Tax Planning",
  "Business tax advice",
];

const AccountancyFirmsInBallymena = () => {
  const [activeSection, setActiveSection] = useState("services-offered");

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
    headline: "Accountancy Firms in Ballymena: 5 Local Accountants",
    description:
      "Compare five accountancy firms in Ballymena, including their locations and services. Find accountants for tax, bookkeeping, payroll and business accounts.",
    image:
      "https://henleazetaxconsultancy.com/Accountancy%20Services%20in%20Ballymena.webp",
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
    datePublished: "2026-12-03",
    dateModified: "2026-12-03",
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": "https://henleazetaxconsultancy.com/accountancy-firms-in-ballymena",
    },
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
        name: "Accountancy Firms in Ballymena: 5 Local Accountants",
        item: "https://henleazetaxconsultancy.com/accountancy-firms-in-ballymena",
      },
    ],
  };

  return (
    <>
      <Helmet>
        <title>Accountancy Firms in Ballymena: 5 Local Accountants</title>
        <meta
          name="description"
          content="Compare five accountancy firms in Ballymena, including their locations and services. Find accountants for tax, bookkeeping, payroll and business accounts."
        />
        <meta
          name="keywords"
          content="accountancy firms in ballymena, accountants in ballymena, ballymena accountants, chartered accountants ballymena, bookkeeping ballymena, payroll ballymena"
        />
        <link
          rel="canonical"
          href="https://henleazetaxconsultancy.com/accountancy-firms-in-ballymena"
        />
        <meta
          property="og:title"
          content="Accountancy Firms in Ballymena: 5 Local Accountants"
        />
        <meta
          property="og:description"
          content="Compare five accountancy firms in Ballymena, including their locations and services. Find accountants for tax, bookkeeping, payroll and business accounts."
        />
        <meta property="og:type" content="article" />
        <meta
          property="og:url"
          content="https://henleazetaxconsultancy.com/accountancy-firms-in-ballymena"
        />
        <meta
          property="og:image"
          content="https://henleazetaxconsultancy.com/Accountancy%20Services%20in%20Ballymena.webp"
        />
        <meta name="twitter:card" content="summary_large_image" />
        <meta
          name="twitter:title"
          content="Accountancy Firms in Ballymena: 5 Local Accountants"
        />
        <meta
          name="twitter:description"
          content="Compare five accountancy firms in Ballymena, including their locations and services. Find accountants for tax, bookkeeping, payroll and business accounts."
        />
        <meta
          name="twitter:image"
          content="https://henleazetaxconsultancy.com/Accountancy%20Services%20in%20Ballymena.webp"
        />
        <script type="application/ld+json">{JSON.stringify(articleSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(breadcrumbSchema)}</script>
      </Helmet>

      <Layout>
        {/* ── FEATURED IMAGE ─────────────────────────────────────────── */}
        <div className="w-full shadow-inner bg-gray-50" style={{ paddingTop: "72px" }}>
          <img
            src="/Accountancy Services in Ballymena.webp"
            alt="Accountancy Firms in Ballymena: Local Accountants and Services Compared"
            className="w-full h-auto max-h-[520px] object-contain bg-gray-50 mx-auto"
          />
        </div>

        {/* ── ARTICLE WRAPPER ────────────────────────────────────────── */}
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
                Ballymena Accountancy Guide
              </span>
            </div>

            {/* Title (H1) */}
            <h1
              className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight mb-4"
              style={{ fontFamily: "'Georgia', serif" }}
            >
              Accountancy Firms in Ballymena: Local Accountants and Services Compared
            </h1>

            {/* Meta row */}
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
                8 min read
              </span>
            </div>

            {/* Opening paragraphs */}
            <div className="text-lg text-gray-700 leading-relaxed space-y-4 mb-8">
              <p>
                Finding the right accountant can make managing your finances easier, whether you are a sole trader, landlord, self-employed professional or limited company owner. A good accountant can help you keep accurate records, meet tax deadlines and understand your financial position before making important business decisions.
              </p>
              <p>
                <Link
                  to="/accountants-in-ballymena"
                  className="text-amber-700 hover:underline font-semibold"
                >
                  Ballymena has several accountancy practices
                </Link>{" "}
                offering services to individuals and businesses. Their services, areas of expertise and approach to client support can differ, so it is worth comparing a few options before deciding who to work with.
              </p>
              <p>
                This guide looks at five accountancy firms with a presence in Ballymena, outlines the services they offer and explains what to consider when choosing an accountant. It also includes Henleaze Tax Consultancy as a UK-wide remote option for people who are comfortable working with an accountant outside their local area.
              </p>
            </div>

            {/* ── TABLE OF CONTENTS ─────────────────────────────────── */}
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

            {/* ── ARTICLE BODY ──────────────────────────────────────── */}
            <div
              className="prose prose-lg prose-gray max-w-none space-y-12"
              style={{ fontFamily: "'Georgia', 'Times New Roman', serif" }}
            >
              {/* Section 1: What Services Do Accountants in Ballymena Offer? */}
              <section id="services-offered" className="scroll-mt-28">
                <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3">
                  What Services Do Accountants in Ballymena Offer?
                </h2>
                <div className="w-12 h-1 bg-amber-500 mb-6 rounded" />
                <p className="text-gray-700 leading-relaxed mb-4">
                  Accountants in Ballymena provide support with everyday financial tasks, tax compliance and business planning. The exact services vary between firms, so it is important to check that an accountant can handle the work you need now and support you as your circumstances change.
                </p>
                <p className="text-gray-700 font-medium mb-4">
                  Common accountancy services include:
                </p>

                <div className="not-prose bg-gray-50 rounded-xl border border-gray-200 p-6 space-y-3.5 my-6">
                  {ballymenaServices.map((service, idx) => (
                    <div key={idx} className="flex items-start gap-3">
                      <CheckCircle2 className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" />
                      <span className="text-gray-800 text-sm sm:text-base leading-relaxed">
                        {service.to ? (
                          <Link
                            to={service.to}
                            className="text-amber-700 hover:underline font-bold"
                          >
                            {service.title}
                          </Link>
                        ) : (
                          <strong className="text-gray-900">{service.title}</strong>
                        )}
                        : {service.description}
                      </span>
                    </div>
                  ))}
                </div>

                <p className="text-gray-700 leading-relaxed mb-4">
                  Some firms also provide audit services, support with business start-ups and specialist tax advice. If you run a limited company, ask whether the accountant can manage your annual accounts, Corporation Tax return and ongoing compliance together.
                </p>
              </section>

              {/* Section 2: 5 Accountancy Firms in Ballymena to Consider */}
              <section id="firms-to-consider" className="scroll-mt-28">
                <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3">
                  5 Accountancy Firms in Ballymena to Consider
                </h2>
                <div className="w-12 h-1 bg-amber-500 mb-6 rounded" />
                <p className="text-gray-700 leading-relaxed mb-6">
                  The following firms have a listed presence in Ballymena and offer accountancy-related services. This is an overview to help you compare their locations and areas of work, rather than a ranking of their quality. Contact each practice directly to confirm its current services, fees and availability.
                </p>

                {/* Secondary Image: 5 Accountancy Firms in Ballymena.webp */}
                <div className="not-prose my-8 rounded-xl overflow-hidden shadow-md border border-gray-200 bg-gray-50">
                  <img
                    src="/5 Accountancy Firms in Ballymena.webp"
                    alt="5 Accountancy Firms in Ballymena"
                    className="w-full h-auto max-h-[460px] object-contain mx-auto"
                  />
                  <div className="p-3 bg-gray-100 text-center text-xs sm:text-sm text-gray-600 font-medium">
                    Comparing five local accountancy practices in Ballymena alongside UK-wide remote support.
                  </div>
                </div>
              </section>

              {/* Firm 1: TaxAssist Accountants */}
              <section id="taxassist-accountants" className="scroll-mt-28">
                <div className="not-prose bg-white rounded-xl border border-gray-200 p-6 sm:p-7 shadow-sm mb-8 hover:shadow-md transition-shadow">
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                    <h3 className="text-xl sm:text-2xl font-bold text-gray-900">
                      1. TaxAssist Accountants
                    </h3>
                    <span className="text-xs font-semibold px-2.5 py-1 bg-emerald-50 text-emerald-700 border border-emerald-200 rounded-full">
                      Free Initial Consultation
                    </span>
                  </div>

                  <div className="flex items-start gap-2 text-sm text-gray-600 bg-gray-50 p-3 rounded-lg mb-4">
                    <MapPin className="h-4 w-4 text-amber-600 shrink-0 mt-0.5" />
                    <span>
                      <strong>Address:</strong> 41 Linenhall Street, Ballymena, BT43 5AJ
                    </span>
                  </div>

                  <p className="text-gray-700 text-base leading-relaxed mb-4">
                    TaxAssist Accountants has a local office on Linenhall Street, next to Ballymena Central Library. Its Ballymena practice supports individuals and businesses with accountancy and tax matters, with an emphasis on straightforward advice and helping clients manage their financial responsibilities. The firm also offers free initial consultations and the option to arrange a video meeting.
                  </p>

                  <p className="text-gray-700 text-base leading-relaxed m-0">
                    Its services include support with Self Assessment and business accounting. If you are considering TaxAssist, ask for a proposal and fixed-fee quote based on the size of your business and the work required. This can help you understand what is included before making a decision.
                  </p>
                </div>
              </section>

              {/* Firm 2: Keith A Dinsmore & Co */}
              <section id="keith-a-dinsmore" className="scroll-mt-28">
                <div className="not-prose bg-white rounded-xl border border-gray-200 p-6 sm:p-7 shadow-sm mb-8 hover:shadow-md transition-shadow">
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                    <h3 className="text-xl sm:text-2xl font-bold text-gray-900">
                      2. Keith A Dinsmore &amp; Co
                    </h3>
                    <span className="text-xs font-semibold px-2.5 py-1 bg-blue-50 text-blue-700 border border-blue-200 rounded-full">
                      Chartered Accountants
                    </span>
                  </div>

                  <div className="flex items-start gap-2 text-sm text-gray-600 bg-gray-50 p-3 rounded-lg mb-4">
                    <MapPin className="h-4 w-4 text-amber-600 shrink-0 mt-0.5" />
                    <span>
                      <strong>Address:</strong> 15 Duke Street, Ballymena, BT43 6BL
                    </span>
                  </div>

                  <p className="text-gray-700 text-base leading-relaxed mb-4">
                    Keith A Dinsmore &amp; Co, also known as Dinsmore &amp; Co, is a Ballymena-based firm of Chartered Accountants. It works with businesses and individuals, including owner-managed businesses, partnerships and sole traders. Its focus includes day-to-day accounting, tax compliance and business support.
                  </p>

                  <p className="text-gray-700 text-base leading-relaxed m-0">
                    The practice also highlights cloud accounting and its relationship with QuickBooks. This may be worth exploring if you want to manage financial records digitally and have access to up-to-date information about your business. Before engaging the firm, discuss the level of ongoing support you need and whether its accounting systems suit your way of working.
                  </p>
                </div>
              </section>

              {/* Firm 3: J.A. McNicholl & Company Ltd */}
              <section id="ja-mcnicholl" className="scroll-mt-28">
                <div className="not-prose bg-white rounded-xl border border-gray-200 p-6 sm:p-7 shadow-sm mb-8 hover:shadow-md transition-shadow">
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                    <h3 className="text-xl sm:text-2xl font-bold text-gray-900">
                      3. J.A. McNicholl &amp; Company Ltd
                    </h3>
                    <span className="text-xs font-semibold px-2.5 py-1 bg-purple-50 text-purple-700 border border-purple-200 rounded-full">
                      Chartered Certified Accountants
                    </span>
                  </div>

                  <div className="flex items-start gap-2 text-sm text-gray-600 bg-gray-50 p-3 rounded-lg mb-4">
                    <MapPin className="h-4 w-4 text-amber-600 shrink-0 mt-0.5" />
                    <span>
                      <strong>Address:</strong> 18 Market Road, Ballymena, BT43 6EL
                    </span>
                  </div>

                  <p className="text-gray-700 text-base leading-relaxed mb-4">
                    J.A. McNicholl &amp; Company Ltd is an established accountancy practice based on Market Road in Ballymena. The firm is listed as a Chartered Certified Accountants practice and has been associated with accounting and financial management support for businesses.
                  </p>

                  <p className="text-gray-700 text-base leading-relaxed m-0">
                    The firm may be an option for business owners looking for help with their accounting requirements and financial records. If you are comparing providers, ask about the types of businesses it regularly works with, the services covered by its fees and whether it can provide advice beyond annual compliance work.
                  </p>
                </div>
              </section>

              {/* Firm 4: Stevenson & Wilson */}
              <section id="stevenson-wilson" className="scroll-mt-28">
                <div className="not-prose bg-white rounded-xl border border-gray-200 p-6 sm:p-7 shadow-sm mb-8 hover:shadow-md transition-shadow">
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                    <h3 className="text-xl sm:text-2xl font-bold text-gray-900">
                      4. Stevenson &amp; Wilson
                    </h3>
                    <span className="text-xs font-semibold px-2.5 py-1 bg-indigo-50 text-indigo-700 border border-indigo-200 rounded-full">
                      Accountancy &amp; Registered Audit
                    </span>
                  </div>

                  <div className="flex items-start gap-2 text-sm text-gray-600 bg-gray-50 p-3 rounded-lg mb-4">
                    <MapPin className="h-4 w-4 text-amber-600 shrink-0 mt-0.5" />
                    <span>
                      <strong>Address:</strong> 22–30 Broadway Avenue, Ballymena, BT43 7AA
                    </span>
                  </div>

                  <p className="text-gray-700 text-base leading-relaxed mb-4">
                    Stevenson &amp; Wilson is a Chartered Accountants practice based on Broadway Avenue. Its listed professional work includes accountancy and registered audit services, and the firm describes serving a range of clients, including individuals, sole traders, partnerships, companies and trusts.
                  </p>

                  <p className="text-gray-700 text-base leading-relaxed m-0">
                    Its wider client base may make it worth considering if you need more than basic bookkeeping or tax return preparation. Businesses requiring audit work or regular financial reporting should discuss the firm's experience with their particular sector and company structure before proceeding.
                  </p>
                </div>
              </section>

              {/* Firm 5: TAG Accountants (N.I.) Ltd */}
              <section id="tag-accountants" className="scroll-mt-28">
                <div className="not-prose bg-white rounded-xl border border-gray-200 p-6 sm:p-7 shadow-sm mb-8 hover:shadow-md transition-shadow">
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                    <h3 className="text-xl sm:text-2xl font-bold text-gray-900">
                      5. TAG Accountants (N.I.) Ltd
                    </h3>
                    <span className="text-xs font-semibold px-2.5 py-1 bg-teal-50 text-teal-700 border border-teal-200 rounded-full">
                      Accounts, Tax, VAT &amp; Payroll
                    </span>
                  </div>

                  <div className="flex items-start gap-2 text-sm text-gray-600 bg-gray-50 p-3 rounded-lg mb-4">
                    <MapPin className="h-4 w-4 text-amber-600 shrink-0 mt-0.5" />
                    <span>
                      <strong>Address:</strong> 81A Galgorm Road, Ballymena, BT42 1AA
                    </span>
                  </div>

                  <p className="text-gray-700 text-base leading-relaxed mb-4">
                    TAG Accountants (N.I.) Ltd is a Ballymena-based accountancy practice serving business owners and private individuals. Its listed services include accountancy, tax and payroll support, with VAT also included in its advertised service offering.
                  </p>

                  <p className="text-gray-700 text-base leading-relaxed m-0">
                    The practice may suit individuals or smaller businesses looking for a more personal approach to their accounting arrangements. If you are considering TAG, ask whether it can provide all the services you need under one arrangement, including bookkeeping, payroll, VAT and year-end accounts. It is also useful to establish who will handle your work and how often you can expect updates.
                  </p>
                </div>
              </section>

              {/* Firm 6: Henleaze Tax Consultancy */}
              <section id="henleaze" className="scroll-mt-28">
                <div className="not-prose bg-gradient-to-br from-amber-50/80 via-white to-amber-50/30 rounded-xl border-2 border-amber-300 p-6 sm:p-7 shadow-sm mb-8 hover:shadow-md transition-shadow">
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                    <h3 className="text-xl sm:text-2xl font-bold text-gray-900">
                      6. Henleaze Tax Consultancy: Remote Accounting Across the UK
                    </h3>
                    <span className="text-xs font-semibold px-2.5 py-1 bg-amber-100 text-amber-800 border border-amber-300 rounded-full">
                      Fixed-Fee Remote Specialist
                    </span>
                  </div>

                  <div className="flex items-start gap-2 text-sm text-gray-600 bg-white/80 p-3 rounded-lg border border-amber-200 mb-4">
                    <Globe className="h-4 w-4 text-amber-600 shrink-0 mt-0.5" />
                    <span>
                      <strong>Website:</strong>{" "}
                      <Link to="/" className="text-amber-700 hover:underline font-semibold">
                        Henleaze Tax Consultancy
                      </Link>{" "}
                      (Bristol Office — Remote UK-wide service)
                    </span>
                  </div>

                  <p className="text-gray-700 text-base leading-relaxed mb-4">
                    Henleaze Tax Consultancy is based in Bristol rather than Ballymena, but it provides accounting and tax services to clients across the UK. Its remote working approach may suit individuals, freelancers, landlords and small businesses who are comfortable managing their accountancy requirements online, by phone or email.
                  </p>

                  <p className="text-gray-800 font-semibold text-sm sm:text-base mb-3">
                    Its services include:
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 bg-white/90 border border-amber-200/80 rounded-xl p-4 mb-5">
                    {henleazeServices.map((item, idx) => (
                      <div key={idx} className="flex items-center gap-2.5 text-sm text-gray-800">
                        <CheckCircle2 className="h-4 w-4 text-amber-600 shrink-0" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>

                  <p className="text-gray-700 text-base leading-relaxed mb-6">
                    The consultancy focuses on{" "}
                    <Link to="/pricing" className="text-amber-700 hover:underline font-semibold">
                      fixed-fee services
                    </Link>{" "}
                    and practical tax support alongside routine compliance work. If you are based in Ballymena but do not need face-to-face meetings with a local accountant, Henleaze may be another option to compare. You can contact the firm to discuss your requirements and confirm whether its services are suitable for your circumstances.
                  </p>

                  {/* Consultation Card */}
                  <div className="bg-gray-900 text-white rounded-xl p-6 flex flex-col sm:flex-row items-center justify-between gap-5">
                    <div>
                      <p className="font-bold text-lg text-white mb-1">
                        Looking for fixed-fee accounting without borders?
                      </p>
                      <p className="text-gray-300 text-sm leading-relaxed">
                        Speak directly with Henleaze Tax Consultancy about remote accounting, Self Assessment, Corporation Tax or landlord support.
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

              {/* Section 3: Comparing the Accountancy Firms */}
              <section id="comparing-firms" className="scroll-mt-28">
                <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3">
                  Comparing the Accountancy Firms
                </h2>
                <div className="w-12 h-1 bg-amber-500 mb-6 rounded" />
                <p className="text-gray-700 leading-relaxed mb-6">
                  The table below provides a quick overview of the six options covered in this guide.
                </p>

                <div className="overflow-x-auto not-prose my-6 rounded-xl border border-gray-200 shadow-sm bg-white">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-amber-50 border-b border-amber-200 text-gray-900">
                        <th className="py-3.5 px-4 font-bold text-sm sm:text-base">Firm</th>
                        <th className="py-3.5 px-4 font-bold text-sm sm:text-base">Location</th>
                        <th className="py-3.5 px-4 font-bold text-sm sm:text-base">
                          Main areas to explore
                        </th>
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
                          <td className="py-3 px-4 text-gray-700">{row.location}</td>
                          <td className="py-3 px-4 text-gray-600">{row.areas}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="not-prose bg-amber-50/70 border-l-4 border-amber-500 rounded-r-xl p-5 my-6 flex items-start gap-3">
                  <Info className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" />
                  <p className="text-sm sm:text-base text-gray-800 leading-relaxed m-0">
                    Service descriptions are based on publicly available information. Confirm the full scope of work directly with each firm before making a decision.
                  </p>
                </div>
              </section>

              {/* Section 4: Final Thoughts */}
              <section id="final-thoughts" className="scroll-mt-28">
                <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3">
                  Final Thoughts
                </h2>
                <div className="w-12 h-1 bg-amber-500 mb-6 rounded" />
                <p className="text-gray-700 leading-relaxed mb-4">
                  Choosing an accountant involves more than comparing office locations. Consider the services offered, relevant experience, communication, professional credentials and overall fees before making your decision.
                </p>
                <p className="text-gray-700 leading-relaxed mb-6">
                  The five Ballymena practices in this guide provide local options to explore, while Henleaze Tax Consultancy offers an alternative for those comfortable working with a Bristol-based firm remotely. Contact your preferred firms, explain what support you need and compare their proposals before deciding which arrangement works best.
                </p>

                {/* Final Banner */}
                <div className="not-prose bg-gradient-to-r from-gray-900 to-gray-800 text-white rounded-xl p-8 my-8 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-md">
                  <div className="space-y-2">
                    <h3 className="text-xl font-bold text-white">
                      Ready to simplify your tax and accountancy?
                    </h3>
                    <p className="text-gray-300 text-sm max-w-xl leading-relaxed">
                      Explore our transparent, fixed-fee accountancy packages for sole traders, landlords, contractors and limited companies across the UK.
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
                      className="border-gray-600 text-black hover:text-white hover:bg-gray-800 font-semibold px-5 py-3 rounded-lg"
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

export default AccountancyFirmsInBallymena;

