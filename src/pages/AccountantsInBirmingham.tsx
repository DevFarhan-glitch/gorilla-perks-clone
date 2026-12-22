import React, { useState, useEffect } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import Layout from "@/components/layout/Layout";
import NearbyLocationsSection from "@/components/common/NearbyLocationsSection";
import LatestBlogsSection from "@/components/common/LatestBlogsSection";
import { Button } from "@/components/ui/button";
import {
  MapPin,
  ArrowRight,
  ChevronDown,
  Briefcase,
  Building2,
  Home,
  Users,
  Calculator,
  FileText,
  Building,
  Sparkles,
} from "lucide-react";
import TrustBar from "@/components/home/TrustBar";

interface ServiceItem {
  id: string;
  title: string;
  paragraphs: string[];
  links: { label: string; to: string }[];
  icon: React.ElementType;
}

const districtRows = [
  {
    area: "Jewellery Quarter",
    driver: "Manufacturing, jewellery, craft and design studios",
    need: "Stock records, VAT, year-end accounts and R&D reviews",
  },
  {
    area: "Digbeth and city centre",
    driver: "Creative agencies, media, tech and professional services",
    need: "Bookkeeping, VAT, payroll and contractor company accounts",
  },
  {
    area: "Edgbaston and Harborne",
    driver: "Professional services, healthcare and rented property",
    need: "Self Assessment, rental income and portfolio reporting",
  },
  {
    area: "Aston and the A34 corridor",
    driver: "Logistics, wholesale and construction supply",
    need: "CIS, payroll, VAT and cash-flow reporting",
  },
  {
    area: "Solihull and Sutton Coldfield",
    driver: "Consultancies, directors and property investors",
    need: "Tax planning, dividends and Capital Gains Tax",
  },
];

const servicesData: ServiceItem[] = [
  {
    id: "contractor-accounting",
    title: "Contractor Accounting in Birmingham",
    paragraphs: [
      "Birmingham's construction, engineering and infrastructure projects create steady contract work, and the first few weeks of a contract tend to shape your take-home pay for years. As your contractor accountant in Birmingham, we review IR35 against the actual working practices rather than accepting a blanket determination, and we set up your limited company, handle CIS if you're in construction, and plan your salary and dividend split.",
      "Bookkeeping, VAT, director payroll, annual accounts, Corporation Tax and Self Assessment all sit inside the same fixed fee. If you're offered a new contract, send it over before you sign — it's far easier to fix a status question then than after the first invoice.",
    ],
    links: [{ label: "Contractor accounting", to: "/services/contractor-accountants" }],
    icon: Briefcase,
  },
  {
    id: "small-business-accounting",
    title: "Small Business and Bookkeeping Support",
    paragraphs: [
      "The Jewellery Quarter still has working workshops and studios alongside the bigger names, and if you hold stock or make things, your records need to show more than turnover. We keep stock and work-in-progress accurate, run cloud bookkeeping and bank reconciliations, handle VAT and Making Tax Digital, and manage payroll for a small team.",
      "Year-end accounts and Corporation Tax come with management reports showing margins and cash flow, so you can act while there's still time. For development work, we'll also check whether an R&D claim would stand up. Agencies and consultancies in Digbeth get the same service in a lighter form: current books, clean VAT returns and simple quarterly figures.",
    ],
    links: [{ label: "Small business accounting", to: "/services/small-business-accountants" }],
    icon: Building2,
  },
  {
    id: "landlord-accounting",
    title: "Landlord Accounting Across Birmingham",
    paragraphs: [
      "Birmingham's rental market runs from city-centre flats to suburban family homes and shared houses, and each brings its own tax points. We report rental income, claim the expenses you're entitled to and apply the mortgage interest rules, which give a basic-rate tax credit rather than a deduction.",
      "Property bookkeeping stays current through the year, and Capital Gains Tax planning happens before a sale rather than after. We'll also help you decide whether to hold property personally or through a company. If you let shared houses, licensing costs affect your figures, and improvements are treated differently from repairs — so send us the details.",
    ],
    links: [{ label: "Landlord accounting", to: "/services/landlord-accountants" }],
    icon: Home,
  },
  {
    id: "payroll-services",
    title: "Payroll for Birmingham Employers",
    paragraphs: [
      "Taking on staff means payslips, pension contributions and monthly HMRC reports, and it's easy to fall behind in a busy month. We run the whole cycle: weekly or monthly pay runs, RTI submissions, auto-enrolment and starter or leaver changes.",
      "Director payroll is handled alongside employee payroll, which matters if you take a small salary and dividends from your own company. We also watch salary sacrifice and tax code changes, so a routine adjustment doesn't become an underpayment by year end.",
    ],
    links: [{ label: "Payroll and HR", to: "/services/payroll-and-hr-services" }],
    icon: Users,
  },
  {
    id: "tax-planning",
    title: "Tax Planning for Directors and Higher Earners",
    paragraphs: [
      "If profits are growing, a review before your year end can be worth real money. We look at salary and dividend splits, pension contributions, when to take income or sell assets, and how much to set aside so tax bills don't squeeze cash flow, covering profit extraction, structure and Capital Gains Tax for directors across Birmingham and Solihull.",
      "Timing matters as much as the numbers. Dividend timing, the year you dispose of an asset and the year you make a pension contribution can each change the bill without changing the business, so we plan them during the year rather than in the final weeks.",
    ],
    links: [{ label: "Tax planning", to: "/services/tax-planning" }],
    icon: Calculator,
  },
  {
    id: "personal-tax",
    title: "Personal Tax and Self Assessment",
    paragraphs: [
      "Your day rate, dividends, rental profit and any share sales all land on the same return, and the interactions between them are where most people get caught out. We prepare it, explain each figure and tell you what's due and when, including payments on account if this is your first year with untaxed income.",
      "For clients with several income sources, we reconcile employment, self-employment, property and investments before filing rather than treating each in isolation. If HMRC sends a query or a letter that doesn't make sense, we handle it and explain what it means.",
    ],
    links: [
      {
        label: "Personal tax and Self Assessment",
        to: "/services/personal-tax-and-self-assessment-service",
      },
    ],
    icon: FileText,
  },
  {
    id: "company-formation",
    title: "Company Formation and Companies House",
    paragraphs: [
      "Setting up a limited company is straightforward; keeping the record straight as directors and shareholders change is where people slip. We handle formation with same-day registration, Corporation Tax registration and a registered office, so the company starts in the right order.",
      "After incorporation we maintain confirmation statements, statutory registers and director or shareholder updates, which matters once investment or a new partner arrives. VAT registration and bookkeeping are set up at the same time, so your records are consistent from the first transaction.",
    ],
    links: [
      { label: "Company secretarial", to: "/services/company-secretarial-services" },
      { label: "VAT and bookkeeping", to: "/services/vat-and-bookkeeping-accounting-services" },
    ],
    icon: Building,
  },
];

const faqs = [
  {
    question: "Who are the best accountants in Birmingham for contractors?",
    answer:
      "The best accountant for a contractor is one who reviews IR35 against your actual working practices, not just the contract wording, and who quotes a fixed fee covering company accounts, VAT, payroll and Self Assessment together. Henleaze Tax Consultancy provides contractor accounting for Birmingham clients working on construction, engineering, infrastructure and professional-services projects, delivered online from Bristol. We also handle CIS registration and deduction statements for subcontractors.",
  },
  {
    question: "Do you have an office in Birmingham?",
    answer:
      "No. We're based in Bristol, at CEED House on Wilder Street, and work with Birmingham clients remotely by video call, phone, email and secure document sharing. You never need to travel for a meeting, and your postcode doesn't change the service or the price.",
  },
  {
    question: "Can you help a contractor working on a Birmingham construction project with CIS?",
    answer:
      "Yes. We handle CIS registration, monthly returns, deduction statements and reconciliation for construction subcontractors, alongside limited company accounts, VAT, payroll and IR35 reviews. If you work through your own company rather than as a CIS subcontractor, we'll check which arrangement actually suits the engagement before you start.",
  },
  {
    question: "Can you help a small manufacturer or maker in the Jewellery Quarter?",
    answer:
      "Yes. We work with workshops, studios and small manufacturers on stock and work-in-progress records, bookkeeping, VAT, payroll, year-end accounts and Corporation Tax. Where a business is developing products or processes, we also review whether an R&D tax relief claim would stand up before any work is done on it.",
  },
  {
    question: "I rent out flats in Edgbaston and Solihull. How is the rental income taxed?",
    answer:
      "Your rental profit, after allowable expenses, is added to your other income and reported on a Self Assessment return. Mortgage interest isn't deducted as a cost; instead you receive a basic-rate tax credit equal to 20% of the interest. If you sell a property, Capital Gains Tax applies to the gain and must be reported and paid within 60 days of completion for residential property.",
  },
  {
    question: "Should I hold my Birmingham rental properties through a limited company?",
    answer:
      "It depends on your portfolio size, mortgage arrangements, other income and long-term plans. A limited company can suit some landlords and create problems for others, particularly where properties have large personal mortgages or you need regular income. We'll look at your situation and explain the trade-offs before you decide, rather than applying a default answer.",
  },
  {
    question: "Do you work with businesses in Solihull, Sutton Coldfield and across the West Midlands?",
    answer:
      "Yes. We support clients across Birmingham and the wider West Midlands, including Solihull, Sutton Coldfield, Moseley, Kings Heath, Harborne, Erdington and Digbeth. Because we work online, the service and the fee are the same wherever you're based.",
  },
  {
    question: "Can you help if I'm starting a new business in Birmingham?",
    answer:
      "Yes. We'll help you choose between sole trader and limited company status, register with HMRC and Companies House, set up VAT if needed, and put bookkeeping in place from the first transaction. Starting correctly is usually cheaper than correcting a structure later, particularly once you take on a partner or investor.",
  },
  {
    question: "How much does an accountant cost for a small business in Birmingham?",
    answer:
      "It depends on your structure, transaction volume, whether you're VAT registered, how many staff you employ and whether payroll is included. A sole trader with simple records costs less than a limited company with VAT, payroll and management reporting. We quote a fixed fee based on your actual requirements before any work begins, so there are no hourly charges or surprise invoices.",
  },
  {
    question: "Is your pricing different for Birmingham clients compared with Bristol clients?",
    answer:
      "No. Fees are based on the work required, not your location. A Birmingham contractor, landlord or small business pays the same fixed fee as an equivalent client in Bristol, agreed before work starts.",
  },
];

const AccountantsInBirmingham: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <Layout>
      <Helmet>
        <title>Accountants in Birmingham UK | Henleaze Tax Consultancy</title>
        <meta
          name="description"
          content="Fixed-fee accountancy for Birmingham's contractors, landlords and independent businesses. One named accountant, plain-English advice and no hourly billing."
        />
        <meta
          name="keywords"
          content="accountants in birmingham UK, Birmingham contractor accountant, Birmingham small business accountant, Birmingham landlord accountant, Solihull accountant"
        />
      </Helmet>

      {/* ═══════════════════════ HERO SECTION ═══════════════════════ */}
      <section className="relative pt-32 pb-24 lg:pt-36 lg:pb-28 overflow-hidden bg-navy text-white">
        <div className="absolute inset-0 z-0 opacity-30 pointer-events-none">
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[850px] h-[850px] bg-gradient-to-tr from-blue-600/40 via-indigo-600/20 to-gold/30 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-gradient-to-tl from-gold/20 via-amber-500/10 to-transparent rounded-full blur-3xl" />
        </div>

        <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-gold text-xs sm:text-sm font-semibold mb-6 shadow-md">
              <MapPin className="h-4 w-4 text-gold" />
              <span>Serving Birmingham &amp; the West Midlands</span>
            </div>

            <h1 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-white mb-6 leading-tight">
              Accountants in Birmingham{" "}
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-gold via-amber-200 to-white">
                Tax &amp; Business Support for Contractors, SMEs &amp; Landlords
              </span>
            </h1>

            <div className="mb-8 rounded-2xl overflow-hidden border border-white/15 shadow-2xl bg-navy-light/50">
              <img
                src="/birmingham.png"
                alt="Accountants in Birmingham UK - Henleaze Tax Consultancy"
                className="w-full h-auto max-h-[420px] object-cover object-center"
              />
            </div>

            <div className="space-y-4 max-w-3xl mx-auto text-base sm:text-lg text-slate-300 leading-relaxed font-normal mb-10">
              <p>
                Birmingham isn't really one business community. The Jewellery Quarter, Digbeth, Edgbaston, Aston, the city centre and Solihull all run on different kinds of work, and the accounting questions change with them. A contractor on a city-centre project, a landlord in Edgbaston and a maker in the Jewellery Quarter rarely need the same advice.
              </p>
              <p>
                Henleaze Tax Consultancy provides accounting and tax support for Birmingham contractors, landlords, sole traders and small businesses. We're based in Bristol and work with you online through cloud accounting, video calls, phone and email. You never need to travel for a meeting, and every job is quoted at a fixed price before we start.
              </p>
              <p>
                We look after clients across Birmingham, including the Jewellery Quarter, Digbeth, Edgbaston, Aston, Moseley, Kings Heath, Harborne, Erdington and Sutton Coldfield, plus Solihull and the wider West Midlands.
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-4">
              <Button
                asChild
                size="lg"
                className="bg-gold hover:bg-amber-400 text-navy font-bold rounded-xl shadow-lg hover:scale-105 transition-all duration-300"
              >
                <Link to="/contact">
                  Book a Free Consultation
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-white/25 text-black hover:text-white hover:bg-white/10 rounded-xl"
              >
                <Link to="/contact">Contact Us</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <TrustBar />

      {/* ═══════════════════════ DISTRICT BY DISTRICT ═══════════════════════ */}
      <section className="py-20 bg-slate-50 border-t border-slate-200/80">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold text-navy">
              Birmingham, District By District
            </h2>
            <div className="w-20 h-1 bg-gold mx-auto mt-4 rounded-full" />
          </div>

          <div className="max-w-5xl mx-auto bg-white rounded-3xl shadow-xl border border-slate-200/80 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm sm:text-base">
                <thead>
                  <tr className="bg-navy text-white">
                    <th className="px-6 py-4 font-semibold">Area</th>
                    <th className="px-6 py-4 font-semibold">What tends to drive the work</th>
                    <th className="px-6 py-4 font-semibold">What clients usually need</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {districtRows.map((row, idx) => (
                    <tr key={row.area} className={idx % 2 === 0 ? "bg-white" : "bg-slate-50/70"}>
                      <td className="px-6 py-4 font-bold text-navy">{row.area}</td>
                      <td className="px-6 py-4 text-slate-700">{row.driver}</td>
                      <td className="px-6 py-4 text-slate-700">{row.need}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════ SERVICES SECTION ═══════════════════════ */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold text-navy">
              How We Support Birmingham Clients
            </h2>
            <div className="w-20 h-1 bg-gold mx-auto mt-4 rounded-full" />
          </div>

          <div className="max-w-5xl mx-auto space-y-8">
            {servicesData.map((service, idx) => {
              const Icon = service.icon;
              const isBlue = idx % 2 === 0;
              return (
                <div
                  key={service.id}
                  className={`rounded-2xl p-8 shadow-md border transition-all duration-300 group ${
                    isBlue
                      ? "bg-navy text-white border-navy-light hover:shadow-xl hover:border-gold/50"
                      : "bg-white text-slate-900 border-slate-200/80 hover:shadow-xl hover:border-gold/50"
                  }`}
                >
                  <div className="flex items-start gap-4 mb-4">
                    <div
                      className={`h-12 w-12 rounded-2xl flex items-center justify-center shrink-0 transition-colors duration-300 ${
                        isBlue
                          ? "bg-white/10 text-gold group-hover:bg-gold group-hover:text-navy"
                          : "bg-blue-50 text-blue-600 group-hover:bg-gold group-hover:text-navy"
                      }`}
                    >
                      <Icon className="h-6 w-6" />
                    </div>
                    <h3
                      className={`font-display text-xl sm:text-2xl font-bold pt-1.5 transition-colors ${
                        isBlue
                          ? "text-white group-hover:text-gold"
                          : "text-navy group-hover:text-gold"
                      }`}
                    >
                      {service.title}
                    </h3>
                  </div>

                  <div
                    className={`space-y-4 leading-relaxed mb-6 ${
                      isBlue ? "text-slate-300" : "text-slate-600"
                    }`}
                  >
                    {service.paragraphs.map((p, i) => (
                      <p key={i}>{p}</p>
                    ))}
                  </div>

                  <div
                    className={`flex flex-wrap items-center gap-4 text-sm font-bold pt-4 border-t ${
                      isBlue ? "border-white/10" : "border-slate-100"
                    }`}
                  >
                    <span
                      className={`font-medium ${
                        isBlue ? "text-slate-400" : "text-slate-500"
                      }`}
                    >
                      More:
                    </span>
                    {service.links.map((l) => (
                      <Link
                        key={l.to}
                        to={l.to}
                        className={`inline-flex items-center gap-1.5 transition-colors ${
                          isBlue
                            ? "text-gold hover:text-amber-300"
                            : "text-navy hover:text-gold"
                        }`}
                      >
                        {l.label}
                        <ArrowRight className="h-4 w-4 text-gold" />
                      </Link>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ═══════════════════════ WHY BIRMINGHAM CLIENTS CHOOSE US ═══════════════════════ */}
      <section className="py-20 bg-navy text-white relative overflow-hidden">
        <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto bg-white/5 backdrop-blur-sm rounded-3xl p-8 sm:p-12 border border-white/10 shadow-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20 text-gold text-xs font-semibold uppercase tracking-wider mb-5">
              <Sparkles className="h-3.5 w-3.5" />
              Why Choose Us
            </div>

            <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold text-white leading-tight mb-6">
              Why Birmingham Clients Choose Henleaze Tax Consultancy
            </h2>

            <div className="space-y-4 text-slate-300 text-base sm:text-lg leading-relaxed mb-8">
              <p>
                Choosing an accountant is about more than filing accounts on time. You want someone who explains things without jargon, answers when you call, and remembers what your business actually does — whether you're a sole trader in Solihull, a landlord with flats near the city centre, or a contractor on one of Birmingham's regeneration projects.
              </p>
              <p>
                We work online from Bristol, so there's no office to visit and no travel time to build into your week. In practice, that means your books are current, your VAT and payroll deadlines are met, and questions get answered by phone, email or video call rather than waiting for your next appointment. You deal with the same small team each time, so you're not explaining your situation from scratch.
              </p>
              <p>
                You'll also hear from us before a deadline rather than after it. If something looks like it needs attention — a VAT threshold approaching, a director's loan building up, a property sale that will trigger Capital Gains Tax — we raise it while there's still a decision to make.
              </p>
            </div>

            <Button
              asChild
              size="lg"
              className="bg-gold hover:bg-amber-400 text-navy font-bold rounded-xl shadow-lg"
            >
              <Link to="/contact">
                Contact us
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* ═══════════════════════ FAQS ═══════════════════════ */}
      <section className="py-20 bg-navy text-white relative overflow-hidden">
        <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-white">
                Frequently Asked Questions
              </h2>
              <div className="w-20 h-1 bg-gold mx-auto mt-4 rounded-full" />
            </div>

            <div className="space-y-4">
              {faqs.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={idx}
                    className="border border-white/15 rounded-2xl overflow-hidden transition-all duration-300 hover:border-gold/60 shadow-sm bg-white/5 backdrop-blur-md"
                  >
                    <button
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="w-full flex items-center justify-between p-6 text-left hover:bg-white/5 transition-colors cursor-pointer"
                    >
                      <span className="font-display font-bold text-base sm:text-lg text-white pr-4">
                        {faq.question}
                      </span>
                      <ChevronDown
                        className={`h-5 w-5 text-gold shrink-0 transition-transform duration-300 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>

                    {isOpen && (
                      <div className="px-6 pb-6 pt-2 text-slate-300 text-sm sm:text-base leading-relaxed border-t border-white/10">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <NearbyLocationsSection currentCity="Birmingham" />
      <LatestBlogsSection />

      {/* ═══════════════════════ FINAL CTA ═══════════════════════ */}
      <section className="py-20 bg-navy text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="font-display text-3xl sm:text-4xl font-bold mb-4">
              Ready for Tidier Books?
            </h2>
            <p className="text-slate-300 text-lg leading-relaxed mb-8">
              If you want accountants in Birmingham who quote a fixed price and explain what they're doing, send us a message. We'll talk through your situation and tell you honestly what you need. Then you decide.
            </p>
            <Button
              asChild
              size="lg"
              className="bg-gold hover:bg-amber-400 text-navy font-bold rounded-xl shadow-lg hover:scale-105 transition-all duration-300"
            >
              <Link to="/contact">
                Book a Free Consultation
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default AccountantsInBirmingham;
