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
  Receipt,
  Sparkles,
  FlaskConical,
  Layers,
} from "lucide-react";
import TrustBar from "@/components/home/TrustBar";

interface ServiceItem {
  id: string;
  title: string;
  description: string;
  linkLabel: string;
  linkTo: string;
  icon: React.ElementType;
}

const servicesData: ServiceItem[] = [
  {
    id: "contractor-accounting",
    title: "Contractor Accounting",
    description:
      "Leeds has a large contract market across financial services, legal technology, digital, engineering and the public sector, and the set-up decisions at the start of an engagement tend to follow you for years. We review IR35 against how you actually work rather than the contract alone, provide a written status opinion where the position is borderline, and handle company formation, bookkeeping, VAT, director payroll, annual accounts and your Self Assessment inside one fixed fee.",
    linkLabel: "Contractor accounting",
    linkTo: "/services/contractor-accountants",
    icon: Briefcase,
  },
  {
    id: "small-business-accounting",
    title: "Small Business Accounting",
    description:
      "If you run a small company, agency, practice or shop in Leeds, you probably want the numbers to be right and available without asking twice. We keep cloud bookkeeping current, prepare statutory accounts and Corporation Tax, handle VAT and payroll, and produce management reports that show margins and cash flow while there's still time to act on them.",
    linkLabel: "Small business accounting",
    linkTo: "/services/small-business-accountants",
    icon: Building2,
  },
  {
    id: "landlord-accounting",
    title: "Landlord accounting",
    description:
      "Leeds landlords deal with a rental market that runs from city-centre apartments to family homes in Headingley and Horsforth, and each brings different tax points. We report rental income, claim allowable expenses properly and apply the mortgage interest rules, which give a basic-rate tax credit rather than a deduction. Capital Gains Tax planning happens before a sale rather than after, and portfolio reporting keeps a growing set of properties organised.",
    linkLabel: "Landlord accounting",
    linkTo: "/services/landlord-accountants",
    icon: Home,
  },
  {
    id: "payroll",
    title: "Payroll",
    description:
      "Payroll is invisible when it works and very visible when it doesn't. We run weekly or monthly pay runs, RTI submissions, pension auto-enrolment and starter or leaver changes for Leeds employers, including director payroll if you pay yourself a small salary alongside dividends.",
    linkLabel: "Payroll and HR",
    linkTo: "/services/payroll-and-hr-services",
    icon: Users,
  },
  {
    id: "tax-planning",
    title: "Tax planning",
    description:
      "A conversation in the spring usually changes what you owe the following January. We look at salary and dividend splits, pension contributions, profit extraction and the timing of disposals, then revisit the structure when your circumstances change rather than leaving it on last year's assumptions.",
    linkLabel: "Tax planning",
    linkTo: "/services/tax-planning",
    icon: Calculator,
  },
  {
    id: "outsourced-accounting",
    title: "Outsourced accounting",
    description:
      "If you've outgrown doing the books yourself but aren't ready to hire a finance person, this fills the gap. We take on bookkeeping, management accounts, payroll, VAT and cash-flow monitoring, giving you financial management without adding to headcount.",
    linkLabel: "Outsourced accounting",
    linkTo: "/services/outsourced-accounting-services",
    icon: Layers,
  },
  {
    id: "vat-bookkeeping",
    title: "VAT and bookkeeping",
    description:
      "Most VAT penalties come from timing and record-keeping rather than wrong numbers. We handle VAT registration, returns and Making Tax Digital compliance, and keep bank reconciliations current so the return isn't a scramble at the end of the quarter.",
    linkLabel: "VAT and bookkeeping",
    linkTo: "/services/vat-and-bookkeeping-accounting-services",
    icon: Receipt,
  },
  {
    id: "company-secretarial",
    title: "Company secretarial",
    description:
      "Companies House deadlines are easy to miss because they come round once a year. We handle incorporations, confirmation statements, statutory registers and director or shareholder changes, and keep the record straight when investment or a new partner arrives.",
    linkLabel: "Company secretarial",
    linkTo: "/services/company-secretarial-services",
    icon: Building,
  },
  {
    id: "rd-tax-relief",
    title: "R&D tax relief",
    description:
      "Leeds has a wide base of software, engineering, manufacturing and professional-services businesses, and plenty of them solve technical problems without calling it research. We assess whether your work involves genuine scientific or technological uncertainty and prepare the claim if it does. If it wouldn't stand up, we say so before you spend time on it.",
    linkLabel: "R&D tax credit services",
    linkTo: "/services/rd-tax-credit-claim",
    icon: FlaskConical,
  },
  {
    id: "personal-tax",
    title: "Personal tax and Self Assessment",
    description:
      "Dividends, rental profit, a day rate and the occasional share sale all end up on one return. We prepare it, reconcile the different income sources before filing, and explain each figure and payment on account so nothing arrives as a surprise.",
    linkLabel: "Personal tax and Self Assessment",
    linkTo: "/services/personal-tax-and-self-assessment-service",
    icon: FileText,
  },
];

const faqs = [
  {
    question: "Do I need to visit an office in Leeds to work with you?",
    answer:
      "No. We don't have a Leeds office. Everything happens by video call, phone, email and secure document sharing. If you specifically want face-to-face meetings, we're not the right fit, and we'd rather say so now than after you've signed up.",
  },
  {
    question: "Who decides my IR35 status if I contract in Leeds?",
    answer:
      "It depends on the client's size. Medium and large private-sector clients and public bodies must assess your status and issue a Status Determination Statement. If the client is small under the current thresholds, responsibility sits with your own limited company. The thresholds changed in April 2026, so a client that was medium last year may not be now.",
  },
  {
    question: "I'm with a Leeds accountant already. How disruptive is switching?",
    answer:
      "Less than most people expect. We contact your current accountant for professional clearance and your records, get up to speed on where you are in the tax year, and continue from there. Provided the handover starts before a filing deadline, clients rarely notice a gap.",
  },
  {
    question: "Do you understand Leeds sectors like financial services, legal, tech and construction?",
    answer:
      "Yes. We work with clients across professional services, technology, engineering, construction, retail and property in Leeds, and the advice is shaped around how your business actually operates. If a rule is specific to your sector, we explain it rather than assuming you already know it.",
  },
  {
    question: "Are there tax reliefs particularly relevant to Leeds businesses?",
    answer:
      "Nothing unique to Leeds, but the city's mix of software, engineering, manufacturing and professional services means R&D tax relief comes up more often than owners expect. If your business has solved a technical problem without an off-the-shelf answer, it's worth a conversation. We'll tell you honestly if it isn't a fit.",
  },
  {
    question: "How much will it cost as a Leeds client?",
    answer:
      "The same as anywhere else in the UK. You get a fixed quote before any work starts, based on what you actually need, with no hourly billing and no charge for a routine phone call.",
  },
  {
    question: "Can you help a landlord with one property in Headingley?",
    answer:
      "Yes. Single-property landlords still need the mortgage interest rules, allowable expenses and Capital Gains Tax handled correctly, and the reporting is the same whether you own one property or six.",
  },
  {
    question: "Can I switch to you partway through the year if I've already filed?",
    answer:
      "Yes. We pick up from wherever you are, review what's already been submitted and take over the remaining deadlines. If something in the previous filing needs correcting, we'll tell you rather than leaving it.",
  },
];

const AccountantInLeeds: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <Layout>
      <Helmet>
        <title>Accountant in Leeds | Henleaze Tax Consultancy</title>
        <meta
          name="description"
          content="An accountant in Leeds who explains reasoning, not just the number. Fixed fees for contractors, landlords & small businesses across Leeds & West Yorkshire."
        />
        <meta
          name="keywords"
          content="accountant in Leeds, Leeds contractor accountant, Leeds landlord accountant, Leeds small business accountant, West Yorkshire accountant"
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
              <span>Serving Leeds &amp; West Yorkshire</span>
            </div>

            <h1 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-white mb-6 leading-tight">
              Accountant in Leeds{" "}
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-gold via-amber-200 to-white">
                for Contractors, Landlords &amp; Small Businesses
              </span>
            </h1>

            <div className="mb-8 rounded-2xl overflow-hidden border border-white/15 shadow-2xl bg-navy-light/50">
              <img
                src="/Leeds.png"
                alt="Accountant in Leeds - Henleaze Tax Consultancy"
                className="w-full h-auto max-h-[420px] object-cover object-center"
              />
            </div>

            <div className="space-y-4 max-w-3xl mx-auto text-base sm:text-lg text-slate-300 leading-relaxed font-normal mb-10">
              <p>
                Most people don't switch accountants because of a mistake. They switch because they're not sure the advice is right, or because a simple question takes a fortnight to answer. In a city as full of professional services firms as Leeds, that's a strange thing to put up with.
              </p>
              <p>
                Henleaze Tax Consultancy works with contractors, landlords, sole traders and small businesses across Leeds. We're based in Bristol and work with you online through cloud accounting, video calls, phone and email, so nothing depends on fitting a meeting into your week. Every job is quoted at a fixed fee before we start.
              </p>
              <p>
                We look after clients in Leeds city centre, Chapel Allerton, Headingley, Roundhay, Horsforth, Kirkstall, Meanwood, Alwoodley and Wetherby, as well as across West Yorkshire in Bradford, Wakefield and Harrogate.
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-4">
              <Button
                asChild
                size="lg"
                className="bg-gold hover:bg-amber-400 text-navy font-bold rounded-xl shadow-lg hover:scale-105 transition-all duration-300"
              >
                <Link to="/contact">
                  Tell Us What's Bothering You
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <TrustBar />

      {/* ═══════════════════════ QUESTIONS THAT COST MONEY ═══════════════════════ */}
      <section className="py-20 bg-slate-50 border-t border-slate-200/80">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold text-navy">
              The Questions That Actually Cost Money
            </h2>
            <div className="w-20 h-1 bg-gold mx-auto mt-4 rounded-full" />
          </div>

          <div className="max-w-4xl mx-auto bg-white rounded-3xl p-8 sm:p-12 shadow-xl border border-slate-200/80 space-y-6 text-slate-700 text-base sm:text-lg leading-relaxed">
            <p>
              A lot of accounting work is routine. The part that changes what you pay usually comes down to a handful of decisions, and they're the ones worth getting right.
            </p>
            <p>
              If you're a contractor, the question is whether your engagement sits inside or outside IR35, and what the answer does to your take-home pay. Since April 2026, more private-sector clients fall under the small-company thresholds, which means responsibility for the determination can sit with your own company rather than the end client. That's worth checking at the start of each engagement, not once.
            </p>
            <p>
              If you're a landlord, it's usually the mortgage interest rules, which costs people money in both directions: claiming too much and claiming too little. If you're a sole trader, it's whether you've registered at the right time and claimed what you're allowed to. If you run a company, it's how you take money out.
            </p>
            <p className="font-semibold text-navy">
              None of these are complicated once you've talked them through. They're expensive when nobody does.
            </p>
          </div>
        </div>
      </section>

      {/* ═══════════════════════ SERVICES SECTION ═══════════════════════ */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold text-navy">
              Services For Leeds Clients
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

                  <p
                    className={`leading-relaxed mb-6 ${
                      isBlue ? "text-slate-300" : "text-slate-600"
                    }`}
                  >
                    {service.description}
                  </p>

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
                    <Link
                      to={service.linkTo}
                      className={`inline-flex items-center gap-1.5 transition-colors ${
                        isBlue
                          ? "text-gold hover:text-amber-300"
                          : "text-navy hover:text-gold"
                      }`}
                    >
                      {service.linkLabel}
                      <ArrowRight className="h-4 w-4 text-gold" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="text-center mt-12">
            <Button
              asChild
              size="lg"
              className="bg-navy hover:bg-navy-light text-white font-bold rounded-xl shadow-md hover:scale-105 transition-all duration-300"
            >
              <Link to="/services">
                Explore All
                <ArrowRight className="ml-2 h-4 w-4 text-gold" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* ═══════════════════════ PEOPLE WE WORK WITH ═══════════════════════ */}
      <section className="py-20 bg-slate-50 border-t border-slate-200/80">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto bg-white rounded-3xl p-8 sm:p-12 shadow-xl border border-slate-200/80">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-50 border border-amber-200 text-amber-700 text-xs font-semibold uppercase tracking-wider mb-5">
              <Sparkles className="h-3.5 w-3.5" />
              Who We Help
            </div>

            <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold text-navy leading-tight mb-6">
              The People We Work With in Leeds
            </h2>

            <div className="space-y-4 text-slate-700 text-base sm:text-lg leading-relaxed mb-8">
              <p>
                If you're a contractor, you're probably less interested in accounting theory and more interested in whether you're inside or outside IR35, and what that means for your take-home pay. We keep that conversation practical.
              </p>
              <p>
                If you're a small business owner, you likely want your numbers to just be correct, on time, without you having to check the accountant's work. That's the baseline we work to.
              </p>
              <p>
                If you're a sole trader, deadlines probably feel like they sneak up on you. We build in enough lead time that they don't.
              </p>
              <p>
                If you're a landlord, whether it's one property or several, the goal is straightforward: know what you owe, know what you can legitimately claim, and don't get caught out by a rule change you didn't hear about.
              </p>
              <p>
                If you're starting a business, the decisions you make about structure and setup now tend to matter more later than people expect. Worth getting right from day one.
              </p>
            </div>

            <Button
              asChild
              size="lg"
              className="bg-gold hover:bg-amber-400 text-navy font-bold rounded-xl shadow-lg"
            >
              <Link to="/pricing">
                See Our Pricing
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
                Questions Leeds Clients Ask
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

      <NearbyLocationsSection currentCity="Leeds" />
      <LatestBlogsSection />

      {/* ═══════════════════════ FINAL CTA ═══════════════════════ */}
      <section className="py-20 bg-navy text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="font-display text-3xl sm:text-4xl font-bold mb-4">
              Ready When You Are
            </h2>
            <p className="text-slate-300 text-lg leading-relaxed mb-8">
              If you want an accountant in Leeds who explains the reasoning and answers when you need them to, get in touch. The first conversation costs nothing and commits you to nothing.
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

export default AccountantInLeeds;
