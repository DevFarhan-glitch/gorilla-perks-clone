import { useEffect, useState } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { ArrowLeft, Calendar, Clock, User } from "lucide-react";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { NearbyLocationsSection } from "@/components/common/NearbyLocationsSection";

const sections = [
  { id: "can-company-claim", title: "Can a Limited Company Claim Christmas Gifts?" },
  { id: "trivial-benefits", title: "Christmas Gifts for Employees: The £50 Trivial Benefits Rule" },
  { id: "directors-300-limit", title: "The £300 Trivial Benefits Limit for Company Directors" },
  { id: "client-gifts", title: "Can a Company Claim Christmas Gifts for Clients?" },
  { id: "vat-on-gifts", title: "VAT on Christmas Gifts for Employees and Clients" },
  { id: "cash-and-vouchers", title: "Christmas Gifts, Cash Bonuses and Gift Vouchers" },
  { id: "records-to-keep", title: "What Records Should a Limited Company Keep?" },
  { id: "checklist", title: "Christmas Gift Tax Checklist for Limited Companies" },
  { id: "faqs", title: "Frequently Asked Questions" },
  { id: "get-advice", title: "Get Advice on Business Expenses and Tax Planning" },
];

const faqsData = [
  {
    question: "Can a Limited Company Buy Christmas Presents for Employees?",
    answer:
      "Yes. A company can generally claim the cost of gifts provided to employees as a business expense. If an individual gift costs £50 or less and meets the trivial benefits conditions, it can also be tax-free for the employee.",
  },
  {
    question: "Can a Director Receive a £50 Christmas Gift Tax-Free?",
    answer:
      "Yes, provided the gift meets all the trivial benefits conditions. Directors of close companies also need to stay within the £300 annual limit for qualifying benefits.",
  },
  {
    question: "Are Christmas Hampers Tax-Deductible for Clients?",
    answer:
      "Usually not. Food and drink gifts are excluded from the promotional gift exception for Corporation Tax, even if the hamper costs less than £50.",
  },
  {
    question: "Can a Company Give Employees Christmas Gift Vouchers?",
    answer:
      "A non-cash voucher may qualify for the trivial benefits exemption if it costs £50 or less and meets the other conditions. Cash vouchers do not qualify, and cash payments must normally be processed through payroll.",
  },
  {
    question: "Can a Limited Company Reclaim VAT on Christmas Gifts?",
    answer:
      "A VAT-registered company may be able to reclaim input VAT on qualifying business purchases. However, gifts to clients can trigger an output VAT charge if the total cost of gifts to the same recipient exceeds £50, excluding VAT, over a 12-month period. The company should check the specific VAT rules before claiming.",
  },
];

const ChristmasGiftsStaffAndClients = () => {
  const [activeSection, setActiveSection] = useState("can-company-claim");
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
        <title>Christmas Gifts for Staff and Clients: Tax Rules</title>
        <meta
          name="description"
          content="Find out what Christmas gifts a limited company can claim for staff and clients, including the £50 trivial benefits rule and VAT treatment."
        />
        <meta
          name="keywords"
          content="Christmas gifts for staff and clients, £50 trivial benefits rule, £300 directors limit, VAT on business gifts, limited company tax rules"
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
              Christmas Gifts for Staff and Clients: What a Limited Company Can Claim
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
                src="/Christmas%20Gifts%20for%20Staff%20and%20Clients.webp"
                alt="Christmas Gifts for Staff and Clients: What a Limited Company Can Claim"
                className="w-full h-auto object-contain rounded-xl"
              />
            </div>

            {/* Opening paragraphs */}
            <p className="text-lg text-gray-700 leading-relaxed mb-4">
              Christmas is a popular time for businesses to thank employees, customers and business contacts with gifts. Whether you are buying a festive hamper for your team or sending branded presents to clients, it is worth understanding how these costs are treated for tax purposes.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed mb-4">
              A limited company can usually claim Corporation Tax relief on gifts provided to employees. Gifts for clients are treated differently, with stricter rules on promotional items and business entertainment. There are also separate VAT and employee benefit rules to consider.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed mb-10">
              This guide explains what your company can claim, how the £50 trivial benefits exemption works and what to check before buying Christmas gifts.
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
            <section id="can-company-claim" className="mb-12">
              <h2
                className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4"
                style={{ fontFamily: "'Georgia', serif" }}
              >
                Can a Limited Company Claim Christmas Gifts?
              </h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                Yes, a limited company can generally claim the cost of genuine staff gifts as a business expense when calculating its taxable profits. However, gifts given to clients are usually not deductible unless they meet specific advertising conditions.
              </p>
              <p className="text-gray-700 leading-relaxed mb-6">
                The key distinction is who receives the gift and why it is being provided.
              </p>

              <div className="overflow-x-auto mb-6">
                <table className="w-full border-collapse border border-gray-200 text-sm">
                  <thead>
                    <tr className="bg-gray-50">
                      <th className="border border-gray-200 px-4 py-3 text-left font-bold text-gray-900">
                        Gift recipient
                      </th>
                      <th className="border border-gray-200 px-4 py-3 text-left font-bold text-gray-900">
                        Corporation Tax treatment
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="border border-gray-200 px-4 py-3 font-medium text-gray-900">
                        Employees
                      </td>
                      <td className="border border-gray-200 px-4 py-3 text-gray-700">
                        Generally allowable as a business expense
                      </td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="border border-gray-200 px-4 py-3 font-medium text-gray-900">
                        Company directors
                      </td>
                      <td className="border border-gray-200 px-4 py-3 text-gray-700">
                        Generally allowable when provided as staff gifts, subject to the normal rules
                      </td>
                    </tr>
                    <tr>
                      <td className="border border-gray-200 px-4 py-3 font-medium text-gray-900">
                        Clients
                      </td>
                      <td className="border border-gray-200 px-4 py-3 text-gray-700">
                        Usually disallowed unless the promotional gift rules apply
                      </td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="border border-gray-200 px-4 py-3 font-medium text-gray-900">
                        Suppliers and business contacts
                      </td>
                      <td className="border border-gray-200 px-4 py-3 text-gray-700">
                        Usually disallowed unless a specific exception applies
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <p className="text-gray-700 leading-relaxed">
                The tax treatment of the expense is separate from whether the recipient has to pay Income Tax or whether the company can reclaim{" "}
                <Link
                  to="/services/vat-and-bookkeeping-accounting-services"
                  className="text-amber-700 hover:underline font-medium"
                >
                  VAT
                </Link>
                . A gift may qualify as a Corporation Tax deduction but still count as a taxable benefit for an employee.
              </p>
            </section>

            {/* ── SECTION 2 ──────────────────────────────────────────── */}
            <section id="trivial-benefits" className="mb-12">
              <h2
                className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4"
                style={{ fontFamily: "'Georgia', serif" }}
              >
                Christmas Gifts for Employees: The £50 Trivial Benefits Rule
              </h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                One of the most useful rules for employers is the trivial benefits exemption. It allows a company to provide certain small gifts to employees without creating an Income Tax or National Insurance liability.
              </p>
              <p className="text-gray-700 leading-relaxed mb-4">
                A gift can qualify if all the following conditions are met:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-4">
                <li>It costs no more than £50, including VAT.</li>
                <li>It is not cash or a cash voucher.</li>
                <li>It is not provided as a reward for work or performance.</li>
                <li>The employee is not entitled to receive it under their employment contract.</li>
              </ul>
              <p className="text-gray-700 leading-relaxed mb-6">
                If all four conditions are satisfied, the benefit does not normally need to be reported to HMRC or included in the employee's taxable pay.
              </p>

              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Examples of Gifts That May Qualify
              </h3>
              <p className="text-gray-700 leading-relaxed mb-3">
                A company could provide an employee with:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-4">
                <li>A Christmas hamper costing £45.</li>
                <li>A box of chocolates costing £20.</li>
                <li>A festive gift set costing £35.</li>
                <li>A bottle of wine costing £30.</li>
                <li>A non-cash gift voucher worth £50.</li>
              </ul>
              <p className="text-gray-700 leading-relaxed mb-6">
                These examples can qualify if the other trivial benefits conditions are also met. The exemption applies to the cost of the benefit, not simply its advertised value.
              </p>

              <div className="my-8 rounded-2xl overflow-hidden border border-gray-200 shadow-md bg-gray-50 p-2 sm:p-3">
                <img
                  src="/Christmas%20Gift%20Examples.webp"
                  alt="Examples of Christmas Gifts for Staff That May Qualify Under the £50 Trivial Benefits Rule"
                  className="w-full h-auto object-contain rounded-xl"
                />
              </div>

              <h3 className="text-xl font-bold text-gray-900 mb-3">
                What Happens If a Gift Costs More Than £50?
              </h3>
              <p className="text-gray-700 leading-relaxed mb-4">
                If a gift exceeds £50, the entire value is normally taxable as a benefit, rather than just the amount above the limit.
              </p>
              <p className="text-gray-700 leading-relaxed mb-4">
                For example, if a company buys an employee a Christmas hamper costing £65, the full £65 is treated as a taxable benefit under the normal rules. The employer may need to report it through payroll or a P11D and pay Class 1A National Insurance, depending on how the benefit is handled.
              </p>
              <p className="text-gray-700 leading-relaxed">
                This is why checking the total cost before placing an order can help avoid unnecessary reporting and tax complications.
              </p>
            </section>

            {/* ── SECTION 3 ──────────────────────────────────────────── */}
            <section id="directors-300-limit" className="mb-12">
              <h2
                className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4"
                style={{ fontFamily: "'Georgia', serif" }}
              >
                The £300 Trivial Benefits Limit for Company Directors
              </h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                Directors of close companies have an additional annual limit to consider.
              </p>
              <p className="text-gray-700 leading-relaxed mb-4">
                A close company is generally a company controlled by five or fewer participators, or by any number of participators who are also directors. Many small owner-managed limited companies fall within this definition.
              </p>
              <p className="text-gray-700 leading-relaxed mb-4">
                A director of a close company can receive qualifying trivial benefits worth up to £300 in total during a tax year. The £50 limit still applies to each individual benefit.
              </p>
              <p className="text-gray-700 leading-relaxed mb-4">
                For example, a director could receive six separate qualifying benefits costing £50 each during the tax year. However, the total must not exceed £300.
              </p>
              <p className="text-gray-700 leading-relaxed mb-4">
                The £300 limit applies to qualifying trivial benefits provided to the director and certain members of their family or household. It does not mean that every Christmas gift worth £300 is automatically tax-free.
              </p>
              <p className="text-gray-700 leading-relaxed">
                If a director receives a £75 Christmas gift, it does not qualify for the trivial benefits exemption simply because the director has not used their full annual allowance.
              </p>
            </section>

            {/* ── SECTION 4 ──────────────────────────────────────────── */}
            <section id="client-gifts" className="mb-12">
              <h2
                className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4"
                style={{ fontFamily: "'Georgia', serif" }}
              >
                Can a Company Claim Christmas Gifts for Clients?
              </h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                Client gifts have different Corporation Tax rules. As a general rule, business gifts are not allowable deductions because HMRC treats them similarly to business entertainment.
              </p>
              <p className="text-gray-700 leading-relaxed mb-4">
                However, there is an exception for certain promotional gifts that carry a conspicuous advertisement for the business.
              </p>
              <p className="text-gray-700 leading-relaxed mb-4">
                To qualify, the gift must meet the following conditions:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-6">
                <li>It must display a clear advertisement for the company.</li>
                <li>The advertisement must appear on the gift itself, not just its packaging.</li>
                <li>It must not be food, drink, tobacco or a token or voucher exchangeable for goods.</li>
                <li>The cost of qualifying gifts to the same recipient must not exceed £50 during the company's accounting period.</li>
              </ul>

              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Examples of Client Gifts
              </h3>
              <p className="text-gray-700 leading-relaxed mb-4">
                Consider these examples:
              </p>

              <div className="overflow-x-auto mb-6">
                <table className="w-full border-collapse border border-gray-200 text-sm">
                  <thead>
                    <tr className="bg-gray-50">
                      <th className="border border-gray-200 px-4 py-3 text-left font-bold text-gray-900">
                        Client gift
                      </th>
                      <th className="border border-gray-200 px-4 py-3 text-left font-bold text-gray-900">
                        Corporation Tax treatment
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="border border-gray-200 px-4 py-3 font-medium text-gray-900">
                        Branded diary costing £25
                      </td>
                      <td className="border border-gray-200 px-4 py-3 text-gray-700">
                        May qualify if the company name is clearly displayed on the diary
                      </td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="border border-gray-200 px-4 py-3 font-medium text-gray-900">
                        Branded pen costing £5
                      </td>
                      <td className="border border-gray-200 px-4 py-3 text-gray-700">
                        May qualify if it carries a clear business advertisement
                      </td>
                    </tr>
                    <tr>
                      <td className="border border-gray-200 px-4 py-3 font-medium text-gray-900">
                        Christmas hamper costing £40
                      </td>
                      <td className="border border-gray-200 px-4 py-3 text-gray-700">
                        Generally not allowable as a business gift
                      </td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="border border-gray-200 px-4 py-3 font-medium text-gray-900">
                        Bottle of wine costing £30
                      </td>
                      <td className="border border-gray-200 px-4 py-3 text-gray-700">
                        Generally not allowable
                      </td>
                    </tr>
                    <tr>
                      <td className="border border-gray-200 px-4 py-3 font-medium text-gray-900">
                        Gift voucher worth £25
                      </td>
                      <td className="border border-gray-200 px-4 py-3 text-gray-700">
                        Generally not allowable
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <p className="text-gray-700 leading-relaxed mb-4">
                The £50 limit is not a general allowance for all client gifts. The promotional gift conditions must be met, and food, drink and vouchers are excluded from this particular Corporation Tax exception.
              </p>
              <p className="text-gray-700 leading-relaxed">
                For example, sending a £35 Christmas hamper to a client does not become an allowable Corporation Tax expense simply because it costs less than £50.
              </p>
            </section>

            {/* ── SECTION 5 ──────────────────────────────────────────── */}
            <section id="vat-on-gifts" className="mb-12">
              <h2
                className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4"
                style={{ fontFamily: "'Georgia', serif" }}
              >
                VAT on Christmas Gifts for Employees and Clients
              </h2>
              <p className="text-gray-700 leading-relaxed mb-6">
                VAT treatment is another area where companies need to be careful. The rules for gifts to clients are particularly important because a company may have to account for VAT when the value of gifts exceeds the permitted limit.
              </p>

              <h3 className="text-xl font-bold text-gray-900 mb-3">
                The £50 VAT Rule for Business Gifts
              </h3>
              <p className="text-gray-700 leading-relaxed mb-4">
                A VAT-registered company does not normally have to account for output VAT on business gifts provided to the same person where the total cost does not exceed £50, excluding VAT, over a 12-month period.
              </p>
              <p className="text-gray-700 leading-relaxed mb-4">
                If the total cost exceeds £50 and the company reclaimed input VAT when purchasing the gifts, it will generally have to account for output VAT on the total cost of the gifts, not just the amount above £50.
              </p>
              <p className="text-gray-700 leading-relaxed mb-4">
                For example, if a company gives a client gifts costing £35 and then another gift costing £25 within the same 12-month period, the total reaches £60. If input VAT was reclaimed, the company will generally need to account for output VAT on the gifts.
              </p>
              <p className="text-gray-700 leading-relaxed mb-6">
                This is a separate test from the Corporation Tax promotional gift limit. A gift may fail the Corporation Tax rules but still fall within the VAT gift exemption.
              </p>

              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Can a Company Reclaim VAT on Staff Gifts?
              </h3>
              <p className="text-gray-700 leading-relaxed mb-4">
                A VAT-registered business may generally reclaim VAT on purchases made for genuine business purposes, subject to the normal input tax rules and any specific restrictions.
              </p>
              <p className="text-gray-700 leading-relaxed mb-4">
                For staff gifts, the company should keep evidence of the business purpose and the items purchased. Gifts intended for personal use by directors or connected individuals can require a different assessment.
              </p>
              <p className="text-gray-700 leading-relaxed">
                If the company gives gifts to employees, it should also consider the employment tax rules. VAT treatment does not determine whether the gift qualifies as a tax-free trivial benefit.
              </p>
            </section>

            {/* ── SECTION 6 ──────────────────────────────────────────── */}
            <section id="cash-and-vouchers" className="mb-12">
              <h2
                className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4"
                style={{ fontFamily: "'Georgia', serif" }}
              >
                Christmas Gifts, Cash Bonuses and Gift Vouchers
              </h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                Not every Christmas present receives the same tax treatment. The form of the gift matters.
              </p>
              <p className="text-gray-700 leading-relaxed mb-4">
                A physical gift such as a hamper, flowers or a festive gift set may qualify for the trivial benefits exemption if it costs £50 or less and meets the other conditions.
              </p>
              <p className="text-gray-700 leading-relaxed mb-4">
                Cash gifts are treated differently. A Christmas cash payment is normally taxable as earnings and must be processed through payroll, with the appropriate Income Tax and National Insurance deductions.
              </p>
              <p className="text-gray-700 leading-relaxed mb-4">
                Cash vouchers are also excluded from the trivial benefits exemption. Non-cash vouchers may qualify if they meet the relevant conditions, including the £50 limit.
              </p>
              <p className="text-gray-700 leading-relaxed">
                Before purchasing gift cards or vouchers, check whether they can be exchanged for cash or only for specified goods or services. This distinction can affect the tax treatment.
              </p>
            </section>

            {/* ── SECTION 7 ──────────────────────────────────────────── */}
            <section id="records-to-keep" className="mb-12">
              <h2
                className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4"
                style={{ fontFamily: "'Georgia', serif" }}
              >
                What Records Should a Limited Company Keep?
              </h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                Keeping accurate records makes it easier to support the company's tax treatment and deal with any HMRC questions.
              </p>
              <p className="text-gray-700 leading-relaxed mb-4">
                For each Christmas gift purchase, keep:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-4">
                <li>The purchase receipt or supplier invoice.</li>
                <li>The date the gift was purchased and provided.</li>
                <li>The name or category of the recipient.</li>
                <li>The cost of each gift, including VAT where relevant.</li>
                <li>Details of any branding or advertising displayed on client gifts.</li>
                <li>Records of previous gifts where annual or 12-month limits apply.</li>
              </ul>
              <p className="text-gray-700 leading-relaxed mb-4">
                For directors of close companies, maintain a record of qualifying trivial benefits received during the tax year so the £300 limit can be monitored.
              </p>
              <p className="text-gray-700 leading-relaxed">
                Good records also help distinguish staff gifts from client entertaining and other business expenses.
              </p>
            </section>

            {/* ── SECTION 8 ──────────────────────────────────────────── */}
            <section id="checklist" className="mb-12">
              <h2
                className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4"
                style={{ fontFamily: "'Georgia', serif" }}
              >
                Christmas Gift Tax Checklist for Limited Companies
              </h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                Before buying Christmas presents for employees or clients, use this checklist:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-4">
                <li>Confirm whether the recipient is an employee, director, client or supplier.</li>
                <li>Check whether a staff gift costs £50 or less, including VAT.</li>
                <li>Make sure the gift is not cash or a cash voucher if relying on the trivial benefits exemption.</li>
                <li>Check the £300 annual limit for directors of close companies.</li>
                <li>Confirm that client promotional gifts meet the advertising requirements.</li>
                <li>Keep client promotional gifts within the £50 Corporation Tax limit per recipient during the accounting period.</li>
                <li>Review the separate £50 VAT limit for gifts to the same person over 12 months.</li>
                <li>Keep invoices and records of all gifts provided.</li>
              </ul>
              <p className="text-gray-700 leading-relaxed">
                Planning purchases in advance can help a company avoid unexpected tax charges and ensure that gifts are recorded correctly.
              </p>
            </section>

            {/* ── SECTION 9: FAQS ────────────────────────────────────── */}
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

            {/* ── SECTION 10: GET ADVICE ─────────────────────────────── */}
            <section id="get-advice" className="mb-12">
              <h2
                className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4"
                style={{ fontFamily: "'Georgia', serif" }}
              >
                Get Advice on Business Expenses and Tax Planning
              </h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                Christmas gifts can be a useful way to thank employees and maintain client relationships, but the tax rules are not the same for every recipient. Understanding the difference between staff gifts, promotional gifts and client entertainment can help your company avoid unnecessary tax charges.
              </p>
              <p className="text-gray-700 leading-relaxed mb-4">
                Henleaze Tax Consultancy supports contractors, freelancers, landlords and limited companies with Corporation Tax, bookkeeping, payroll, VAT returns and business tax advice.
              </p>
              <p className="text-gray-700 leading-relaxed">
                If you are unsure whether a Christmas gift qualifies as an allowable expense, our team can help you review the rules and record the cost correctly.
              </p>
            </section>

            {/* ── CTA BOX ────────────────────────────────────────────── */}
            <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl p-8 text-center text-white mb-12">
              <h3
                className="text-2xl font-bold mb-3"
                style={{ fontFamily: "'Georgia', serif" }}
              >
                Need Help With Business Expenses &amp; Tax Planning?
              </h3>
              <p className="text-gray-300 mb-6 max-w-xl mx-auto">
                Speak to our Bristol-based accountants for clear advice on trivial benefits, VAT on gifts, and Corporation Tax deductions.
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

export default ChristmasGiftsStaffAndClients;
