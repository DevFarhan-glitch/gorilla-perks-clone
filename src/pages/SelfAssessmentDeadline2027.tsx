import { useEffect, useState } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { ArrowLeft, Calendar, Clock, User } from "lucide-react";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { NearbyLocationsSection } from "@/components/common/NearbyLocationsSection";

const sections = [
  { id: "when-is-deadline", title: "When is the Self Assessment Deadline for 2027?" },
  { id: "do-you-need-to-file", title: "Do You Need to File a Self Assessment Tax Return?" },
  { id: "how-to-file-online", title: "How to File Your Self Assessment Tax Return Online" },
  { id: "how-to-pay", title: "How to Pay Your Self Assessment Tax Bill" },
  { id: "penalties", title: "What are the Self Assessment Penalties for Missing the Deadline?" },
  { id: "countdown", title: "Your Countdown to 31 January 2027" },
  { id: "use-an-accountant", title: "When Should You Use an Accountant for Self Assessment?" },
  { id: "faqs", title: "Self Assessment Deadline FAQs" },
  { id: "final-words", title: "Final Words" },
];

const faqsData = [
  {
    question: "Can I file after 31 January 2027?",
    answer: "Yes, but a £100 penalty applies from the following day.",
  },
  {
    question: "Can I get an extension on self assessment?",
    answer: "No, the deadline is fixed.",
  },
  {
    question: "Do I get a penalty if I owe no tax?",
    answer: "Yes, a late return costs £100 even with nothing to pay.",
  },
  {
    question: "Can I pay HMRC on a Sunday?",
    answer: "Yes, Faster Payments and card payments can arrive on a Sunday.",
  },
  {
    question: "What if I can't pay my tax bill by 31 January?",
    answer: "Set up a payment plan online or contact HMRC before the deadline.",
  },
  {
    question: "How do I reduce payments on account?",
    answer: "Use your HMRC online account or send form SA303.",
  },
];

const SelfAssessmentDeadline2027 = () => {
  const [activeSection, setActiveSection] = useState("when-is-deadline");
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
        <title>Self Assessment Deadline 31 January 2027: Your Guide</title>
        <meta
          name="description"
          content="Self assessment is due by 31 January 2027, a Sunday. See how to file online, pay on time, avoid HMRC penalties and get help from a Bristol accountant."
        />
        <meta
          name="keywords"
          content="Self Assessment deadline 31 January 2027, self assessment tax return, HMRC penalties, payments on account, Bristol accountant, file self assessment online"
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
                Personal Tax Guide
              </span>
            </div>

            {/* Title */}
            <h1
              className="text-4xl sm:text-5xl font-bold text-gray-900 leading-tight mb-4"
              style={{ fontFamily: "'Georgia', serif" }}
            >
              Self Assessment Deadline 31 January 2027: How to File, Pay and Avoid Penalties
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
                8 min read
              </span>
            </div>

            {/* ── FEATURED IMAGE ─────────────────────────────────────────── */}
            <div className="my-8 rounded-2xl overflow-hidden border border-gray-200 shadow-md bg-gray-50 p-2 sm:p-3">
              <img
                src="/Self%20Assessment%20Deadline.webp"
                alt="Self Assessment Deadline 31 January 2027: How to File, Pay and Avoid Penalties"
                className="w-full h-auto object-contain rounded-xl"
              />
            </div>

            {/* Opening paragraph */}
            <p className="text-lg text-gray-700 leading-relaxed mb-10">
              The self assessment deadline is 31 January 2027, and it covers your tax return for the 2025 to 2026 tax year. By 11:59pm that night you must file online and pay any tax you owe. This year the date falls on a Sunday, which catches out people who leave payment until the last minute. If you are wondering when is the self assessment deadline for 2027, this guide gives the dates, shows how to file and pay, and explains what HMRC charges if you miss it. It is written for sole traders, contractors, landlords and company directors.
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
            <section id="when-is-deadline" className="mb-12">
              <h2
                className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4"
                style={{ fontFamily: "'Georgia', serif" }}
              >
                When is the Self Assessment Deadline for 2027?
              </h2>
              <p className="text-gray-700 leading-relaxed mb-6">
                The self assessment deadline for 2027 is 11:59pm on 31 January 2027 for online returns and payment. It covers income from 6 April 2025 to 5 April 2026, so anyone searching for the self assessment deadline 2026 is usually asking about that tax year. The paper deadline was 31 October 2026, so late filers must now use the online service. You can check every date on the{" "}
                <a
                  href="https://www.gov.uk/self-assessment-tax-returns/deadlines"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-amber-700 hover:underline font-medium"
                >
                  gov.uk Self Assessment deadlines page
                </a>
                .
              </p>

              <div className="overflow-x-auto mb-6">
                <table className="w-full border-collapse border border-gray-200 text-sm">
                  <thead>
                    <tr className="bg-gray-50">
                      <th className="border border-gray-200 px-4 py-3 text-left font-bold text-gray-900">
                        Date
                      </th>
                      <th className="border border-gray-200 px-4 py-3 text-left font-bold text-gray-900">
                        What is due
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="border border-gray-200 px-4 py-3 font-medium text-gray-900">
                        5 October 2026
                      </td>
                      <td className="border border-gray-200 px-4 py-3 text-gray-700">
                        Register for Self Assessment (passed)
                      </td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="border border-gray-200 px-4 py-3 font-medium text-gray-900">
                        31 October 2026
                      </td>
                      <td className="border border-gray-200 px-4 py-3 text-gray-700">
                        Paper return deadline (passed)
                      </td>
                    </tr>
                    <tr>
                      <td className="border border-gray-200 px-4 py-3 font-medium text-gray-900">
                        30 December 2026
                      </td>
                      <td className="border border-gray-200 px-4 py-3 text-gray-700">
                        File online to pay a small bill through your tax code
                      </td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="border border-gray-200 px-4 py-3 font-medium text-gray-900">
                        31 January 2027
                      </td>
                      <td className="border border-gray-200 px-4 py-3 text-gray-700">
                        File online, pay your bill and make your first payment on account
                      </td>
                    </tr>
                    <tr>
                      <td className="border border-gray-200 px-4 py-3 font-medium text-gray-900">
                        31 July 2027
                      </td>
                      <td className="border border-gray-200 px-4 py-3 text-gray-700">
                        Second payment on account
                      </td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="border border-gray-200 px-4 py-3 font-medium text-gray-900">
                        31 January 2028
                      </td>
                      <td className="border border-gray-200 px-4 py-3 text-gray-700">
                        Deadline for the 2026 to 2027 return
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Why does a Sunday deadline matter?
              </h3>
              <p className="text-gray-700 leading-relaxed mb-6">
                Because 31 January 2027 is a Sunday, slower payment methods such as Bacs must reach HMRC by Friday 29 January. Faster Payments and card payments can still arrive on the day.
              </p>

              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Can you get an extension?
              </h3>
              <p className="text-gray-700 leading-relaxed">
                No. 31 January is a fixed legal deadline and HMRC does not extend it. If something outside your control stops you, you can appeal any penalty afterwards.
              </p>
            </section>

            {/* ── SECTION 2 ──────────────────────────────────────────── */}
            <section id="do-you-need-to-file" className="mb-12">
              <h2
                className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4"
                style={{ fontFamily: "'Georgia', serif" }}
              >
                Do You Need to File a Self Assessment Tax Return?
              </h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                You need to file if you earned over £1,000 from self-employment or over £2,500 from other untaxed income. Not sure whether you need to do a tax return? Check against this list:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-6">
                <li>Sole traders and contractors with trading income over £1,000</li>
                <li>Landlords with rental income over £2,500</li>
                <li>Company directors with dividends or other untaxed income</li>
                <li>Anyone paying the High Income Child Benefit Charge</li>
                <li>Anyone who made a taxable gain on an asset</li>
                <li>Anyone with total income of £150,000 or more</li>
              </ul>

              <h3 className="text-xl font-bold text-gray-900 mb-3">
                What if HMRC sent you a notice to file late?
              </h3>
              <p className="text-gray-700 leading-relaxed">
                Your filing deadline is then three months from the date on the notice, but you still have to pay by 31 January 2027.
              </p>
            </section>

            {/* ── SECTION 3 ──────────────────────────────────────────── */}
            <section id="how-to-file-online" className="mb-12">
              <h2
                className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4"
                style={{ fontFamily: "'Georgia', serif" }}
              >
                How to File Your Self Assessment Tax Return Online
              </h2>
              <p className="text-gray-700 leading-relaxed mb-6">
                To file self assessment online, use your HMRC online account with your Government Gateway login and your Unique Taxpayer Reference (UTR).
              </p>

              <h3 className="text-xl font-bold text-gray-900 mb-3">
                What documents do you need for self assessment?
              </h3>
              <p className="text-gray-700 leading-relaxed mb-3">
                Gather these before you start:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-6">
                <li>Your UTR and National Insurance number</li>
                <li>Government Gateway login details</li>
                <li>Income and expense records for self-employment or property</li>
                <li>P60, P45 or payslips</li>
                <li>Bank interest and dividend statements</li>
                <li>Pension contributions and Gift Aid receipts</li>
              </ul>

              <h3 className="text-xl font-bold text-gray-900 mb-3">
                How do you file step by step?
              </h3>
              <p className="text-gray-700 leading-relaxed mb-3">
                Follow these five steps:
              </p>
              <ol className="list-decimal pl-6 space-y-2 text-gray-700 mb-6">
                <li>Sign in and select the 2025 to 2026 return.</li>
                <li>Complete each section that applies to you.</li>
                <li>Review the tax calculation carefully.</li>
                <li>Submit the return.</li>
                <li>Save the confirmation for your records.</li>
              </ol>

              <div className="my-8">
                <img
                  src="/How%20do%20you%20file%20step%20by%20step.webp"
                  alt="How do you file your Self Assessment tax return step by step"
                  className="w-full rounded-xl shadow-sm object-cover"
                />
              </div>

              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Does Making Tax Digital change the deadline?
              </h3>
              <p className="text-gray-700 leading-relaxed mb-6">
                No. Even if you joined Making Tax Digital for Income Tax from April 2026, you still file the 2025 to 2026 return by 31 January 2027, and the current penalties apply.
              </p>

              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Can you change a return after filing?
              </h3>
              <p className="text-gray-700 leading-relaxed">
                Yes, within 12 months of the deadline, so until 31 January 2028.
              </p>
            </section>

            {/* ── SECTION 4 ──────────────────────────────────────────── */}
            <section id="how-to-pay" className="mb-12">
              <h2
                className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4"
                style={{ fontFamily: "'Georgia', serif" }}
              >
                How to Pay Your Self Assessment Tax Bill
              </h2>
              <p className="text-gray-700 leading-relaxed mb-6">
                You can pay self assessment by online banking, Faster Payments, CHAPS, Bacs, debit card or Direct Debit, but the money must reach HMRC by 31 January 2027. Use the payment reference on your bill, because the wrong one can delay your payment.
              </p>

              <h3 className="text-xl font-bold text-gray-900 mb-3">
                What does your January bill include?
              </h3>
              <p className="text-gray-700 leading-relaxed mb-6">
                It combines your balancing payment for 2025 to 2026 and your first payment on account for 2026 to 2027. For example, if your 2025 to 2026 tax is £6,000 and you already paid £4,000 on account, you owe a £2,000 balancing payment plus a £3,000 first payment on account, so £5,000 in total.
              </p>

              <h3 className="text-xl font-bold text-gray-900 mb-3">
                What are payments on account?
              </h3>
              <p className="text-gray-700 leading-relaxed mb-6">
                Payments on account are two advance payments towards next year's bill, each worth half of your latest bill, due on 31 January and 31 July. You make them if your last bill was over £1,000 and less than 80% of your tax was collected at source. If you expect lower income, you can reduce payments on account online or with form SA303, but reducing them too far can lead to interest.
              </p>

              <h3 className="text-xl font-bold text-gray-900 mb-3">
                How long does each payment method take?
              </h3>
              <p className="text-gray-700 leading-relaxed mb-4">
                Faster Payments and card payments are quickest, while Bacs can take up to three working days.
              </p>

              <div className="overflow-x-auto mb-4">
                <table className="w-full border-collapse border border-gray-200 text-sm">
                  <thead>
                    <tr className="bg-gray-50">
                      <th className="border border-gray-200 px-4 py-3 text-left font-bold text-gray-900">
                        Method
                      </th>
                      <th className="border border-gray-200 px-4 py-3 text-left font-bold text-gray-900">
                        When HMRC receives it
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="border border-gray-200 px-4 py-3 font-medium text-gray-900">
                        Faster Payments or online bank account
                      </td>
                      <td className="border border-gray-200 px-4 py-3 text-gray-700">
                        Same or next day, including weekends
                      </td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="border border-gray-200 px-4 py-3 font-medium text-gray-900">
                        Debit or corporate credit card
                      </td>
                      <td className="border border-gray-200 px-4 py-3 text-gray-700">
                        Same or next day
                      </td>
                    </tr>
                    <tr>
                      <td className="border border-gray-200 px-4 py-3 font-medium text-gray-900">
                        CHAPS
                      </td>
                      <td className="border border-gray-200 px-4 py-3 text-gray-700">
                        Same working day
                      </td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="border border-gray-200 px-4 py-3 font-medium text-gray-900">
                        Bacs
                      </td>
                      <td className="border border-gray-200 px-4 py-3 text-gray-700">
                        Up to 3 working days
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <p className="text-gray-700 leading-relaxed mb-6">
                So can you pay HMRC on a Sunday? Yes, by Faster Payments or card.
              </p>

              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Can you pay through your tax code?
              </h3>
              <p className="text-gray-700 leading-relaxed mb-6">
                Yes, if you owe under £3,000, already pay tax through PAYE and file online by 30 December 2026.
              </p>

              <h3 className="text-xl font-bold text-gray-900 mb-3">
                What if you cannot pay in full?
              </h3>
              <p className="text-gray-700 leading-relaxed">
                Set up a self assessment payment plan, also called Time to Pay, online if you have filed, owe £30,000 or less, are within 60 days of the deadline and have no other HMRC debts. Interest still runs at base rate plus 4%, so apply early.
              </p>
            </section>

            {/* ── SECTION 5 ──────────────────────────────────────────── */}
            <section id="penalties" className="mb-12">
              <h2
                className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4"
                style={{ fontFamily: "'Georgia', serif" }}
              >
                What are the Self Assessment Penalties for Missing the Deadline?
              </h2>
              <p className="text-gray-700 leading-relaxed mb-6">
                If you miss 31 January 2027, HMRC charges an automatic £100 late filing penalty, then the longer you wait, plus separate late payment penalties and interest.
              </p>

              <div className="overflow-x-auto mb-6">
                <table className="w-full border-collapse border border-gray-200 text-sm">
                  <thead>
                    <tr className="bg-gray-50">
                      <th className="border border-gray-200 px-4 py-3 text-left font-bold text-gray-900">
                        How late
                      </th>
                      <th className="border border-gray-200 px-4 py-3 text-left font-bold text-gray-900">
                        Late filing penalty
                      </th>
                      <th className="border border-gray-200 px-4 py-3 text-left font-bold text-gray-900">
                        Late payment penalty
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="border border-gray-200 px-4 py-3 font-medium text-gray-900">
                        1 day
                      </td>
                      <td className="border border-gray-200 px-4 py-3 text-gray-700">£100</td>
                      <td className="border border-gray-200 px-4 py-3 text-gray-700">
                        Interest only
                      </td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="border border-gray-200 px-4 py-3 font-medium text-gray-900">
                        30 days
                      </td>
                      <td className="border border-gray-200 px-4 py-3 text-gray-700">£100</td>
                      <td className="border border-gray-200 px-4 py-3 text-gray-700">
                        5% of unpaid tax
                      </td>
                    </tr>
                    <tr>
                      <td className="border border-gray-200 px-4 py-3 font-medium text-gray-900">
                        3 months
                      </td>
                      <td className="border border-gray-200 px-4 py-3 text-gray-700">
                        £10 a day, up to £900
                      </td>
                      <td className="border border-gray-200 px-4 py-3 text-gray-700">None extra</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="border border-gray-200 px-4 py-3 font-medium text-gray-900">
                        6 months
                      </td>
                      <td className="border border-gray-200 px-4 py-3 text-gray-700">
                        5% or £300, whichever is greater
                      </td>
                      <td className="border border-gray-200 px-4 py-3 text-gray-700">
                        A further 5%
                      </td>
                    </tr>
                    <tr>
                      <td className="border border-gray-200 px-4 py-3 font-medium text-gray-900">
                        12 months
                      </td>
                      <td className="border border-gray-200 px-4 py-3 text-gray-700">
                        5% or £300 again
                      </td>
                      <td className="border border-gray-200 px-4 py-3 text-gray-700">
                        A further 5%
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <h3 className="text-xl font-bold text-gray-900 mb-3">
                What is the late payment interest rate?
              </h3>
              <p className="text-gray-700 leading-relaxed mb-6">
                HMRC charges 8% interest on late tax since 24 November 2026, and it builds up daily until you pay.
              </p>

              <h3 className="text-xl font-bold text-gray-900 mb-3">
                What does a missed deadline cost?
              </h3>
              <p className="text-gray-700 leading-relaxed mb-6">
                Suppose you owe £4,000 and file and pay eight months late. You face £1,300 in filing penalties (£100, £900 and £300) and £400 in payment penalties, so £1,700 before roughly £210 of interest at 8%.
              </p>

              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Is the £100 penalty charged if you owe no tax?
              </h3>
              <p className="text-gray-700 leading-relaxed mb-6">
                Yes. A late return costs £100 even when no tax is due.
              </p>

              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Can you appeal a penalty?
              </h3>
              <p className="text-gray-700 leading-relaxed mb-6">
                Yes, if you had a reasonable excuse, such as serious illness or a close bereavement. Appeal within 30 days of the penalty notice.
              </p>

              <h3 className="text-xl font-bold text-gray-900 mb-3">
                What should you do if you missed the deadline?
              </h3>
              <p className="text-gray-700 leading-relaxed">
                File and pay as soon as possible, because each extra day or month adds to the bill.
              </p>
            </section>

            {/* ── SECTION 6 ──────────────────────────────────────────── */}
            <section id="countdown" className="mb-12">
              <h2
                className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4"
                style={{ fontFamily: "'Georgia', serif" }}
              >
                Your Countdown to 31 January 2027
              </h2>
              <p className="text-gray-700 leading-relaxed mb-6">
                The first useful date is 30 December 2026, so start now.
              </p>

              <div className="overflow-x-auto">
                <table className="w-full border-collapse border border-gray-200 text-sm">
                  <thead>
                    <tr className="bg-gray-50">
                      <th className="border border-gray-200 px-4 py-3 text-left font-bold text-gray-900">
                        When
                      </th>
                      <th className="border border-gray-200 px-4 py-3 text-left font-bold text-gray-900">
                        What to do
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="border border-gray-200 px-4 py-3 font-medium text-gray-900">
                        By 30 December
                      </td>
                      <td className="border border-gray-200 px-4 py-3 text-gray-700">
                        File online if you want to pay through your tax code
                      </td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="border border-gray-200 px-4 py-3 font-medium text-gray-900">
                        By 15 January
                      </td>
                      <td className="border border-gray-200 px-4 py-3 text-gray-700">
                        Gather records and file your return
                      </td>
                    </tr>
                    <tr>
                      <td className="border border-gray-200 px-4 py-3 font-medium text-gray-900">
                        By 25 January
                      </td>
                      <td className="border border-gray-200 px-4 py-3 text-gray-700">
                        Check your bill and arrange the money
                      </td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="border border-gray-200 px-4 py-3 font-medium text-gray-900">
                        Friday 29 January
                      </td>
                      <td className="border border-gray-200 px-4 py-3 text-gray-700">
                        Last safe day for Bacs and other slow methods
                      </td>
                    </tr>
                    <tr>
                      <td className="border border-gray-200 px-4 py-3 font-medium text-gray-900">
                        Sunday 31 January
                      </td>
                      <td className="border border-gray-200 px-4 py-3 text-gray-700">
                        Faster Payments or card only, before 11:59pm
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            {/* ── SECTION 7 ──────────────────────────────────────────── */}
            <section id="use-an-accountant" className="mb-12">
              <h2
                className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4"
                style={{ fontFamily: "'Georgia', serif" }}
              >
                When Should You Use an Accountant for Self Assessment?
              </h2>
              <p className="text-gray-700 leading-relaxed">
                Use an accountant when your income is complicated or time is short, for example if you are a contractor, a landlord or a director taking dividends. Henleaze Tax Consultancy is a Bristol accountant for self assessment, with fixed fees and clear advice. You can read about our{" "}
                <Link
                  to="/services/personal-tax-and-self-assessment-service"
                  className="text-amber-700 hover:underline font-medium"
                >
                  Personal Tax and Self Assessment
                </Link>{" "}
                service and how we support contractors and landlords. Directors can also read our guide to{" "}
                <Link
                  to="/dividend-tax-rates-2026-2027"
                  className="text-amber-700 hover:underline font-medium"
                >
                  dividend tax rates for 2026 to 2027
                </Link>
                . If you need last minute tax return help, get in touch as early as you can.
              </p>
            </section>

            {/* ── SECTION 8: FAQS ────────────────────────────────────── */}
            <section id="faqs" className="mb-12">
              <h2
                className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6"
                style={{ fontFamily: "'Georgia', serif" }}
              >
                Self Assessment Deadline FAQs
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

            {/* ── SECTION 9: FINAL WORDS ─────────────────────────────── */}
            <section id="final-words" className="mb-12">
              <h2
                className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4"
                style={{ fontFamily: "'Georgia', serif" }}
              >
                Final Words
              </h2>
              <p className="text-gray-700 leading-relaxed">
                The self assessment deadline 31 January 2027 is close, and a Sunday date leaves little room for slow payment methods. File early, pay by Faster Payments or card if you are cutting it fine, and contact HMRC before the deadline if you cannot pay. If you would rather hand it over, Henleaze can prepare your return.
              </p>
            </section>

            {/* ── CTA BOX ────────────────────────────────────────────── */}
            <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl p-8 text-center text-white mb-12">
              <h3
                className="text-2xl font-bold mb-3"
                style={{ fontFamily: "'Georgia', serif" }}
              >
                Need Help With Your Self Assessment?
              </h3>
              <p className="text-gray-300 mb-6 max-w-xl mx-auto">
                Speak to our Bristol-based accountants for fixed-fee Self Assessment preparation and filing before the 31 January 2027 deadline.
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

export default SelfAssessmentDeadline2027;
