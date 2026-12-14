import React from "react";
import { Link } from "react-router-dom";
import { MapPin, ArrowRight, Building2 } from "lucide-react";

export interface CityFirmGuide {
  city: string;
  title: string;
  path: string;
  meta: string;
}

export const CITY_FIRM_GUIDES: CityFirmGuide[] = [
  {
    city: "Southampton",
    title: "Accounting Firms in Southampton: 6 Options for Businesses and Individuals",
    path: "/accounting-firms-in-southampton",
    meta: "6 Firms Compared",
  },
  {
    city: "Manchester",
    title: "Accounting Firms in Manchester: 8 Firms for Businesses and Contractors",
    path: "/accounting-firms-in-manchester-8-firms-for-businesses-and-contractors",
    meta: "8 Firms Compared",
  },
  {
    city: "Cardiff",
    title: "Accountancy Firms in Cardiff: 10 Firms and Their Services",
    path: "/accountancy-firms-in-cardiff",
    meta: "10 Firms Compared",
  },
  {
    city: "Leicester",
    title: "Accountancy Firms in Leicester: 10 Options Worth Comparing",
    path: "/top-10-accountancy-firms-in-leicester",
    meta: "10 Firms Compared",
  },
  {
    city: "Ballymena",
    title: "Accountancy Firms in Ballymena: Local Accountants and Services Compared",
    path: "/accountancy-firms-in-ballymena",
    meta: "5 Firms Compared",
  },
  {
    city: "Norwich",
    title: "Accounting Firms in Norwich: 7 Firms for Individuals and Businesses",
    path: "/accounting-firms-in-norwich",
    meta: "7 Firms Compared",
  },
  {
    city: "Newcastle",
    title: "Accounting Firms in Newcastle: 7 Firms Compared by Services",
    path: "/accounting-firms-in-newcastle",
    meta: "7 Firms Compared",
  },
];

interface CompareAccountingFirmsSectionProps {
  currentCity?: string;
  className?: string;
}

const CompareAccountingFirmsSection: React.FC<CompareAccountingFirmsSectionProps> = ({
  currentCity = "Derby",
  className = "bg-white",
}) => {
  return (
    <section
      className={`py-20 border-t border-slate-100 relative overflow-hidden ${className}`}
    >
      {/* Subtle decorative radial glow */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-gold/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-navy/5 rounded-full blur-3xl pointer-events-none" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-widest text-gold bg-gold/10 px-3.5 py-1.5 rounded-full mb-3 border border-gold/25">
            <Building2 className="w-3.5 h-3.5 text-gold" />
            UK City Guides
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-navy tracking-tight">
            Compare Accounting Firms in Other UK Cities
          </h2>
          <div className="w-20 h-1 bg-gold mx-auto mt-4 rounded-full" />
          <p className="mt-4 text-slate-600 text-base sm:text-lg leading-relaxed">
            If you're exploring accountancy services beyond {currentCity}, our
            guides to accounting firms in other UK locations can help you compare
            firms, services and options for businesses and individuals.
          </p>
        </div>

        {/* Centered Responsive Cards Grid */}
        <div className="flex flex-wrap justify-center gap-5">
          {CITY_FIRM_GUIDES.map((guide) => {
            const isCurrentCity =
              guide.city.toLowerCase() === currentCity.toLowerCase();

            return (
              <Link
                key={guide.path}
                to={guide.path}
                className="group relative overflow-hidden w-full md:w-[calc(50%-0.625rem)] lg:w-[calc(33.333%-0.85rem)] bg-gradient-to-br from-navy via-slate-900 to-blue-950 rounded-2xl border border-blue-400/25 hover:border-gold/75 p-6 shadow-lg hover:shadow-[0_14px_36px_rgba(202,169,87,0.22)] hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
              >
                <div className="absolute -top-10 -right-10 w-28 h-28 bg-blue-500/15 rounded-full blur-2xl group-hover:bg-gold/20 transition-colors duration-300 pointer-events-none" />

                <div className="relative z-10">
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1 rounded-full bg-white/10 text-gold border border-gold/30 group-hover:bg-gold/20 transition-colors">
                      <MapPin className="w-3.5 h-3.5 text-gold" />
                      {guide.city}
                    </span>
                    {isCurrentCity && (
                      <span className="text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-gold text-navy shadow-sm">
                        Local Firms
                      </span>
                    )}
                  </div>

                  <h3 className="font-display font-bold text-white text-base sm:text-lg leading-snug group-hover:text-gold transition-colors">
                    {guide.title}
                  </h3>
                </div>

                <div className="relative z-10 pt-4 mt-5 border-t border-white/15 flex items-center justify-between text-xs font-semibold">
                  <span className="text-blue-200/90">{guide.meta}</span>
                  <span className="inline-flex items-center gap-1 text-gold group-hover:text-gold-light transition-colors">
                    Compare Guide
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default CompareAccountingFirmsSection;
