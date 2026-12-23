import { useEffect, useState } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { ArrowLeft, Calendar, Clock, User } from "lucide-react";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { NearbyLocationsSection } from "@/components/common/NearbyLocationsSection";

const sections = [
  { id: "when-to-switch", title: "When to Switch to a Limited Company" },
  { id: "step-by-step", title: "How to Change from Sole Trader to Limited Company Step by Step" },
  { id: "register-companies-house", title: "Register With Companies House" },
  { id: "banking-and-payroll", title: "Set Up Banking and Payroll" },
  { id: "vat-registration", title: "Sort Out VAT Registration" },
  { id: "transfer-assets", title: "Transfer Assets to Your Company" },
  { id: "close-sole-trade", title: "Close Your Sole Trade With HMRC" },
  { id: "checklist", title: "Sole Trader to Limited Company Checklist" },
  { id: "ongoing-costs", title: "Ongoing Costs and Duties" },
  { id: "faqs", title: "Frequently Asked Questions" },
  { id: "next-steps", title: "Next Steps" },
];

const faqsData = [
  {
    question: "Can I keep my VAT number when I incorporate?",
    answer:
      "Yes, you can apply to transfer it to the company using form VAT68 alongside the company's VAT registration.",
  },
  {
    question: "Do I need to tell HMRC I am no longer a sole trader?",
    answer:
      "Yes, if your self-employment has ended you must tell HMRC and send a final tax return.",
  },
  {
    question: "Can I be a sole trader and a company director at the same time?",
    answer:
      "Yes, provided the two activities are genuine and you keep separate records and report each correctly.",
  },
  {
    question: "Can my company use my old trading name?",
    answer:
      "It can if the name meets Companies House rules and does not infringe another business's rights.",
  },
];

const ChangingFromSoleTraderToLimitedCompany = () => {
  const [activeSection, setActiveSection] = useState("when-to-switch");
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 120;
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

  return (
    <>
      <Helmet>
        <title>Changing from Sole Trader to Limited Company: Guide</title>
        <meta
          name="description"
          content="Changing from sole trader to limited company: the steps, costs, VAT registration, asset transfers, tax rules & a checklist for UK business owners in 2026."
        />
        <meta
          name="keywords"
          content="changing from sole trader to limited company, incorporate sole trader UK, VAT68 transfer, incorporation relief 2026, Companies House registration"
        />
      </Helmet>

      <Layout>
        {/* ── ARTICLE WRAPPER ────────────────────────────────────────── */}
        <div className="bg-white pt-24">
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
                Business Structure Guide
              </span>
            </div>

            {/* Title */}
            <h1
              className="text-4xl sm:text-5xl font-bold text-gray-900 leading-tight mb-4"
              style={{ fontFamily: "'Georgia', serif" }}
            >
              How to Change from a Sole Trader to a Limited Company: A Step-by-Step Guide
            </h1>

            {/* Meta row */}
            <div className="flex flex-wrap items-center gap-5 text-sm text-gray-500 border-b border-gray-200 pb-6 mb-8">
              <span className="flex items-center gap-1.5">
                <User className="h-4 w-4" />
                Henleaze Team
              </span>
              <span className="flex items-center gap-1.5">
                <Calendar className="h-4 w-4" />
                December 2026
              </span>
              <span className="flex items-center gap-1.5">
                <Clock className="h-4 w-4" />
                9 min read
              </span>
            </div>

            {/* ── FEATURED IMAGE ─────────────────────────────────────────── */}
            <div className="my-8 rounded-2xl overflow-hidden border border-gray-200 shadow-md bg-gray-50 p-2 sm:p-3">
              <img
                src="/From%20Sole%20Trader%20to%20Limited%20Company.webp"
                alt="How to Change from a Sole Trader to a Limited Company: A Step-by-Step Guide"
                className="w-full h-auto object-contain rounded-xl"
              />
            </div>

            {/* Opening paragraphs */}
            <p className="text-lg text-gray-700 leading-relaxed mb-4">
              Changing from sole trader to limited company means setting up a new legal entity and moving your business into it. Your existing business does not simply convert. This guide explains the order of the work, what it costs and the tax points that are easy to miss in 2026.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed mb-10">
              In short, you register a company, move the business across and then close your sole trade with HMRC. Follow the step by step instructions to do each job in order.
            </p>

            {/* ── TABLE OF CONTENTS ─────────────────────────────────── */}
            <div className="bg-gray-50 border border-gray-200 rounded-xl p-6 mb-12">
              <h2 className="text-sm font-bold uppercase tracking-widest text-gray-500 mb-4">
                In This Article
              </h2>
              <nav>
                <ol className="space-y-2">
                  {sections.map((section, idx) => (
                    <li key={section.id}>
                      <button
                        onClick={() => scrollToSection(section.id)}
                        className={`text-left text-sm transition-colors flex items-center gap-2 ${
                          activeSection === section.id
                            ? "text-amber-700 font-semibold"
                            : "text-gray-700 hover:text-amber-700"
                        }`}
                      >
                        <span className="text-xs text-gray-400 w-5">{idx + 1}.</span>
                        {section.title}
                      </button>
                    </li>
                  ))}
                </ol>
              </nav>
            </div>

            {/* ── SECTION 1 ──────────────────────────────────────────── */}
            <section id="when-to-switch" className="mb-12">
              <h2
                className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4"
                style={{ fontFamily: "'Georgia', serif" }}
              >
                When to Switch to a Limited Company
              </h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                The right time for switching is when limited liability, client demands or real tax savings outweigh the extra cost and paperwork. There is no single profit figure at which changing from sole trader to limited company suits everyone.
              </p>
              <p className="text-gray-700 leading-relaxed mb-4">
                A limited company is legally separate from you, so your personal risk is usually limited to what you invest. Personal guarantees on loans or leases can still leave you liable. Some agencies and larger clients will only contract with companies.
              </p>
              <p className="text-gray-700 leading-relaxed mb-6">
                Tax needs more care than it once did. Dividend rates rose in April 2026, so taking every pound out of a company can cost more than staying self-employed. The table shows what is left from an extra £100 of profit.
              </p>

              <div className="overflow-x-auto mb-6">
                <table className="w-full border-collapse border border-gray-200 text-sm">
                  <thead>
                    <tr className="bg-gray-50">
                      <th className="border border-gray-200 px-4 py-3 text-left font-bold text-gray-900">
                        Your tax band
                      </th>
                      <th className="border border-gray-200 px-4 py-3 text-left font-bold text-gray-900">
                        Sole trader keeps
                      </th>
                      <th className="border border-gray-200 px-4 py-3 text-left font-bold text-gray-900">
                        Company owner keeps, as dividend
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="border border-gray-200 px-4 py-3 font-medium text-gray-900">
                        Basic rate
                      </td>
                      <td className="border border-gray-200 px-4 py-3 text-gray-700">£74.00</td>
                      <td className="border border-gray-200 px-4 py-3 text-gray-700">£72.29</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="border border-gray-200 px-4 py-3 font-medium text-gray-900">
                        Higher rate, company pays 19%
                      </td>
                      <td className="border border-gray-200 px-4 py-3 text-gray-700">£58.00</td>
                      <td className="border border-gray-200 px-4 py-3 text-gray-700">£52.04</td>
                    </tr>
                    <tr>
                      <td className="border border-gray-200 px-4 py-3 font-medium text-gray-900">
                        Higher rate, company pays 25%
                      </td>
                      <td className="border border-gray-200 px-4 py-3 text-gray-700">£58.00</td>
                      <td className="border border-gray-200 px-4 py-3 text-gray-700">£48.19</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <p className="text-gray-700 leading-relaxed mb-4">
                These figures use 2026 to 2027 rates for England. Sole traders pay Income Tax and 6% or 2% National Insurance. Company figures assume Corporation Tax first, then{" "}
                <Link
                  to="/dividend-tax-rates-2026-27"
                  className="text-amber-700 hover:underline font-medium"
                >
                  dividend tax rates
                </Link>{" "}
                of 10.75% or 35.75% above the £500 allowance. Between £50,000 and £250,000 of company profit, the effective rate on extra profit is higher, so the owner keeps even less.
              </p>
              <p className="text-gray-700 leading-relaxed">
                This is a simple view of one slice of profit. A company can still work better if you leave money in the business, pay pension contributions or plan salary carefully. Ask for figures based on your own income before you decide.
              </p>
            </section>

            {/* ── SECTION 2 ──────────────────────────────────────────── */}
            <section id="step-by-step" className="mb-12">
              <h2
                className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4"
                style={{ fontFamily: "'Georgia', serif" }}
              >
                How to Change from Sole Trader to Limited Company Step by Step
              </h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                To make the change, verify your identity, register the company, set up its tax and banking, transfer the business and then tell HMRC. Do not invoice through the company until it exists.
              </p>
              <ol className="list-decimal pl-6 space-y-2 text-gray-700 mb-6">
                <li>Choose a company name, registered office address, directors, shareholders and shares.</li>
                <li>Verify the identity of each director through GOV.UK One Login and keep the personal code.</li>
                <li>Register with Companies House and receive your certificate of incorporation.</li>
                <li>Set up Corporation Tax, a business bank account and, if needed, payroll.</li>
                <li>Deal with VAT before the date the company takes over.</li>
                <li>Transfer assets, contracts and insurance into the company name.</li>
                <li>Tell HMRC you have stopped self-employment and file your final sole trader figures.</li>
              </ol>

              <div className="my-8 rounded-2xl overflow-hidden border border-gray-200 shadow-md bg-gray-50 p-2 sm:p-3">
                <img
                  src="/Sole%20Trader%20to%20Limited%20Company%20Guide.webp"
                  alt="How to Change from Sole Trader to Limited Company Step by Step"
                  className="w-full h-auto object-contain rounded-xl"
                />
              </div>

              <p className="text-gray-700 leading-relaxed">
                Changing from sole trader to limited company works best with a clear changeover date. Sales and costs up to that date belong to you, while those after it belong to the company. Telling clients early helps stop payments landing in the wrong account.
              </p>
            </section>

            {/* ── SECTION 3 ──────────────────────────────────────────── */}
            <section id="register-companies-house" className="mb-12">
              <h2
                className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4"
                style={{ fontFamily: "'Georgia', serif" }}
              >
                Register With Companies House
              </h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                You can register with Companies House online for £100, and applications are usually processed within 24 hours. A postal application costs £124.
              </p>
              <p className="text-gray-700 leading-relaxed mb-4">
                Before you apply, have these details ready:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-4">
                <li>A company name ending in Limited or Ltd that is not already taken</li>
                <li>A registered office address and a registered email address</li>
                <li>At least one director, plus details of anyone with significant control</li>
                <li>The share structure, including who owns each share</li>
                <li>A SIC code describing what the business does</li>
              </ul>
              <p className="text-gray-700 leading-relaxed mb-4">
                Identity checks have been required for new directors since November 2025. Use the official service to{" "}
                <a
                  href="https://www.gov.uk/limited-company-formation/register-your-company"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-amber-700 hover:underline font-medium"
                >
                  register your company
                </a>
                , where you will usually be set up for Corporation Tax at the same time. If you register another way, do this within three months of starting business.
              </p>
              <p className="text-gray-700 leading-relaxed">
                Your sole trader name does not automatically become your company name. Check that it is available, and remember that registering a company name is not the same as owning a trade mark.
              </p>
            </section>

            {/* ── SECTION 4 ──────────────────────────────────────────── */}
            <section id="banking-and-payroll" className="mb-12">
              <h2
                className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4"
                style={{ fontFamily: "'Georgia', serif" }}
              >
                Set Up Banking and Payroll
              </h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                Your company needs its own bank account because its money does not belong to you personally. Open it early, as bank checks can take some time.
              </p>
              <p className="text-gray-700 leading-relaxed mb-4">
                Money leaves the company in set ways: salary, dividends, repayment of money you lent it, or a director's loan. Dividends can only be paid from available profit after tax. Taking cash without recording it can create an unexpected tax bill.
              </p>
              <p className="text-gray-700 leading-relaxed">
                If you plan to pay a salary that needs reporting, register the company as an employer before the first payday. A simple bookkeeping system from day one also makes your first year end far easier.
              </p>
            </section>

            {/* ── SECTION 5 ──────────────────────────────────────────── */}
            <section id="vat-registration" className="mb-12">
              <h2
                className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4"
                style={{ fontFamily: "'Georgia', serif" }}
              >
                Sort Out VAT Registration
              </h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                If you are VAT registered, you can either transfer your existing number to the company or cancel it and apply for a new one. Neither happens automatically.
              </p>
              <p className="text-gray-700 leading-relaxed mb-4">
                To keep the number, apply to register the company and submit form VAT68 for the transfer. Do not also send a separate form to cancel the old registration. The company takes on the VAT history attached to that number, including certain debts.
              </p>
              <p className="text-gray-700 leading-relaxed mb-4">
                Changing from sole trader to limited company also means your past sales can matter for VAT, even if you are not registered yet. When a business moves across as a going concern, its earlier taxable turnover can count towards the £90,000 threshold. Incorporating does not give you a fresh start on that test.
              </p>
              <p className="text-gray-700 leading-relaxed">
                Moving assets may fall outside VAT under the transfer of a going concern rules. The conditions must be met, so check them before you raise any invoice.
              </p>
            </section>

            {/* ── SECTION 6 ──────────────────────────────────────────── */}
            <section id="transfer-assets" className="mb-12">
              <h2
                className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4"
                style={{ fontFamily: "'Georgia', serif" }}
              >
                Transfer Assets to Your Company
              </h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                You must formally transfer assets such as equipment, vehicles, stock and goodwill, and each can create a tax charge. Because you and your company are connected, market value usually applies for Capital Gains Tax.
              </p>
              <p className="text-gray-700 leading-relaxed mb-4">
                Since 6 April 2026, Incorporation Relief is no longer automatic. It can postpone a gain when you transfer the whole business as a going concern in exchange for shares, but you now have to claim it. Cash can stay outside the transfer.
              </p>
              <p className="text-gray-700 leading-relaxed mb-4">
                The claim is normally made with your tax return and needs company details, share details and calculations. For a transfer in the 2026 to 2027 tax year, the deadline is 31 January 2029.
              </p>
              <p className="text-gray-700 leading-relaxed mb-4">
                Equipment needs a separate check. You and the company can usually make a joint election to pass it over at its tax written down value, which can avoid a balancing charge. The usual time limit is two years.
              </p>
              <p className="text-gray-700 leading-relaxed">
                Be careful with goodwill. A company often cannot claim Corporation Tax relief on goodwill bought from its own founder, so a high valuation may bring a personal tax bill without much benefit.
              </p>
            </section>

            {/* ── SECTION 7 ──────────────────────────────────────────── */}
            <section id="close-sole-trade" className="mb-12">
              <h2
                className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4"
                style={{ fontFamily: "'Georgia', serif" }}
              >
                Close Your Sole Trade With HMRC
              </h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                Tell HMRC you have stopped self-employment, then send a Self Assessment return covering your final period of trading. Registering a company does not do this for you.
              </p>
              <p className="text-gray-700 leading-relaxed mb-4">
                Your final figures should include trading profit, any balancing charges and any capital gains. Check whether a loss in your final year could reduce the bill. Payments on account may also need reviewing.
              </p>
              <p className="text-gray-700 leading-relaxed mb-4">
                Keep your sole trade open if you will genuinely continue a separate line of self-employed work. In that case, keep its money and records apart from the company.
              </p>
              <p className="text-gray-700 leading-relaxed">
                Dividends and salary from your company may still need to go on a personal tax return. Set money aside, because your last sole trader bill can arrive while the company is building its own tax reserve.
              </p>
            </section>

            {/* ── SECTION 8 ──────────────────────────────────────────── */}
            <section id="checklist" className="mb-12">
              <h2
                className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4"
                style={{ fontFamily: "'Georgia', serif" }}
              >
                Sole Trader to Limited Company Checklist
              </h2>
              <p className="text-gray-700 leading-relaxed mb-6">
                Use this checklist to confirm that nothing is left in your personal name by mistake.
              </p>

              <div className="overflow-x-auto mb-6">
                <table className="w-full border-collapse border border-gray-200 text-sm">
                  <thead>
                    <tr className="bg-gray-50">
                      <th className="border border-gray-200 px-4 py-3 text-left font-bold text-gray-900">
                        Task
                      </th>
                      <th className="border border-gray-200 px-4 py-3 text-left font-bold text-gray-900">
                        When to do it
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="border border-gray-200 px-4 py-3 font-medium text-gray-900">
                        Agree the changeover date and compare tax figures
                      </td>
                      <td className="border border-gray-200 px-4 py-3 text-gray-700">
                        Before registering
                      </td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="border border-gray-200 px-4 py-3 font-medium text-gray-900">
                        Verify identity and register the company
                      </td>
                      <td className="border border-gray-200 px-4 py-3 text-gray-700">
                        Before trading through it
                      </td>
                    </tr>
                    <tr>
                      <td className="border border-gray-200 px-4 py-3 font-medium text-gray-900">
                        Open the company bank account
                      </td>
                      <td className="border border-gray-200 px-4 py-3 text-gray-700">
                        Before the first invoice
                      </td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="border border-gray-200 px-4 py-3 font-medium text-gray-900">
                        Arrange VAT and payroll
                      </td>
                      <td className="border border-gray-200 px-4 py-3 text-gray-700">
                        Before the changeover date
                      </td>
                    </tr>
                    <tr>
                      <td className="border border-gray-200 px-4 py-3 font-medium text-gray-900">
                        Move client contracts, suppliers and software
                      </td>
                      <td className="border border-gray-200 px-4 py-3 text-gray-700">
                        On or before the date
                      </td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="border border-gray-200 px-4 py-3 font-medium text-gray-900">
                        Put insurance, licences and leases in the company name
                      </td>
                      <td className="border border-gray-200 px-4 py-3 text-gray-700">
                        Before the company trades
                      </td>
                    </tr>
                    <tr>
                      <td className="border border-gray-200 px-4 py-3 font-medium text-gray-900">
                        Update invoices, website and email footer with company details
                      </td>
                      <td className="border border-gray-200 px-4 py-3 text-gray-700">
                        From the first day
                      </td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="border border-gray-200 px-4 py-3 font-medium text-gray-900">
                        Record the asset transfer and any elections
                      </td>
                      <td className="border border-gray-200 px-4 py-3 text-gray-700">
                        At transfer, within deadlines
                      </td>
                    </tr>
                    <tr>
                      <td className="border border-gray-200 px-4 py-3 font-medium text-gray-900">
                        Tell HMRC and file final sole trader figures
                      </td>
                      <td className="border border-gray-200 px-4 py-3 text-gray-700">
                        After you stop
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <p className="text-gray-700 leading-relaxed">
                Changing from sole trader to limited company often stalls on contracts. A client agreement in your name usually needs the client's consent before it can move to the company. Staff may also transfer with the business under employment protection rules, so take advice before the move.
              </p>
            </section>

            {/* ── SECTION 9 ──────────────────────────────────────────── */}
            <section id="ongoing-costs" className="mb-12">
              <h2
                className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4"
                style={{ fontFamily: "'Georgia', serif" }}
              >
                Ongoing Costs and Duties
              </h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                Changing from sole trader to limited company brings annual accounts, a Company Tax Return, a confirmation statement and director responsibilities. The online confirmation statement costs £50, and accountancy fees are extra.
              </p>
              <p className="text-gray-700 leading-relaxed mb-4">
                Your first accounts are usually due at Companies House 21 months after incorporation. Corporation Tax is normally payable nine months and one day after the accounting period ends. It starts at 19% on profits up to £50,000 and reaches 25% above £250,000, with marginal relief between them.
              </p>
              <p className="text-gray-700 leading-relaxed">
                Good{" "}
                <Link
                  to="/tax-planning-services-explained"
                  className="text-amber-700 hover:underline font-medium"
                >
                  tax planning services
                </Link>{" "}
                look at salary, dividends and pensions together, rather than one tax at a time. Review the mix each year, because rates and your own circumstances change.
              </p>
            </section>

            {/* ── SECTION 10: FAQS ───────────────────────────────────── */}
            <section id="faqs" className="mb-12">
              <h2
                className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6"
                style={{ fontFamily: "'Georgia', serif" }}
              >
                Frequently Asked Questions
              </h2>
              <div className="space-y-4">
                {faqsData.map((faq, idx) => (
                  <div
                    key={idx}
                    className="border border-gray-200 rounded-xl overflow-hidden bg-white shadow-sm"
                  >
                    <button
                      onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                      className="w-full text-left px-6 py-4 flex items-center justify-between font-semibold text-gray-900 hover:bg-gray-50 transition-colors"
                    >
                      <span>{faq.question}</span>
                      <span className="text-amber-600 text-xl ml-4">
                        {openFaq === idx ? "−" : "+"}
                      </span>
                    </button>
                    {openFaq === idx && (
                      <div className="px-6 pb-4 text-gray-700 leading-relaxed border-t border-gray-100 pt-3">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </section>

            {/* ── SECTION 11: NEXT STEPS ─────────────────────────────── */}
            <section id="next-steps" className="mb-12">
              <h2
                className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4"
                style={{ fontFamily: "'Georgia', serif" }}
              >
                Next Steps
              </h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                Before changing from sole trader to limited company, compare your tax position, choose a date and list what must move. Henleaze Tax Consultancy is based in Bristol and offers fixed fees and clear advice to sole traders and small companies. Our{" "}
                <Link
                  to="/what-is-tax-planning-uk-guide"
                  className="text-amber-700 hover:underline font-medium"
                >
                  tax planning guide
                </Link>{" "}
                is a useful place to start before you book a conversation.
              </p>
              <p className="text-sm text-gray-500 italic">
                This is general information, not financial, tax or legal advice; consult a qualified accountant or solicitor about your own circumstances.
              </p>
            </section>

            {/* ── CTA BOX ────────────────────────────────────────────── */}
            <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl p-8 text-center text-white mb-12">
              <h3
                className="text-2xl font-bold mb-3"
                style={{ fontFamily: "'Georgia', serif" }}
              >
                Thinking About Incorporating Your Business?
              </h3>
              <p className="text-gray-300 mb-6 max-w-xl mx-auto">
                Speak to our Bristol-based accountants for a clear tax comparison, fixed-fee company formation, and a smooth handover.
              </p>
              <Button
                asChild
                size="lg"
                className="bg-amber-500 hover:bg-amber-600 text-white font-semibold"
              >
                <Link to="/contact">Book a Free Consultation</Link>
              </Button>
            </div>
          </div>
        </div>

        <NearbyLocationsSection />
      </Layout>
    </>
  );
};

export default ChangingFromSoleTraderToLimitedCompany;
