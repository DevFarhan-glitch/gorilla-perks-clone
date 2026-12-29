import { Suspense } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import CanonicalURL from "./components/SEO/CanonicalURL";
import ScrollToTop from "./components/ui/ScrollToTop";
import { lazyWithRetry } from "./utils/lazyWithRetry";

// ── Lazy-loaded pages with automatic retry & stale-chunk recovery ─────────
const Index = lazyWithRetry(() => import("./pages/Index"));
const About = lazyWithRetry(() => import("./pages/About"));
const PrivacyPolicy = lazyWithRetry(() => import("./pages/PrivacyPolicy"));
const Pricing = lazyWithRetry(() => import("./pages/Pricing"));
const Calculator = lazyWithRetry(() => import("./pages/Calculator"));
const Careers = lazyWithRetry(() => import("./pages/Careers"));
const Contact = lazyWithRetry(() => import("./pages/Contact"));
const Services = lazyWithRetry(() => import("./pages/Services"));
const Contractors = lazyWithRetry(() => import("./pages/services/Contractors"));
const SmallBusiness = lazyWithRetry(() => import("./pages/services/SmallBusiness"));
const Landlords = lazyWithRetry(() => import("./pages/services/Landlords"));
const TaxPlanning = lazyWithRetry(() => import("./pages/services/TaxPlanning"));
const PayrollHR = lazyWithRetry(() => import("./pages/services/PayrollHR"));
const VATBookkeeping = lazyWithRetry(() => import("./pages/services/VATBookkeeping"));
const CompanySecretarial = lazyWithRetry(() => import("./pages/services/CompanySecretarial"));
const RDClaims = lazyWithRetry(() => import("./pages/services/RDClaims"));
const PersonalTax = lazyWithRetry(() => import("./pages/services/PersonalTax"));
const OutsourcedAccounting = lazyWithRetry(() => import("./pages/services/OutsourcedAccounting"));
const IR35AccountingServices = lazyWithRetry(() => import("./pages/services/IR35AccountingServices"));
const Article = lazyWithRetry(() => import("./pages/Article"));
const Blog = lazyWithRetry(() => import("./pages/Blog"));
const ChristmasPartyTaxDeduction = lazyWithRetry(() => import("./pages/ChristmasPartyTaxDeduction"));
const SelfAssessmentDeadline2027 = lazyWithRetry(() => import("./pages/SelfAssessmentDeadline2027"));
const ChristmasGiftsStaffAndClients = lazyWithRetry(() => import("./pages/ChristmasGiftsStaffAndClients"));
const ChangingFromSoleTraderToLimitedCompany = lazyWithRetry(() => import("./pages/ChangingFromSoleTraderToLimitedCompany"));
const WhatIsAContractorAccountant = lazyWithRetry(() => import("./pages/WhatIsAContractorAccountant"));
const HowToChooseContractorAccountant = lazyWithRetry(() => import("./pages/HowToChooseContractorAccountant"));
const WhyContractorsNeedSpecialistAccountant = lazyWithRetry(() => import("./pages/WhyContractorsNeedSpecialistAccountant"));
const HowMuchDoesContractorAccountantCost = lazyWithRetry(() => import("./pages/HowMuchDoesContractorAccountantCost"));
const TopAccountingFirmsForContractors = lazyWithRetry(() => import("./pages/TopAccountingFirmsForContractors"));
const ContractorAccountantServices = lazyWithRetry(() => import("./pages/ContractorAccountantServices"));
const WhatIsIR35UK = lazyWithRetry(() => import("./pages/WhatIsIR35UK"));
const HowDoesIR35Work = lazyWithRetry(() => import("./pages/HowDoesIR35Work"));
const WhatAreIR35Rules = lazyWithRetry(() => import("./pages/WhatAreIR35Rules"));
const InsideVsOutsideIR35 = lazyWithRetry(() => import("./pages/InsideVsOutsideIR35"));
const WhatIsTaxPlanningUKGuide = lazyWithRetry(() => import("./pages/WhatIsTaxPlanningUKGuide"));
const TaxPlanningServicesExplained = lazyWithRetry(() => import("./pages/TaxPlanningServicesExplained"));
const DividendTaxRates2627 = lazyWithRetry(() => import("./pages/DividendTaxRates2627"));
const WhatIsSalaryCalculatorUK = lazyWithRetry(() => import("./pages/WhatIsSalaryCalculatorUK"));
const HowDoYouCalculateAnnualSalaryUK = lazyWithRetry(() => import("./pages/HowDoYouCalculateAnnualSalaryUK"));
const HowToCalculateMonthlySalaryInUK = lazyWithRetry(() => import("./pages/HowToCalculateMonthlySalaryInUK"));
const AccountantsInBirmingham = lazyWithRetry(() => import("./pages/AccountantsInBirmingham"));
const AccountancyFirmInManchester = lazyWithRetry(() => import("./pages/AccountancyFirmInManchester"));
const AccountantInLeeds = lazyWithRetry(() => import("./pages/AccountantInLeeds"));
const AccountantInLiverpool = lazyWithRetry(() => import("./pages/AccountantInLiverpool"));
const AccountantsInSheffield = lazyWithRetry(() => import("./pages/AccountantsInSheffield"));
const AccountantInNottingham = lazyWithRetry(() => import("./pages/AccountantInNottingham"));
const AccountantsInNewcastle = lazyWithRetry(() => import("./pages/AccountantsInNewcastle"));
const AccountantsInCoventry = lazyWithRetry(() => import("./pages/AccountantsInCoventry"));
const AccountantsInReading = lazyWithRetry(() => import("./pages/AccountantsInReading"));
const AccountantsInLeicester = lazyWithRetry(() => import("./pages/AccountantsInLeicester"));
const AccountantsInCardiff = lazyWithRetry(() => import("./pages/AccountantsInCardiff"));
const Top5AccountancyFirmsInBristol = lazyWithRetry(() => import("./pages/Top5AccountancyFirmsInBristol"));
const Top10AccountingFirmsUK = lazyWithRetry(() => import("./pages/Top10AccountingFirmsUK"));
const TaxAdvisoryFirmsBristol = lazyWithRetry(() => import("./pages/TaxAdvisoryFirmsBristol"));
const OutsourcingAccountingFirmsBristol = lazyWithRetry(() => import("./pages/OutsourcingAccountingFirmsBristol"));
const AccountantsInSouthampton = lazyWithRetry(() => import("./pages/AccountantsInSouthampton"));
const AccountantsInPortsmouth = lazyWithRetry(() => import("./pages/AccountantsInPortsmouth"));
const AccountantsInDerby = lazyWithRetry(() => import("./pages/AccountantsInDerby"));
const PayrollConsultingFirmsBristol = lazyWithRetry(() => import("./pages/PayrollConsultingFirmsBristol"));
const CompanySecretarialFirmsBristol = lazyWithRetry(() => import("./pages/CompanySecretarialFirmsBristol"));
const TaxPlanningLiverpool = lazyWithRetry(() => import("./pages/TaxPlanningLiverpool"));
const TaxPlanningManchester = lazyWithRetry(() => import("./pages/TaxPlanningManchester"));
const TaxPlanningSolihull = lazyWithRetry(() => import("./pages/TaxPlanningSolihull"));
const WhatIsOutsourcedAccountingUK = lazyWithRetry(() => import("./pages/WhatIsOutsourcedAccountingUK"));
const OutsourcedAccountingCostUK = lazyWithRetry(() => import("./pages/OutsourcedAccountingCostUK"));
const BenefitsOutsourcingAccountingBristol = lazyWithRetry(() => import("./pages/BenefitsOutsourcingAccountingBristol"));
const AccountantsInEdinburgh = lazyWithRetry(() => import("./pages/AccountantsInEdinburgh"));
const OutsourcedVsInHouseAccounting = lazyWithRetry(() => import("./pages/OutsourcedVsInHouseAccounting"));
const AccountantsInBradford = lazyWithRetry(() => import("./pages/AccountantsInBradford"));
const AccountantsInBelfast = lazyWithRetry(() => import("./pages/AccountantsInBelfast"));
const AccountantsInBallymena = lazyWithRetry(() => import("./pages/AccountantsInBallymena"));
const AccountantsInMagherafelt = lazyWithRetry(() => import("./pages/AccountantsInMagherafelt"));
const PayrollConsultingVsOutsourcedPayroll = lazyWithRetry(() => import("./pages/PayrollConsultingVsOutsourcedPayroll"));
const CommonPayrollProblems = lazyWithRetry(() => import("./pages/CommonPayrollProblems"));
const WhatDoPayrollServicesInclude = lazyWithRetry(() => import("./pages/WhatDoPayrollServicesInclude"));
const WhatIsACompanySecretaryUK = lazyWithRetry(() => import("./pages/WhatIsACompanySecretaryUK"));
const Top10AccountingFirmsInBirmingham = lazyWithRetry(() => import("./pages/Top10AccountingFirmsInBirmingham"));
const HmrcMileageRates2627 = lazyWithRetry(() => import("./pages/HmrcMileageRates2627"));
const DoSmallCompaniesNeedACompanySecretary = lazyWithRetry(() => import("./pages/DoSmallCompaniesNeedACompanySecretary"));
const AccountancyInNorwich = lazyWithRetry(() => import("./pages/AccountancyInNorwich"));
const AccountantsInYorkUK = lazyWithRetry(() => import("./pages/AccountantsInYorkUK"));
const CompanySecretaryVsSecretarialService = lazyWithRetry(() => import("./pages/CompanySecretaryVsSecretarialService"));
const CompanySecretaryCostUk = lazyWithRetry(() => import("./pages/CompanySecretaryCostUk"));
const ResponsibilitiesOfACompanyDirectorUK = lazyWithRetry(() => import("./pages/ResponsibilitiesOfACompanyDirectorUK"));
const AccountantsInSwindon = lazyWithRetry(() => import("./pages/AccountantsInSwindon"));
const AccountantsInOxford = lazyWithRetry(() => import("./pages/AccountantsInOxford"));
const AccountantsInStokeOnTrent = lazyWithRetry(() => import("./pages/AccountantsInStokeOnTrent"));
const AccountingFirmsInSouthampton = lazyWithRetry(() => import("./pages/AccountingFirmsInSouthampton"));
const AccountingFirmsInDerby = lazyWithRetry(() => import("./pages/AccountingFirmsInDerby"));
const AccountantInWolverhampton = lazyWithRetry(() => import("./pages/AccountantInWolverhampton"));
const AccountingFirmsInManchester = lazyWithRetry(() => import("./pages/AccountingFirmsInManchester"));
const AccountancyFirmsInCardiff = lazyWithRetry(() => import("./pages/AccountancyFirmsInCardiff"));
const Top10AccountancyFirmsInLeicester = lazyWithRetry(() => import("./pages/Top10AccountancyFirmsInLeicester"));
const LimitedCompanyVsSoleTrader = lazyWithRetry(() => import("./pages/LimitedCompanyVsSoleTrader"));
const SalaryVsDividendsUK = lazyWithRetry(() => import("./pages/SalaryVsDividendsUK"));
const AccountancyFirmsInBallymena = lazyWithRetry(() => import("./pages/AccountancyFirmsInBallymena"));
const AccountingFirmsInNorwich = lazyWithRetry(() => import("./pages/AccountingFirmsInNorwich"));
const AccountingFirmsInNewcastle = lazyWithRetry(() => import("./pages/AccountingFirmsInNewcastle"));

export const AppRoutesLazy = () => (
  <>
    <CanonicalURL />
    <ScrollToTop />
    <Suspense fallback={null}>
      <Routes>
        <Route path="/" element={<Index />} />
        <Route path="/about" element={<About />} />
        <Route path="/about/" element={<About />} />
        <Route path="/pricing" element={<Pricing />} />
        <Route path="/pricing/" element={<Pricing />} />
        <Route path="/calculator" element={<Calculator />} />
        <Route path="/calculator/" element={<Calculator />} />
        <Route path="/tax-calculator" element={<Navigate to="/calculator" replace />} />
        <Route path="/tax-calculator/" element={<Navigate to="/calculator" replace />} />
        <Route path="/careers" element={<Careers />} />
        <Route path="/careers/" element={<Careers />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/contact/" element={<Contact />} />
        <Route path="/services" element={<Services />} />
        <Route path="/services/" element={<Services />} />
        <Route path="/services/contractor-accountants" element={<Contractors />} />
        <Route path="/services/contractor-accountants/" element={<Contractors />} />
        <Route path="/services/small-business-accountants" element={<SmallBusiness />} />
        <Route path="/services/small-business-accountants/" element={<SmallBusiness />} />
        <Route path="/services/landlord-accountants" element={<Landlords />} />
        <Route path="/services/landlord-accountants/" element={<Landlords />} />
        <Route path="/services/tax-planning" element={<TaxPlanning />} />
        <Route path="/services/tax-planning/" element={<TaxPlanning />} />
        <Route path="/services/payroll-and-hr-services" element={<PayrollHR />} />
        <Route path="/services/payroll-and-hr-services/" element={<PayrollHR />} />
        <Route path="/services/vat-and-bookkeeping-accounting-services" element={<VATBookkeeping />} />
        <Route path="/services/vat-and-bookkeeping-accounting-services/" element={<VATBookkeeping />} />
        <Route path="/services/company-secretarial-services" element={<CompanySecretarial />} />
        <Route path="/services/company-secretarial-services/" element={<CompanySecretarial />} />
        <Route path="/services/rd-tax-credit-claim" element={<RDClaims />} />
        <Route path="/services/rd-tax-credit-claim/" element={<RDClaims />} />
        <Route path="/services/personal-tax-and-self-assessment-service" element={<PersonalTax />} />
        <Route path="/services/personal-tax-and-self-assessment-service/" element={<PersonalTax />} />
        <Route path="/services/outsourced-accounting-services" element={<OutsourcedAccounting />} />
        <Route path="/services/outsourced-accounting-services/" element={<OutsourcedAccounting />} />
        <Route path="/ir35-accounting-services" element={<IR35AccountingServices />} />
        <Route path="/ir35-accounting-services/" element={<IR35AccountingServices />} />
        <Route path="/blog/:id" element={<Article />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/blog/" element={<Blog />} />
        <Route path="/can-your-limited-company-claim-the-christmas-party-as-a-tax-deduction" element={<ChristmasPartyTaxDeduction />} />
        <Route path="/can-your-limited-company-claim-the-christmas-party-as-a-tax-deduction/" element={<ChristmasPartyTaxDeduction />} />
        <Route path="/self-assessment-deadline-31-january-2027" element={<SelfAssessmentDeadline2027 />} />
        <Route path="/self-assessment-deadline-31-january-2027/" element={<SelfAssessmentDeadline2027 />} />
        <Route path="/christmas-gifts-for-staff-and-clients" element={<ChristmasGiftsStaffAndClients />} />
        <Route path="/christmas-gifts-for-staff-and-clients/" element={<ChristmasGiftsStaffAndClients />} />
        <Route path="/changing-from-sole-trader-to-limited-company" element={<ChangingFromSoleTraderToLimitedCompany />} />
        <Route path="/changing-from-sole-trader-to-limited-company/" element={<ChangingFromSoleTraderToLimitedCompany />} />
        <Route path="/what-is-a-contractor-accountant" element={<WhatIsAContractorAccountant />} />
        <Route path="/what-is-a-contractor-accountant/" element={<WhatIsAContractorAccountant />} />
        <Route path="/how-to-choose-contractor-accountant" element={<HowToChooseContractorAccountant />} />
        <Route path="/how-to-choose-contractor-accountant/" element={<HowToChooseContractorAccountant />} />
        <Route path="/why-contractors-need-specialist-accountant" element={<WhyContractorsNeedSpecialistAccountant />} />
        <Route path="/why-contractors-need-specialist-accountant/" element={<WhyContractorsNeedSpecialistAccountant />} />
        <Route path="/how-much-does-a-contractor-accountant-cost-in-the-uk" element={<HowMuchDoesContractorAccountantCost />} />
        <Route path="/how-much-does-a-contractor-accountant-cost-in-the-uk/" element={<HowMuchDoesContractorAccountantCost />} />
        <Route path="/top-accounting-firms-for-contractors-uk" element={<TopAccountingFirmsForContractors />} />
        <Route path="/top-accounting-firms-for-contractors-uk/" element={<TopAccountingFirmsForContractors />} />
        <Route path="/whats-included-in-contractor-accounting" element={<ContractorAccountantServices />} />
        <Route path="/whats-included-in-contractor-accounting/" element={<ContractorAccountantServices />} />
        <Route path="/what-is-ir35-uk" element={<WhatIsIR35UK />} />
        <Route path="/what-is-ir35-uk/" element={<WhatIsIR35UK />} />
        <Route path="/how-does-ir35-work-in-the-uk" element={<HowDoesIR35Work />} />
        <Route path="/how-does-ir35-work-in-the-uk/" element={<HowDoesIR35Work />} />
        <Route path="/what-are-ir35-rules" element={<WhatAreIR35Rules />} />
        <Route path="/what-are-ir35-rules/" element={<WhatAreIR35Rules />} />
        <Route path="/inside-vs-outside-ir35" element={<InsideVsOutsideIR35 />} />
        <Route path="/inside-vs-outside-ir35/" element={<InsideVsOutsideIR35 />} />
        <Route path="/what-is-tax-planning-uk-guide" element={<WhatIsTaxPlanningUKGuide />} />
        <Route path="/what-is-tax-planning-uk-guide/" element={<WhatIsTaxPlanningUKGuide />} />
        <Route path="/tax-planning-services-explained" element={<TaxPlanningServicesExplained />} />
        <Route path="/tax-planning-services-explained/" element={<TaxPlanningServicesExplained />} />
        <Route path="/dividend-tax-rates-2026-27" element={<DividendTaxRates2627 />} />
        <Route path="/dividend-tax-rates-2026-27/" element={<DividendTaxRates2627 />} />
        <Route path="/what-is-salary-calculator-uk" element={<WhatIsSalaryCalculatorUK />} />
        <Route path="/what-is-salary-calculator-uk/" element={<WhatIsSalaryCalculatorUK />} />
        <Route path="/how-do-you-calculate-your-annual-salary-in-uk" element={<HowDoYouCalculateAnnualSalaryUK />} />
        <Route path="/how-do-you-calculate-your-annual-salary-in-uk/" element={<HowDoYouCalculateAnnualSalaryUK />} />
        <Route path="/how-to-calculate-monthly-salary-in-uk" element={<HowToCalculateMonthlySalaryInUK />} />
        <Route path="/how-to-calculate-monthly-salary-in-uk/" element={<HowToCalculateMonthlySalaryInUK />} />
        <Route path="/accountants-in-birmingham-uk" element={<AccountantsInBirmingham />} />
        <Route path="/accountants-in-birmingham-uk/" element={<AccountantsInBirmingham />} />
        <Route path="/accountancy-firm-in-manchester" element={<AccountancyFirmInManchester />} />
        <Route path="/accountancy-firm-in-manchester/" element={<AccountancyFirmInManchester />} />
        <Route path="/accountant-in-leeds" element={<AccountantInLeeds />} />
        <Route path="/accountant-in-leeds/" element={<AccountantInLeeds />} />
        <Route path="/accountant-in-liverpool" element={<AccountantInLiverpool />} />
        <Route path="/accountant-in-liverpool/" element={<AccountantInLiverpool />} />
        <Route path="/accountants-in-sheffield" element={<AccountantsInSheffield />} />
        <Route path="/accountants-in-sheffield/" element={<AccountantsInSheffield />} />
        <Route path="/accountant-in-nottingham" element={<AccountantInNottingham />} />
        <Route path="/accountant-in-nottingham/" element={<AccountantInNottingham />} />
        <Route path="/accountants-in-newcastle" element={<AccountantsInNewcastle />} />
        <Route path="/accountants-in-newcastle/" element={<AccountantsInNewcastle />} />
        <Route path="/accountants-in-coventry" element={<AccountantsInCoventry />} />
        <Route path="/accountants-in-coventry/" element={<AccountantsInCoventry />} />
        <Route path="/accountants-in-reading" element={<AccountantsInReading />} />
        <Route path="/accountants-in-reading/" element={<AccountantsInReading />} />
        <Route path="/accountants-in-leicester" element={<AccountantsInLeicester />} />
        <Route path="/accountants-in-leicester/" element={<AccountantsInLeicester />} />
        <Route path="/accountants-in-cardiff" element={<AccountantsInCardiff />} />
        <Route path="/accountants-in-cardiff/" element={<AccountantsInCardiff />} />
        <Route path="/top-5-accountancy-firms-in-bristol" element={<Top5AccountancyFirmsInBristol />} />
        <Route path="/top-5-accountancy-firms-in-bristol/" element={<Top5AccountancyFirmsInBristol />} />
        <Route path="/top-10-accounting-firms-uk" element={<Top10AccountingFirmsUK />} />
        <Route path="/top-10-accounting-firms-uk/" element={<Top10AccountingFirmsUK />} />
        <Route path="/tax-advisory-firms-bristol" element={<TaxAdvisoryFirmsBristol />} />
        <Route path="/tax-advisory-firms-bristol/" element={<TaxAdvisoryFirmsBristol />} />
        <Route path="/outsourcing-accounting-firms-in-bristol" element={<OutsourcingAccountingFirmsBristol />} />
        <Route path="/outsourcing-accounting-firms-in-bristol/" element={<OutsourcingAccountingFirmsBristol />} />
        <Route path="/payroll-consulting-firms-in-bristol" element={<PayrollConsultingFirmsBristol />} />
        <Route path="/payroll-consulting-firms-in-bristol/" element={<PayrollConsultingFirmsBristol />} />
        <Route path="/best-accountants-in-southampton" element={<AccountantsInSouthampton />} />
        <Route path="/best-accountants-in-southampton/" element={<AccountantsInSouthampton />} />
        <Route path="/accountants-in-portsmouth" element={<AccountantsInPortsmouth />} />
        <Route path="/accountants-in-portsmouth/" element={<AccountantsInPortsmouth />} />
        <Route path="/affordable-accountants-in-derby" element={<AccountantsInDerby />} />
        <Route path="/affordable-accountants-in-derby/" element={<AccountantsInDerby />} />
        <Route path="/company-secretarial-firms-in-bristol" element={<CompanySecretarialFirmsBristol />} />
        <Route path="/company-secretarial-firms-in-bristol/" element={<CompanySecretarialFirmsBristol />} />
        <Route path="/tax-planning-liverpool" element={<TaxPlanningLiverpool />} />
        <Route path="/tax-planning-liverpool/" element={<TaxPlanningLiverpool />} />
        <Route path="/tax-planning-manchester" element={<TaxPlanningManchester />} />
        <Route path="/tax-planning-manchester/" element={<TaxPlanningManchester />} />
        <Route path="/tax-planning-solihull" element={<TaxPlanningSolihull />} />
        <Route path="/tax-planning-solihull/" element={<TaxPlanningSolihull />} />
        <Route path="/what-is-outsourced-accounting-uk" element={<WhatIsOutsourcedAccountingUK />} />
        <Route path="/what-is-outsourced-accounting-uk/" element={<WhatIsOutsourcedAccountingUK />} />
        <Route path="/outsourced-accounting-cost-uk" element={<OutsourcedAccountingCostUK />} />
        <Route path="/outsourced-accounting-cost-uk/" element={<OutsourcedAccountingCostUK />} />
        <Route path="/benefits-outsourcing-accounting-bristol" element={<BenefitsOutsourcingAccountingBristol />} />
        <Route path="/benefits-outsourcing-accounting-bristol/" element={<BenefitsOutsourcingAccountingBristol />} />
        <Route path="/accountants-in-edinburgh" element={<AccountantsInEdinburgh />} />
        <Route path="/accountants-in-edinburgh/" element={<AccountantsInEdinburgh />} />
        <Route path="/outsourced-vs-in-house-accounting" element={<OutsourcedVsInHouseAccounting />} />
        <Route path="/outsourced-vs-in-house-accounting/" element={<OutsourcedVsInHouseAccounting />} />
        <Route path="/accountants-in-bradford" element={<AccountantsInBradford />} />
        <Route path="/accountants-in-bradford/" element={<AccountantsInBradford />} />
        <Route path="/accountants-in-belfast" element={<AccountantsInBelfast />} />
        <Route path="/accountants-in-belfast/" element={<AccountantsInBelfast />} />
        <Route path="/accountants-in-ballymena" element={<AccountantsInBallymena />} />
        <Route path="/accountants-in-ballymena/" element={<AccountantsInBallymena />} />
        <Route path="/accountants-in-magherafelt" element={<AccountantsInMagherafelt />} />
        <Route path="/accountants-in-magherafelt/" element={<AccountantsInMagherafelt />} />
        <Route path="/payroll-consulting-vs-outsourced-payroll" element={<PayrollConsultingVsOutsourcedPayroll />} />
        <Route path="/payroll-consulting-vs-outsourced-payroll/" element={<PayrollConsultingVsOutsourcedPayroll />} />
        <Route path="/common-payroll-problems" element={<CommonPayrollProblems />} />
        <Route path="/common-payroll-problems/" element={<CommonPayrollProblems />} />
        <Route path="/what-do-payroll-services-include" element={<WhatDoPayrollServicesInclude />} />
        <Route path="/what-do-payroll-services-include/" element={<WhatDoPayrollServicesInclude />} />
        <Route path="/what-is-a-company-secretary-uk" element={<WhatIsACompanySecretaryUK />} />
        <Route path="/what-is-a-company-secretary-uk/" element={<WhatIsACompanySecretaryUK />} />
        <Route path="/top-10-accounting-firms-in-birmingham" element={<Top10AccountingFirmsInBirmingham />} />
        <Route path="/top-10-accounting-firms-in-birmingham/" element={<Top10AccountingFirmsInBirmingham />} />
        <Route path="/hmrc-mileage-rates-2026-27" element={<HmrcMileageRates2627 />} />
        <Route path="/hmrc-mileage-rates-2026-27/" element={<HmrcMileageRates2627 />} />
        <Route path="/do-small-companies-need-a-company-secretary" element={<DoSmallCompaniesNeedACompanySecretary />} />
        <Route path="/do-small-companies-need-a-company-secretary/" element={<DoSmallCompaniesNeedACompanySecretary />} />
        <Route path="/accountancy-in-norwich" element={<AccountancyInNorwich />} />
        <Route path="/accountancy-in-norwich/" element={<AccountancyInNorwich />} />
        <Route path="/accountants-in-york-uk" element={<AccountantsInYorkUK />} />
        <Route path="/accountants-in-york-uk/" element={<AccountantsInYorkUK />} />
        <Route path="/company-secretary-vs-company-secretarial-service" element={<CompanySecretaryVsSecretarialService />} />
        <Route path="/company-secretary-vs-company-secretarial-service/" element={<CompanySecretaryVsSecretarialService />} />
        <Route path="/company-secretary-cost-uk" element={<CompanySecretaryCostUk />} />
        <Route path="/company-secretary-cost-uk/" element={<CompanySecretaryCostUk />} />
        <Route path="/responsibilities-of-a-company-director-uk" element={<ResponsibilitiesOfACompanyDirectorUK />} />
        <Route path="/responsibilities-of-a-company-director-uk/" element={<ResponsibilitiesOfACompanyDirectorUK />} />
        <Route path="/accountants-in-swindon" element={<AccountantsInSwindon />} />
        <Route path="/accountants-in-swindon/" element={<AccountantsInSwindon />} />
        <Route path="/accountants-in-oxford" element={<AccountantsInOxford />} />
        <Route path="/accountants-in-oxford/" element={<AccountantsInOxford />} />
        <Route path="/accountants-in-stoke-on-trent" element={<AccountantsInStokeOnTrent />} />
        <Route path="/accountants-in-stoke-on-trent/" element={<AccountantsInStokeOnTrent />} />
        <Route path="/accounting-firms-in-southampton" element={<AccountingFirmsInSouthampton />} />
        <Route path="/accounting-firms-in-southampton/" element={<AccountingFirmsInSouthampton />} />
        <Route path="/accounting-firms-in-derby" element={<AccountingFirmsInDerby />} />
        <Route path="/accounting-firms-in-derby/" element={<AccountingFirmsInDerby />} />
        <Route path="/accountant-in-wolverhampton" element={<AccountantInWolverhampton />} />
        <Route path="/accountant-in-wolverhampton/" element={<AccountantInWolverhampton />} />
        <Route path="/accounting-firms-in-manchester-8-firms-for-businesses-and-contractors" element={<AccountingFirmsInManchester />} />
        <Route path="/accounting-firms-in-manchester-8-firms-for-businesses-and-contractors/" element={<AccountingFirmsInManchester />} />
        <Route path="/accountancy-firms-in-cardiff" element={<AccountancyFirmsInCardiff />} />
        <Route path="/accountancy-firms-in-cardiff/" element={<AccountancyFirmsInCardiff />} />
        <Route path="/top-10-accountancy-firms-in-leicester" element={<Top10AccountancyFirmsInLeicester />} />
        <Route path="/top-10-accountancy-firms-in-leicester/" element={<Top10AccountancyFirmsInLeicester />} />
        <Route path="/limited-company-vs-sole-trader" element={<LimitedCompanyVsSoleTrader />} />
        <Route path="/limited-company-vs-sole-trader/" element={<LimitedCompanyVsSoleTrader />} />
        <Route path="/salary-vs-dividends-uk" element={<SalaryVsDividendsUK />} />
        <Route path="/salary-vs-dividends-uk/" element={<SalaryVsDividendsUK />} />
        <Route path="/accountancy-firms-in-ballymena" element={<AccountancyFirmsInBallymena />} />
        <Route path="/accountancy-firms-in-ballymena/" element={<AccountancyFirmsInBallymena />} />
        <Route path="/accounting-firms-in-norwich" element={<AccountingFirmsInNorwich />} />
        <Route path="/accounting-firms-in-norwich/" element={<AccountingFirmsInNorwich />} />
        <Route path="/accounting-firms-in-newcastle" element={<AccountingFirmsInNewcastle />} />
        <Route path="/accounting-firms-in-newcastle/" element={<AccountingFirmsInNewcastle />} />
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        <Route path="/privacy-policy/" element={<PrivacyPolicy />} />
        {/* ── 301-EQUIVALENT CLIENT-SIDE REDIRECTS ────────────────── */}
        <Route path="/services/contractor" element={<Navigate to="/services/contractor-accountants" replace />} />
        <Route path="/services/contractors" element={<Navigate to="/services" replace />} />
        <Route path="/services/contractors/" element={<Navigate to="/services" replace />} />
        <Route path="/services/small-business" element={<Navigate to="/services/small-business-accountants" replace />} />
        <Route path="/services/landlord" element={<Navigate to="/services/landlord-accountants" replace />} />
        <Route path="/services/tax-planning-and-advice" element={<Navigate to="/services/tax-planning" replace />} />
        <Route path="/services/payroll" element={<Navigate to="/services/payroll-and-hr-services" replace />} />
        <Route path="/services/payroll-hr" element={<Navigate to="/services/payroll-and-hr-services" replace />} />
        <Route path="/services/vat-bookkeeping" element={<Navigate to="/services/vat-and-bookkeeping-accounting-services" replace />} />
        <Route path="/services/vat-and-bookkeeping" element={<Navigate to="/services/vat-and-bookkeeping-accounting-services" replace />} />
        <Route path="/services/bookkeeping" element={<Navigate to="/services/vat-and-bookkeeping-accounting-services" replace />} />
        <Route path="/services/company-secretarial" element={<Navigate to="/services/company-secretarial-services" replace />} />
        <Route path="/services/rd-tax-credits" element={<Navigate to="/services/rd-tax-credit-claim" replace />} />
        <Route path="/services/personal-tax" element={<Navigate to="/services/personal-tax-and-self-assessment-service" replace />} />
        <Route path="/services/self-assessment" element={<Navigate to="/services/personal-tax-and-self-assessment-service" replace />} />
        <Route path="/services/outsourced-accounting" element={<Navigate to="/services/outsourced-accounting-services" replace />} />
        <Route path="/what-is-contractor-accountant" element={<Navigate to="/what-is-a-contractor-accountant" replace />} />
        <Route path="/how-to-choose-a-contractor-accountant" element={<Navigate to="/how-to-choose-contractor-accountant" replace />} />
        <Route path="/why-contractors-need-specialist" element={<Navigate to="/why-contractors-need-specialist-accountant" replace />} />
        <Route path="/contractor-accountant-fees" element={<Navigate to="/how-much-does-a-contractor-accountant-cost-in-the-uk" replace />} />
        <Route path="/contractor-accountant-cost" element={<Navigate to="/how-much-does-a-contractor-accountant-cost-in-the-uk" replace />} />
        <Route path="/top-accounting-firms-contractors" element={<Navigate to="/top-accounting-firms-for-contractors-uk" replace />} />
        <Route path="/contractor-accounting-services" element={<Navigate to="/whats-included-in-contractor-accounting" replace />} />
        <Route path="/contractor-accountant-services-in-the-uk" element={<Navigate to="/whats-included-in-contractor-accounting" replace />} />
        <Route path="/contractor-accountant-services-in-the-uk/" element={<Navigate to="/whats-included-in-contractor-accounting" replace />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Suspense>
  </>
);
