import React from 'react';
import { Github } from 'lucide-react';
import SectionHeader from './SectionHeader';

interface Project {
  title: string;
  subtitle: string;
  description: string;
  tech: string[];
  highlights: string[];
  github: string;
}

const projects: Project[] = [
  {
    title: "GiftWise — Customer Retention & RFM Analysis",
    subtitle: "Excel · SQL · Python · Power BI",
    description:
      "End-to-end analysis of a UK online retailer. Cleaned 1.07 M raw rows into 779 K records covering 5,881 customers, 41 countries and £17.4 M revenue.",
    tech: ["Excel", "SQL", "Python", "Power BI"],
    highlights: [
      "Champions (22% of customers) generated 68% of revenue",
      "Flagged 51% of customers as churned using a 90-day rule",
      "Identified 821 At Risk customers with £1.6 M historical revenue",
      "Interactive Power BI dashboard with KPI cards, trend charts, slicers and bookmarks",
    ],
    github: "https://github.com/anshumann303/Giftwise-Customer-Retention-RFM-Segmentation",
  },
  {
    title: "Corporate Banking Profitability & Risk Dashboard",
    subtitle: "Advanced Excel · Power BI · DAX",
    description:
      "Simulated banking dataset — 2,880 monthly records, 120 clients, 240 facilities — modelled as a star schema with 35+ DAX measures and a calculation group.",
    tech: ["Advanced Excel", "Power BI", "DAX"],
    highlights: [
      "Metrics: Net Interest Margin, Cost of Funds, Net Profit",
      "Three-page report: profitability waterfall, 30+ and 90+ DPD exposure, facility and client views",
    ],
    github:
      "https://github.com/anshumann303/Corporate-Banking-Profitability-and-Risk-Dashboard",
  },
  {
    title: "Zomato Restaurant Ratings — EDA",
    subtitle: "Python · Pandas · Seaborn · Statsmodels",
    description:
      "Exploratory analysis of 148 Bangalore listings. Found three cross-category duplicates missed by row-level checks; measured the online-ordering rating gap before and after controlling for vote count.",
    tech: ["Python", "Pandas", "Seaborn", "Statsmodels"],
    highlights: [
      "Online-ordering rating gap fell from +0.36 to +0.11 after controlling for votes (not significant)",
      "Recommendations on onboarding, rating reliability and visibility of lesser-known restaurants",
    ],
    github: "https://github.com/anshumann303/Zomato-EDA-Analysis",
  },
];

export const ProjectsScreen = () => {
  return (
    <div className="relative z-10 w-full max-w-3xl mx-auto px-4 sm:px-6">
      <div className="rounded-2xl bg-zinc-950 border border-white/[0.06] px-5 py-6 sm:px-7 sm:py-7">
        <SectionHeader title="Featured Projects" />

        <div className="space-y-4">
          {projects.map((project, i) => (
            <div
              key={i}
              className="group flex flex-col p-5 rounded-xl bg-zinc-900 border border-zinc-800 hover:border-zinc-700 transition-all"
            >
              <div className="flex items-start justify-between">
                <div className="flex-1 pr-4">
                  <h3 className="text-sm font-semibold text-white group-hover:text-zinc-200 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-xs text-zinc-500 mt-0.5">{project.subtitle}</p>
                </div>
              </div>

              <p className="mt-3 text-xs text-zinc-400 leading-relaxed">{project.description}</p>

              <ul className="mt-3 space-y-1">
                {project.highlights.map((h, j) => (
                  <li key={j} className="text-[11px] text-zinc-500 flex gap-1.5">
                    <span className="text-emerald-500 flex-shrink-0">•</span>
                    <span>{h}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-4 flex flex-wrap gap-2">
                {project.tech.map((t, idx) => (
                  <span
                    key={idx}
                    className="px-2 py-0.5 rounded-full bg-zinc-950 border border-zinc-800 text-[10px] font-medium text-zinc-400"
                  >
                    {t}
                  </span>
                ))}
              </div>

              <div className="mt-5 flex gap-3">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-300 hover:text-white text-[11px] font-medium transition-colors border border-zinc-700"
                >
                  <Github className="w-3.5 h-3.5" />
                  GitHub Source
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProjectsScreen;
