import React, { useState, useEffect } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import Layout from "@/components/layout/Layout";
import TrustBar from "@/components/home/TrustBar";
import LatestBlogsSection from "@/components/common/LatestBlogsSection";
import { Button } from "@/components/ui/button";
import {
  ShieldCheck,
  FileSearch,
  Scale,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Briefcase,
  Code2,
  HardHat,
  LineChart,
  Users,
  Building2,
  Sparkles,
  MapPin,
  Clock,
  Award,
  Layers,
} from "lucide-react";

const assistPoints = [
  "Understanding the off-payroll working rules and how they apply to your engagements.",
  "Reviewing contractual terms and relevant working arrangements.",
  "Understanding inside and outside IR35 status and their tax implications.",
  "Identifying accounting and tax responsibilities connected with IR35.",
  "Supporting limited company contractors with related tax and accounting matters.",
  "Reviewing changes to contracts or working practices that may affect your IR35 position.",
];

const ir35Factors = [
  {
    title: "Control",
    description: "Who decides how, when and where the work is carried out?",
    icon: Scale,
  },
  {
    title: "Substitution",
    description: "Can you genuinely provide a suitably qualified replacement to perform the work?",
    icon: Users,
  },
  {
    title: "Mutuality of obligation",
    description: "What obligations exist between the parties to provide and accept work?",
    icon: Layers,
  },
  {
    title: "Financial arrangements",
    description: "Are you exposed to financial risk or responsible for correcting defective work?",
    icon: LineChart,
  },
  {
    title: "Working practices",
    description: "Does the day-to-day working relationship reflect the written contract?",
    icon: FileSearch,
  },
];

const contractorTypes = [
  {
    title: "IT contractors",
    description: "Software developers, programmers, IT consultants and technology specialists working on client assignments.",
    icon: Code2,
  },
  {
    title: "Engineering contractors",
    description: "Engineers and technical consultants providing project-based services.",
    icon: Building2,
  },
  {
    title: "Management consultants",
    description: "Independent professionals advising businesses on operations, strategy and business development.",
    icon: LineChart,
  },
  {
    title: "Construction contractors",
    description: "Specialists and consultants working on construction and infrastructure projects.",
    icon: HardHat,
  },
  {
    title: "Freelancers",
    description: "Professionals providing specialist services to agencies, businesses and other organisations.",
    icon: Briefcase,
  },
  {
    title: "Limited company directors",
    description: "Directors operating personal service companies and receiving income from contracting engagements.",
    icon: Award,
  },
];

const whyChooseItems = [
  {
    title: "Contractor-focused expertise",
    description: "Support with IR35 requirements, limited company accounting, payroll and contractor taxation.",
    icon: Briefcase,
  },
  {
    title: "Clear and practical advice",
    description: "Straightforward explanations to help you understand your IR35 responsibilities and tax position.",
    icon: Sparkles,
  },
  {
    title: "Complete accounting support",
    description: "Assistance with bookkeeping, VAT, Corporation Tax, payroll and Self Assessment alongside IR35 guidance.",
    icon: Layers,
  },
  {
    title: "Bristol-based, UK-wide service",
    description: "Based in Bristol, we support contractors and businesses across the UK through flexible remote accounting services.",
    icon: MapPin,
  },
  {
    title: "Reliable compliance support",
    description: "We help you understand your tax obligations, maintain accurate records and manage your accounting responsibilities.",
    icon: ShieldCheck,
  },
];

const faqs = [
  {
    question: "What is IR35 accounting?",
    answer:
      "IR35 accounting involves managing the tax and accounting responsibilities associated with the off-payroll working rules. It can include understanding employment status, reviewing relevant contracts, explaining tax implications and supporting contractors with their limited company accounting.",
  },
  {
    question: "Do I need an IR35 accountant?",
    answer:
      "You may benefit from an IR35 accountant if you provide services through your own limited company and are unsure how the off-payroll working rules affect your contracts. An accountant can help explain the relevant requirements, review contractual information and support your wider tax and accounting responsibilities.",
  },
  {
    question: "How do I know if I am inside or outside IR35?",
    answer:
      "Your employment status depends on the terms of your engagement and your actual working practices. Factors such as control, substitution, mutuality of obligation and financial risk may be relevant. Each contract should be considered on its own circumstances.",
  },
  {
    question: "Can an accountant review my IR35 contract?",
    answer:
      "An accountant can review relevant contractual terms and explain potential tax and compliance concerns. However, the written contract should also be considered alongside actual working practices. Where the client is responsible for making the determination, the client must take reasonable care and issue the appropriate Status Determination Statement.",
  },
  {
    question: "Who is responsible for determining IR35 status?",
    answer:
      "For public sector and medium or large private sector clients, the client is generally responsible for determining employment status for tax and providing a Status Determination Statement. For qualifying small private sector clients, responsibility normally remains with the contractor's intermediary.",
  },
  {
    question: "Does IR35 apply to all limited company contractors?",
    answer:
      "No. IR35 does not automatically apply to every limited company contractor. It depends on the nature of each engagement and whether the individual would be considered an employee for tax purposes if they provided the services directly to the client.",
  },
];

const IR35AccountingServices: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <Layout>
      <Helmet>
        <title>IR35 Accounting Services | Contractor Tax Advice Bristol</title>
        <meta
          name="description"
          content="Need IR35 accounting services? Get practical IR35 advice, contract reviews and contractor tax support from a Bristol-based accountant serving the UK."
        />
        <meta
          name="keywords"
          content="IR35 Accounting Services, IR35 accountant, IR35 contract review, inside or outside IR35, contractor tax advice Bristol"
        />
      </Helmet>

      {/* ═══════════════════════ HERO SECTION ═══════════════════════ */}
      <section className="relative pt-32 pb-24 lg:pt-36 lg:pb-32 overflow-hidden bg-navy text-white">
        {/* Layered background glows & subtle grid */}
        <div className="absolute inset-0 z-0 pointer-events-none">
          <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-blue-600/20 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-gold/15 rounded-full blur-3xl" />
          <div
            className="absolute inset-0 opacity-[0.04]"
            style={{
              backgroundImage:
                "linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)",
              backgroundSize: "48px 48px",
            }}
          />
        </div>

        <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Column: Copy & CTAs */}
            <div className="lg:col-span-7 text-left">
              <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-gold text-xs sm:text-sm font-semibold mb-6 shadow-md">
                <ShieldCheck className="h-4 w-4 text-gold" />
                <span>Contractor Tax &amp; Compliance Specialists</span>
              </div>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white mb-4 leading-tight">
                IR35 Accounting{" "}
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-gold via-amber-200 to-white">
                  Services
                </span>
              </h1>
              <p className="font-display text-xl sm:text-2xl font-bold text-amber-200/90 mb-6">
                Professional IR35 Accounting, Compliance and Tax Advice for Contractors
              </p>

              <div className="space-y-4 text-base sm:text-lg text-slate-300 leading-relaxed font-normal mb-8">
                <p>
                  Understanding IR35 can be challenging for contractors working through limited companies, particularly when contract terms and working arrangements affect how their income is taxed. Getting your employment status wrong can lead to unexpected tax liabilities, deductions and potential HMRC enquiries. Professional guidance can help you understand your responsibilities and make informed decisions about your contracts.
                </p>
                <p>
                  At Henleaze Tax Consultancy, we provide IR35 accounting services to contractors, freelancers and limited company directors who need support with IR35 compliance and contractor taxation. Whether you are starting a new contract, reviewing an existing arrangement or unsure whether you fall inside or outside IR35, we can help you understand the relevant tax implications and accounting requirements.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-4">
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
                  className="border-white/25 text-black hover:text-white hover:bg-white/10 rounded-xl transition-all duration-300"
                >
                  <Link to="/services/contractor-accountants">Contractor Accounting</Link>
                </Button>
              </div>
            </div>

            {/* Right Column: Glassmorphic Highlights Card */}
            <div className="lg:col-span-5">
              <div className="relative rounded-3xl bg-white/10 backdrop-blur-xl border border-white/20 p-7 sm:p-8 shadow-2xl">
                <div className="absolute -top-3 -right-3 px-3.5 py-1 rounded-full bg-gold text-navy text-xs font-extrabold uppercase tracking-wider shadow-lg">
                  UK-Wide Service
                </div>
                <h2 className="font-display text-xl font-bold text-white mb-6">
                  What Our IR35 Support Covers
                </h2>
                <div className="space-y-4">
                  {[
                    {
                      icon: FileSearch,
                      title: "IR35 Contract Reviews",
                      desc: "Detailed review of written terms and working practices.",
                    },
                    {
                      icon: ShieldCheck,
                      title: "Status & SDS Guidance",
                      desc: "Clear advice on Status Determination Statements and compliance.",
                    },
                    {
                      icon: Scale,
                      title: "Inside vs Outside IR35",
                      desc: "Practical tax and take-home pay clarity for every engagement.",
                    },
                    {
                      icon: Briefcase,
                      title: "Limited Company Tax",
                      desc: "Bookkeeping, Corporation Tax, VAT, payroll and Self Assessment.",
                    },
                  ].map((item) => {
                    const Icon = item.icon;
                    return (
                      <div
                        key={item.title}
                        className="flex items-start gap-4 p-3.5 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-gold/40 transition-all duration-300"
                      >
                        <div className="h-10 w-10 rounded-xl bg-gold/20 text-gold flex items-center justify-center shrink-0">
                          <Icon className="h-5 w-5" />
                        </div>
                        <div>
                          <h3 className="font-display font-bold text-white text-sm sm:text-base">
                            {item.title}
                          </h3>
                          <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                            {item.desc}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <TrustBar />

      {/* ═══════════════════════ PROFESSIONAL IR35 ACCOUNTING ═══════════════════════ */}
      <section className="py-20 bg-slate-50 border-t border-slate-200/80">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-5xl mx-auto">
            <div className="text-center max-w-3xl mx-auto mb-12">
              <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold text-navy">
                Professional IR35 Accounting and Advice for Contractors
              </h2>
              <div className="w-20 h-1 bg-gold mx-auto mt-4 rounded-full" />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-7 bg-white rounded-3xl p-8 sm:p-10 shadow-xl border border-slate-200/80 space-y-5 text-slate-700 text-base sm:text-lg leading-relaxed">
                <p>
                  <Link to="/what-is-ir35-uk" className="text-navy font-bold underline decoration-gold decoration-2 underline-offset-4 hover:text-gold transition-colors">
                    IR35
                  </Link>
                  , also known as the off-payroll working rules, determines whether someone providing services through an intermediary, usually their own limited company, should be treated as employed for tax purposes. If the rules apply, Income Tax and National Insurance may need to be deducted from payments for the relevant engagement.
                </p>
                <p>
                  For contractors, understanding these rules is important before accepting a new assignment or agreeing to changes in an existing contract. Your IR35 position can affect how payments are processed, how much income you receive and the tax responsibilities of the parties involved.
                </p>
                <p>
                  Our IR35 accountant support is designed to help you understand the rules, review relevant contractual arrangements and manage the accounting implications. We take the time to understand your circumstances rather than relying on general assumptions about your profession or business structure.
                </p>
              </div>

              <div className="lg:col-span-5 bg-navy text-white rounded-3xl p-8 shadow-xl border border-navy-light">
                <h3 className="font-display text-xl font-bold text-gold mb-5">
                  We can assist with:
                </h3>
                <ul className="space-y-3.5">
                  {assistPoints.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-slate-200 text-sm sm:text-base leading-relaxed">
                      <CheckCircle2 className="h-5 w-5 text-gold shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════ HOW OUR IR35 SERVICES HELP ═══════════════════════ */}
      <section className="py-24 bg-white relative overflow-hidden">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-amber-700 bg-amber-50 border border-amber-200 rounded-full px-3.5 py-1 mb-4">
              Core Services
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-navy mb-4">
              How Our IR35 Accounting Services Can Help
            </h2>
            <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
              IR35 requirements can affect different contractors in different ways. The appropriate support depends on your client, contractual arrangements, working practices and the structure through which you provide your services. We offer practical support across several areas to help contractors understand their position and maintain appropriate accounting records.
            </p>
            <div className="w-20 h-1 bg-gold mx-auto mt-6 rounded-full" />
          </div>

          <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Card 1: Contract Reviews */}
            <div className="relative bg-gradient-to-br from-navy via-navy to-slate-900 text-white rounded-3xl p-8 sm:p-10 shadow-xl border border-white/10 hover:border-gold/60 hover:-translate-y-1.5 hover:shadow-2xl transition-all duration-300 group overflow-hidden">
              <div className="absolute top-6 right-8 font-display text-5xl font-extrabold text-white/5 group-hover:text-gold/15 transition-colors">
                01
              </div>
              <div className="h-13 w-13 rounded-2xl bg-gold/15 border border-gold/30 flex items-center justify-center text-gold mb-6 group-hover:bg-gold group-hover:text-navy transition-colors duration-300 p-3 w-fit">
                <FileSearch className="h-6 w-6" />
              </div>
              <h3 className="font-display text-xl sm:text-2xl font-bold mb-4 group-hover:text-gold transition-colors">
                IR35 Contract Reviews
              </h3>
              <div className="space-y-4 text-slate-300 text-sm sm:text-base leading-relaxed">
                <p>
                  Your contract is an important part of assessing your employment status for tax purposes. However, the written agreement alone does not determine whether an engagement falls{" "}
                  <Link to="/inside-vs-outside-ir35" className="text-gold font-semibold hover:underline">
                    inside or outside IR35
                  </Link>
                  . The actual working arrangements must also be considered.
                </p>
                <p>
                  We can help review relevant contract terms and identify provisions that may require closer attention. This includes examining substitution arrangements, control over the work, responsibilities, payment arrangements and the nature of the services being provided.
                </p>
                <p>
                  A contract review can help you identify potential IR35 concerns before starting an assignment or renewing an existing agreement. Where necessary, we can explain which areas may need further clarification with your client or agency.
                </p>
              </div>
            </div>

            {/* Card 2: Status and Compliance Advice */}
            <div className="relative bg-white rounded-3xl p-8 sm:p-10 shadow-xl border border-slate-200/80 border-t-4 border-t-gold hover:border-gold/60 hover:-translate-y-1.5 hover:shadow-2xl transition-all duration-300 group overflow-hidden">
              <div className="absolute top-6 right-8 font-display text-5xl font-extrabold text-slate-100 group-hover:text-amber-100 transition-colors">
                02
              </div>
              <div className="rounded-2xl bg-amber-50 border border-amber-200/80 flex items-center justify-center text-amber-600 mb-6 group-hover:bg-gold group-hover:text-navy transition-colors duration-300 p-3 w-fit">
                <ShieldCheck className="h-6 w-6" />
              </div>
              <h3 className="font-display text-xl sm:text-2xl font-bold text-navy mb-4 group-hover:text-amber-700 transition-colors">
                IR35 Status and Compliance Advice
              </h3>
              <div className="space-y-4 text-slate-600 text-sm sm:text-base leading-relaxed">
                <p>
                  Understanding who is responsible for determining your IR35 status is an important part of compliance. Under the off-payroll working rules, the responsibility generally sits with the public sector client or a medium or large private sector client. For qualifying small private sector clients, the worker's intermediary is normally responsible for determining employment status.
                </p>
                <p>
                  We help contractors understand how these responsibilities apply to their circumstances and what information may be relevant when considering an employment status decision.
                </p>
                <p>
                  Our IR35 compliance advice can also help you understand Status Determination Statements (SDS), the reasons behind a client's decision and the steps available if you disagree with a determination.
                </p>
              </div>
            </div>

            {/* Card 3: Inside and Outside IR35 Guidance */}
            <div className="relative bg-white rounded-3xl p-8 sm:p-10 shadow-xl border border-slate-200/80 border-t-4 border-t-navy hover:border-gold/60 hover:-translate-y-1.5 hover:shadow-2xl transition-all duration-300 group overflow-hidden">
              <div className="absolute top-6 right-8 font-display text-5xl font-extrabold text-slate-100 group-hover:text-amber-100 transition-colors">
                03
              </div>
              <div className="rounded-2xl bg-blue-50 border border-blue-200/80 flex items-center justify-center text-blue-600 mb-6 group-hover:bg-navy group-hover:text-gold transition-colors duration-300 p-3 w-fit">
                <Scale className="h-6 w-6" />
              </div>
              <h3 className="font-display text-xl sm:text-2xl font-bold text-navy mb-4 group-hover:text-amber-700 transition-colors">
                Inside and Outside IR35 Guidance
              </h3>
              <div className="space-y-4 text-slate-600 text-sm sm:text-base leading-relaxed">
                <p>
                  Whether an engagement falls inside or outside IR35 can make a significant difference to your tax position.
                </p>
                <p>
                  If an engagement falls inside IR35, it is treated as employment for tax purposes. The party responsible for operating the rules will generally deduct Income Tax and employee National Insurance from the relevant payment, with employer National Insurance obligations also applying to the deemed employer.
                </p>
                <p>
                  If an engagement falls outside IR35, the off-payroll working rules do not apply to that engagement. Your limited company will generally continue to manage its own tax obligations in the usual way.
                </p>
                <p>
                  We explain the practical differences between the two outcomes, helping you understand how each may affect your income, company accounts and tax planning.
                </p>
              </div>
            </div>

            {/* Card 4: Limited Company and Contractor Tax Support */}
            <div className="relative bg-gradient-to-br from-navy via-navy to-slate-900 text-white rounded-3xl p-8 sm:p-10 shadow-xl border border-white/10 hover:border-gold/60 hover:-translate-y-1.5 hover:shadow-2xl transition-all duration-300 group overflow-hidden">
              <div className="absolute top-6 right-8 font-display text-5xl font-extrabold text-white/5 group-hover:text-gold/15 transition-colors">
                04
              </div>
              <div className="rounded-2xl bg-gold/15 border border-gold/30 flex items-center justify-center text-gold mb-6 group-hover:bg-gold group-hover:text-navy transition-colors duration-300 p-3 w-fit">
                <Briefcase className="h-6 w-6" />
              </div>
              <h3 className="font-display text-xl sm:text-2xl font-bold mb-4 group-hover:text-gold transition-colors">
                Limited Company and Contractor Tax Support
              </h3>
              <div className="space-y-4 text-slate-300 text-sm sm:text-base leading-relaxed">
                <p>
                  IR35 is only one part of managing a contractor business. If you operate through a personal service company, you also need to consider bookkeeping, Corporation Tax, director remuneration and other company obligations. Our wider contractor accounting support can help you manage these responsibilities alongside your IR35 requirements.
                </p>
                <ul className="space-y-2 text-slate-200">
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="h-4 w-4 text-gold shrink-0 mt-1" />
                    <span>Limited company bookkeeping and financial records.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="h-4 w-4 text-gold shrink-0 mt-1" />
                    <span>Corporation Tax calculations and company tax returns.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="h-4 w-4 text-gold shrink-0 mt-1" />
                    <span>Director salary and dividend planning.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="h-4 w-4 text-gold shrink-0 mt-1" />
                    <span>Payroll administration and PAYE responsibilities.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="h-4 w-4 text-gold shrink-0 mt-1" />
                    <Link to="/services/vat-and-bookkeeping-accounting-services" className="text-gold hover:underline">
                      VAT registration and returns where applicable.
                    </Link>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="h-4 w-4 text-gold shrink-0 mt-1" />
                    <Link to="/services/personal-tax-and-self-assessment-service" className="text-gold hover:underline">
                      Personal Tax and Self Assessment support.
                    </Link>
                  </li>
                </ul>
                <p>
                  By considering your wider financial position, we can help ensure that your contractor accounting arrangements remain organised and that relevant tax obligations are not overlooked.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════ UNDERSTANDING THE IR35 RULES ═══════════════════════ */}
      <section className="py-24 bg-slate-50 border-t border-slate-200/80">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <div className="text-center max-w-3xl mx-auto mb-14">
              <span className="inline-block text-xs font-bold uppercase tracking-widest text-navy bg-blue-50 border border-blue-200 rounded-full px-3.5 py-1 mb-4">
                Key Status Factors
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-navy mb-4">
                Understanding the IR35 Rules for Contractors
              </h2>
              <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
                IR35 was introduced to address situations where individuals provide services through their own limited companies but would otherwise be considered employees if they worked directly for the client. The rules focus on the relationship between the contractor and the end client. This means that having a limited company, issuing invoices or describing yourself as self-employed does not automatically place an engagement outside IR35.
              </p>
              <div className="w-20 h-1 bg-gold mx-auto mt-6 rounded-full" />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-6 mb-10">
              {ir35Factors.map((factor, idx) => {
                const Icon = factor.icon;
                return (
                  <div
                    key={factor.title}
                    className={`bg-white rounded-2xl p-6 shadow-md border border-slate-200/80 border-l-4 border-l-gold hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group ${idx < 3 ? "lg:col-span-2" : "lg:col-span-3"
                      }`}
                  >
                    <div className="flex items-center justify-between mb-4">
                      <div className="h-11 w-11 rounded-xl bg-amber-50 flex items-center justify-center text-amber-600 group-hover:bg-gold group-hover:text-navy transition-colors duration-300">
                        <Icon className="h-5 w-5" />
                      </div>
                      <span className="text-xs font-bold text-slate-400">0{idx + 1}</span>
                    </div>
                    <h3 className="font-display text-lg font-bold text-navy mb-2">
                      {factor.title}
                    </h3>
                    <p className="text-slate-600 text-sm leading-relaxed">
                      {factor.description}
                    </p>
                  </div>
                );
              })}
            </div>

            <div className="bg-gradient-to-r from-navy to-slate-900 text-white rounded-3xl p-8 shadow-xl flex flex-col md:flex-row items-start md:items-center gap-6">
              <div className="h-12 w-12 rounded-2xl bg-gold/20 text-gold flex items-center justify-center shrink-0">
                <Scale className="h-6 w-6" />
              </div>
              <div className="space-y-2 leading-relaxed">
                <p className="font-bold text-gold text-base sm:text-lg">
                  These factors must be considered together. No single provision or working arrangement automatically determines the outcome.
                </p>
                <p className="text-slate-300 text-sm sm:text-base">
                  HMRC's Check Employment Status for Tax (CEST) tool can help assess employment status using the information supplied. However, the answers must accurately reflect the contractual terms and actual working arrangements.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════ WHO NEEDS IR35 SUPPORT ═══════════════════════ */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <div className="text-center max-w-3xl mx-auto mb-14">
              <span className="inline-block text-xs font-bold uppercase tracking-widest text-amber-700 bg-amber-50 border border-amber-200 rounded-full px-3.5 py-1 mb-4">
                Who We Support
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-navy mb-4">
                Who Needs IR35 Accounting Support?
              </h2>
              <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
                IR35 accounting support can be valuable for individuals and businesses that provide professional services through an intermediary, particularly a personal service company. We can help a range of contractors and freelancers understand their tax responsibilities, including:
              </p>
              <div className="w-20 h-1 bg-gold mx-auto mt-6 rounded-full" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
              {contractorTypes.map((type) => {
                const Icon = type.icon;
                return (
                  <div
                    key={type.title}
                    className="bg-slate-50/80 rounded-2xl p-7 border border-slate-200/80 hover:bg-white hover:shadow-2xl hover:border-gold/60 hover:-translate-y-1 transition-all duration-300 group"
                  >
                    <div className="h-12 w-12 rounded-2xl bg-navy text-gold flex items-center justify-center mb-5 group-hover:bg-gold group-hover:text-navy transition-colors duration-300 shadow-sm">
                      <Icon className="h-6 w-6" />
                    </div>
                    <h3 className="font-display text-lg font-bold text-navy mb-2 group-hover:text-amber-700 transition-colors">
                      {type.title}
                    </h3>
                    <p className="text-slate-600 text-sm leading-relaxed">
                      {type.description}
                    </p>
                  </div>
                );
              })}
            </div>

            <div className="bg-amber-50 border border-amber-200/90 rounded-3xl p-7 sm:p-8 shadow-sm space-y-2 leading-relaxed">
              <p className="text-navy font-bold text-base sm:text-lg">
                IR35 applies on an engagement-by-engagement basis. This means that one contract may fall inside the rules while another falls outside them, depending on the relevant terms and working arrangements.
              </p>
              <p className="text-slate-700 text-sm sm:text-base">
                If you work with multiple clients or regularly take on new assignments, reviewing your arrangements can help you understand whether changes to your contracts or working practices affect your tax position.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════ WHY CHOOSE HENLEAZE ═══════════════════════ */}
      <section className="py-24 bg-slate-50 border-t border-slate-200/80">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <div className="text-center max-w-3xl mx-auto mb-14">
              <span className="inline-block text-xs font-bold uppercase tracking-widest text-navy bg-blue-50 border border-blue-200 rounded-full px-3.5 py-1 mb-4">
                Why Henleaze
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-navy mb-4">
                Why Choose Henleaze Tax Consultancy for IR35 Support?
              </h2>
              <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
                Managing IR35 requirements is easier with an accountant who understands contractor taxation. At Henleaze Tax Consultancy, we provide practical advice and accounting support tailored to contractors and limited company directors.
              </p>
              <div className="w-20 h-1 bg-gold mx-auto mt-6 rounded-full" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6 mb-14">
              {whyChooseItems.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className={`bg-white rounded-2xl p-7 shadow-md border border-slate-200/80 hover:border-gold/60 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group ${idx < 3 ? "lg:col-span-2" : "lg:col-span-3"
                      }`}
                  >
                    <div className="h-12 w-12 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center mb-5 group-hover:bg-gold group-hover:text-navy transition-colors duration-300">
                      <Icon className="h-6 w-6" />
                    </div>
                    <h3 className="font-display text-lg font-bold text-navy mb-2">
                      {item.title}
                    </h3>
                    <p className="text-slate-600 text-sm leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* Bristol & UK-Wide Banner */}
            <div className="relative bg-gradient-to-br from-navy via-navy to-slate-900 text-white rounded-3xl p-8 sm:p-12 shadow-2xl border border-white/10 overflow-hidden">
              <div className="relative z-10 max-w-4xl">
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-white mb-4">
                  IR35 Accounting Services in Bristol and Across the UK
                </h3>
                <div className="space-y-4 text-slate-300 leading-relaxed mb-8">
                  <p>
                    If you are searching for an IR35 accountant in Bristol, Henleaze Tax Consultancy can provide contractor-focused accounting and tax support. We work with local professionals as well as contractors based in other parts of the UK who prefer flexible remote accountancy services.
                  </p>
                  <p>
                    Whether you need guidance before accepting a new assignment, want to understand an existing status determination or require ongoing limited company accounting, we can discuss your requirements and explain how we may be able to help.
                  </p>
                  <p>
                    You do not need to wait until an HMRC enquiry or tax issue arises before reviewing your arrangements. Getting appropriate advice early can help you identify potential concerns and understand the tax implications of your working arrangements.
                  </p>
                </div>
                <Button
                  asChild
                  size="lg"
                  className="bg-gold hover:bg-amber-400 text-navy font-bold rounded-xl shadow-lg hover:scale-105 transition-all duration-300"
                >
                  <Link to="/contact">
                    Contact Henleaze Tax Consultancy to discuss your IR35 accounting requirements and arrange an initial consultation.
                    <ArrowRight className="ml-2 h-4 w-4 shrink-0" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════ FAQS ═══════════════════════ */}
      <section className="py-20 bg-navy text-white relative overflow-hidden">
        <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-white">
                Frequently Asked Questions About IR35 Accounting Services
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
                        className={`h-5 w-5 text-gold shrink-0 transition-transform duration-300 ${isOpen ? "rotate-180" : ""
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

      <LatestBlogsSection />

      {/* ═══════════════════════ FINAL CTA ═══════════════════════ */}
      <section className="py-20 bg-navy text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="font-display text-3xl sm:text-4xl font-bold mb-6">
              Need help understanding your IR35 position?
            </h2>
            <Button
              asChild
              size="lg"
              className="bg-gold hover:bg-amber-400 text-navy font-bold rounded-xl shadow-lg hover:scale-105 transition-all duration-300"
            >
              <Link to="/contact">
                Contact Henleaze Tax Consultancy to discuss your circumstances and contractor accounting requirements.
                <ArrowRight className="ml-2 h-4 w-4 shrink-0" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default IR35AccountingServices;
