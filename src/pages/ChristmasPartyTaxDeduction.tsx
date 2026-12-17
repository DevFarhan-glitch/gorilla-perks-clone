import { useEffect, useState } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { ArrowLeft, Calendar, Clock, User } from "lucide-react";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { NearbyLocationsSection } from "@/components/common/NearbyLocationsSection";

const sections = [
  { id: "three-questions", title: "One Party, Three Tax Questions" },
  { id: "150-exemption", title: "The £150 Per Head Exemption: What Has to Be True?" },
  { id: "is-it-deductible", title: "Is a Christmas Party Tax Deductible for a Limited Company?" },
  { id: "reclaim-vat", title: "Can You Reclaim the VAT on a Christmas Party?" },
  { id: "one-person-companies", title: "One-Person Companies and Contractor Directors" },
  { id: "who-cannot-use", title: "Who Cannot Use the Christmas Party Exemption?" },
  { id: "over-150", title: "What Happens If Your Christmas Party Costs More Than £150?" },
  { id: "tax-records", title: "Christmas Party Tax Records: What Your Company Should Keep" },
  { id: "how-we-help", title: "How Henleaze Tax Consultancy Can Help" },
  { id: "faqs", title: "Frequently Asked Questions" },
];

const faqsData = [
  {
    question: "Can a Sole Trader Claim a Christmas Party as a Business Expense?",
    answer:
      "A sole trader cannot claim their own Christmas meal, but one with employees can use the exemption for a staff event.",
  },
  {
    question: "Can I Bring My Partner to the Company Christmas Party?",
    answer:
      "Yes, but they count towards the cost per head and the VAT on their share cannot be reclaimed.",
  },
  {
    question: "Does a Virtual Christmas Party Count?",
    answer:
      "Yes, an online party can qualify for the exemption if it meets the same conditions.",
  },
  {
    question: "Do I Need to Tell HMRC If the Party Costs £150 or Less Per Head?",
    answer:
      "Normally no, because a qualifying party within the limit does not need reporting on a P11D.",
  },
  {
    question: "Are Taxis Home Included in the £150 Limit?",
    answer:
      "Yes, any transport you pay for counts towards the £150 per head.",
  },
  {
    question: "Does Alcohol Count Towards the £150 Limit?",
    answer:
      "Yes, drinks are part of the total cost and are included in the £150 per head.",
  },
  {
    question: "Can I Hold a Summer Party as Well as a Christmas Party?",
    answer:
      "Yes, as long as the combined cost per head of the events you want exempt is £150 or less in the tax year.",
  },
];

const ChristmasPartyTaxDeduction = () => {
  const [activeSection, setActiveSection] = useState("three-questions");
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
        <title>Christmas Party Tax for Limited Companies Explained</title>
        <meta
          name="description"
          content="Is a Christmas party tax deductible for a limited company? See the £150 per head rule, VAT and corporation tax treatment, and what happens if you go over."
        />
        <meta
          name="keywords"
          content="Christmas party tax deduction, £150 per head rule, staff entertaining, limited company Christmas party, VAT on Christmas party, Corporation Tax"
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
                Limited Company Tax Guide
              </span>
            </div>

            {/* Title */}
            <h1
              className="text-4xl sm:text-5xl font-bold text-gray-900 leading-tight mb-4"
              style={{ fontFamily: "'Georgia', serif" }}
            >
              Can Your Limited Company Claim the Christmas Party as a Tax Deduction?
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
                7 min read
              </span>
            </div>

            {/* ── FEATURED IMAGE ─────────────────────────────────────────── */}
            <div className="my-8 rounded-2xl overflow-hidden border border-gray-200 shadow-md bg-gray-50 p-2 sm:p-3">
              <img
                src="/Christmas%20Party%20Tax%20Deduction%20Guide.webp"
                alt="Can Your Limited Company Claim the Christmas Party as a Tax Deduction?"
                className="w-full h-auto object-contain rounded-xl"
              />
            </div>

            {/* Opening paragraphs */}
            <p className="text-lg text-gray-700 leading-relaxed mb-4">
              Yes, in most cases. If you run a limited company and put on an annual party for your team, the cost can usually be claimed, and your staff pay no tax on the night out. But whether a Christmas party is tax deductible for a limited company depends on three separate questions: whether staff pay tax, whether the company can deduct the cost, and whether you can reclaim the VAT. Each has its own rules, and the £150 per head limit catches out more directors than any other part of it.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed mb-10">
              This guide walks through all three in plain English, including what changes if you run a one-person company or work as a contractor director.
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
            <section id="three-questions" className="mb-12">
              <h2
                className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4"
                style={{ fontFamily: "'Georgia', serif" }}
              >
                One Party, Three Tax Questions
              </h2>
              <p className="text-gray-700 leading-relaxed mb-6">
                Every Christmas party raises three separate tax questions, and the answer to one does not decide the others.
              </p>

              <div className="overflow-x-auto mb-6">
                <table className="w-full border-collapse border border-gray-200 text-sm">
                  <thead>
                    <tr className="bg-gray-50">
                      <th className="border border-gray-200 px-4 py-3 text-left font-bold text-gray-900">
                        Question
                      </th>
                      <th className="border border-gray-200 px-4 py-3 text-left font-bold text-gray-900">
                        Short Answer
                      </th>
                      <th className="border border-gray-200 px-4 py-3 text-left font-bold text-gray-900">
                        The Catch
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="border border-gray-200 px-4 py-3 font-medium text-gray-900">
                        Do staff pay tax on the party?
                      </td>
                      <td className="border border-gray-200 px-4 py-3 text-gray-700">
                        No, if it costs £150 or less per head
                      </td>
                      <td className="border border-gray-200 px-4 py-3 text-gray-700">
                        Go over and the whole cost is taxable
                      </td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="border border-gray-200 px-4 py-3 font-medium text-gray-900">
                        Can the company deduct it from profits?
                      </td>
                      <td className="border border-gray-200 px-4 py-3 text-gray-700">
                        Usually yes for staff entertaining
                      </td>
                      <td className="border border-gray-200 px-4 py-3 text-gray-700">
                        Client entertaining is not deductible
                      </td>
                    </tr>
                    <tr>
                      <td className="border border-gray-200 px-4 py-3 font-medium text-gray-900">
                        Can you reclaim the VAT?
                      </td>
                      <td className="border border-gray-200 px-4 py-3 text-gray-700">
                        Yes on the staff share
                      </td>
                      <td className="border border-gray-200 px-4 py-3 text-gray-700">
                        Not on guests, clients or directors-only events
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <p className="text-gray-700 leading-relaxed">
                The sections below take each one in turn, starting with the rule that matters most.
              </p>
            </section>

            {/* ── SECTION 2 ──────────────────────────────────────────── */}
            <section id="150-exemption" className="mb-12">
              <h2
                className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4"
                style={{ fontFamily: "'Georgia', serif" }}
              >
                The £150 Per Head Exemption: What Has to Be True?
              </h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                HMRC lets you provide an annual party free of income tax and National Insurance, as long as it meets three conditions:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-4">
                <li>It is an annual event, such as a Christmas party or summer barbecue.</li>
                <li>It is open to all your employees.</li>
                <li>It costs £150 or less per person.</li>
              </ul>
              <p className="text-gray-700 leading-relaxed mb-6">
                Online parties count too. You can also hold separate events for different departments or locations, provided every employee can attend one of them.
              </p>

              <h3 className="text-xl font-bold text-gray-900 mb-3">
                What Counts Towards the £150 Limit?
              </h3>
              <p className="text-gray-700 leading-relaxed mb-3">
                Everything it costs you to provide the event counts, including VAT and any transport or accommodation you pay for. Work out the cost per head by dividing the total bill by everyone who attends, guests included.
              </p>
              <p className="text-gray-700 leading-relaxed mb-6">
                A £3,900 party for 30 people, say 20 staff and 10 guests, comes to £130 a head, which is within the limit.
              </p>

              <h3 className="text-xl font-bold text-gray-900 mb-3">
                The £150 Limit is an Exemption, Not an Allowance
              </h3>
              <p className="text-gray-700 leading-relaxed mb-3">
                Go over £150 a head and the whole cost becomes taxable, not just the part above the limit. Spend £7,000 on 40 people and that is £175 a head, so each person is taxed on £175, not on the extra £25.
              </p>
              <p className="text-gray-700 leading-relaxed mb-6">
                A small overspend is expensive, so leave yourself a margin.
              </p>

              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Christmas Party Plus a Summer Party
              </h3>
              <p className="text-gray-700 leading-relaxed mb-3">
                The £150 limit is shared across every annual event in the same tax year, which runs from 6 April to 5 April.
              </p>
              <p className="text-gray-700 leading-relaxed">
                A Christmas party at £75 a head and a summer barbecue at £50 a head total £125, so both are exempt. Add an autumn event at £45 and the total reaches £170. The Christmas and summer events would stay exempt, and the autumn one would be taxable.
              </p>
            </section>

            {/* ── SECTION 3 ──────────────────────────────────────────── */}
            <section id="is-it-deductible" className="mb-12">
              <h2
                className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4"
                style={{ fontFamily: "'Georgia', serif" }}
              >
                Is a Christmas Party Tax Deductible for a Limited Company?
              </h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                Yes, genuine staff entertaining is generally deductible for Corporation Tax, so it reduces your company's taxable profit. This is a separate question from the £150 limit. Even if the cost goes over £150 a head, the company can generally still claim it, although your team will face a tax charge on the benefit.
              </p>
              <p className="text-gray-700 leading-relaxed">
                The deduction does not stretch to clients or suppliers. A limited company cannot usually claim for entertaining people who are not employees. If clients come to your party, only the staff share of the cost is claimable, so keep client events separate where you can.
              </p>
            </section>

            {/* ── SECTION 4 ──────────────────────────────────────────── */}
            <section id="reclaim-vat" className="mb-12">
              <h2
                className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4"
                style={{ fontFamily: "'Georgia', serif" }}
              >
                Can You Reclaim the VAT on a Christmas Party?
              </h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                You can reclaim VAT on the staff share of the cost, but not on guests, clients or events held for directors alone.
              </p>
              <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-4">
                <li>
                  <strong>Directors and Staff Together:</strong> HMRC accepts the VAT as recoverable when directors attend a staff party alongside other employees.
                </li>
                <li>
                  <strong>Directors Only:</strong> The VAT cannot be recovered, because HMRC treats it as not being for a business purpose.
                </li>
                <li>
                  <strong>Partners, Spouses and Clients:</strong> They are not employees, so the VAT on their share is not recoverable and the bill has to be split.
                </li>
              </ul>
              <p className="text-gray-700 leading-relaxed">
                Ask the venue for an itemised invoice so the split is easy to show.
              </p>
            </section>

            {/* ── SECTION 5 ──────────────────────────────────────────── */}
            <section id="one-person-companies" className="mb-12">
              <h2
                className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4"
                style={{ fontFamily: "'Georgia', serif" }}
              >
                One-Person Companies and Contractor Directors
              </h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                A company with one director and no other staff can still use the £150 exemption, but the VAT is where people go wrong.
              </p>
              <p className="text-gray-700 leading-relaxed mb-4">
                The director is an employee of the company, so an annual dinner can qualify. A partner who comes along counts in the cost per head, so a limit of £150 a head covers the two of you. Advisers generally accept a modest, genuinely annual evening out for a director and partner.
              </p>
              <p className="text-gray-700 leading-relaxed mb-4">
                What does not work is reclaiming the VAT. With only directors at the table, HMRC says it cannot be recovered. Some websites say otherwise, but HMRC's own VAT guidance is what counts.
              </p>
              <p className="text-gray-700 leading-relaxed">
                Keep the meal reasonable, hold it once a year and keep the receipt in the company's name. Speak to your accountant before claiming the partner's share as a deduction, because that is where advisers differ.
              </p>
            </section>

            {/* ── SECTION 6 ──────────────────────────────────────────── */}
            <section id="who-cannot-use" className="mb-12">
              <h2
                className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4"
                style={{ fontFamily: "'Georgia', serif" }}
              >
                Who Cannot Use the Christmas Party Exemption?
              </h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                The exemption is for employers, so it does not cover everyone who has a Christmas night out.
              </p>
              <ul className="list-disc pl-6 space-y-2 text-gray-700">
                <li>Sole traders paying for their own celebration, although one with employees can use it for a staff event.</li>
                <li>Employees of umbrella companies.</li>
                <li>Parties for clients or suppliers.</li>
                <li>One-off celebrations, such as marking a big contract win, because the event must be annual.</li>
                <li>Events for only some staff, such as a directors' dinner, because the event must be open to everyone.</li>
              </ul>
            </section>

            {/* ── SECTION 7 ──────────────────────────────────────────── */}
            <section id="over-150" className="mb-12">
              <h2
                className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4"
                style={{ fontFamily: "'Georgia', serif" }}
              >
                What Happens If Your Christmas Party Costs More Than £150?
              </h2>
              <p className="text-gray-700 leading-relaxed">
                The party becomes a taxable benefit, so you report the full cost on each attendee's P11D and pay Class 1A National Insurance on it. Reporting is due by 6 July after the tax year ends, and the Class 1A payment is due by 22 July. Some employers cover the tax through a PAYE Settlement Agreement instead, which is worth discussing before you book rather than after.
              </p>
            </section>

            {/* ── SECTION 8 ──────────────────────────────────────────── */}
            <section id="tax-records" className="mb-12">
              <h2
                className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4"
                style={{ fontFamily: "'Georgia', serif" }}
              >
                Christmas Party Tax Records: What Your Company Should Keep
              </h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                Keep the invoice, a list of who attended and your working for the cost per head, so you can show HMRC that the exemption applied. Before you book, check:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-4">
                <li>Is it annual, and open to every employee?</li>
                <li>Is the total cost per head, including VAT, transport and guests, £150 or less?</li>
                <li>Have you counted other annual events in the same tax year?</li>
                <li>Is the guest list staff only, or have you split out clients?</li>
                <li>Is the invoice in the company's name?</li>
                <li>Have you kept the attendee list?</li>
              </ul>
              <p className="text-gray-700 leading-relaxed">
                These records make it easier to support your Corporation Tax deduction and VAT position if HMRC asks questions later.
              </p>
            </section>

            {/* ── SECTION 9 ──────────────────────────────────────────── */}
            <section id="how-we-help" className="mb-12">
              <h2
                className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4"
                style={{ fontFamily: "'Georgia', serif" }}
              >
                How Henleaze Tax Consultancy Can Help
              </h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                At Henleaze Tax Consultancy, our Bristol office helps limited company directors, contractors and small employers sort out expenses like this before the bill arrives. Our fixed fees and straightforward advice mean you know the cost up front.
              </p>
              <p className="text-gray-700 leading-relaxed">
                We can check your party plans, handle P11D reporting through our{" "}
                <Link to="/services/payroll-hr" className="text-amber-700 hover:underline">
                  Payroll and HR
                </Link>{" "}
                service and keep your VAT and bookkeeping in order. Our{" "}
                <Link to="/services/contractor-accountants" className="text-amber-700 hover:underline">
                  Contractor Accountants
                </Link>{" "}
                and{" "}
                <Link to="/services/small-business-accountants" className="text-amber-700 hover:underline">
                  Small Business Accountants
                </Link>{" "}
                teams can help too.
              </p>
            </section>

            {/* ── SECTION 10: FAQS ────────────────────────────────────── */}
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

            {/* ── CTA BOX ────────────────────────────────────────────── */}
            <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl p-8 text-center text-white mb-12">
              <h3
                className="text-2xl font-bold mb-3"
                style={{ fontFamily: "'Georgia', serif" }}
              >
                Need Help With Limited Company Expenses?
              </h3>
              <p className="text-gray-300 mb-6 max-w-xl mx-auto">
                Speak to our Bristol-based accountants for straightforward advice on staff entertaining, VAT, and Corporation Tax.
              </p>
              <Button asChild size="lg" className="bg-amber-500 hover:bg-amber-600 text-white font-semibold">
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

export default ChristmasPartyTaxDeduction;
