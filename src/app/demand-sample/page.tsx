"use client";
import Header from "@/components/layout/Header";
import { Check, Info } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";

// Types
type Job = {
  sn: number;
  category: string;
  qty: number;
  salary: string;
  food: "Yes" | "No";
  accommodation: "Yes" | "No" | "Subsidized";
  contract: string;
};

type CountryData = {
  id: string;
  name: string;
  currency: string;
  batch: string;
  jobs: Job[];
  terms: string[];
};

// Data
const countries: CountryData[] = [
  {
    id: "qatar",
    name: "Qatar",
    currency: "QAR",
    batch: "#2024-QA-01",
    jobs: [
      {
        sn: 1,
        category: "HVAC Technician",
        qty: 15,
        salary: "1500 + OT",
        food: "Yes",
        accommodation: "Yes",
        contract: "2 Years",
      },
      {
        sn: 2,
        category: "Security Guard",
        qty: 50,
        salary: "1200 + OT",
        food: "Yes",
        accommodation: "Yes",
        contract: "2 Years",
      },
      {
        sn: 3,
        category: "Heavy Driver",
        qty: 25,
        salary: "2200 + Trip",
        food: "Yes",
        accommodation: "Yes",
        contract: "2 Years",
      },
    ],
    terms: [
      "Visa & Ticket: Provided by the company.",
      "Medical: Provided by the company.",
      "Working Hours: 8 hours per day, 6 days a week.",
      "Overtime: As per Qatar labor law.",
      "Insurance: Provided by the company.",
      "Leave: 21 days paid leave annually.",
    ],
  },
  {
    id: "saudi",
    name: "Saudi Arabia",
    currency: "SAR",
    batch: "#2024-SA-03",
    jobs: [
      {
        sn: 1,
        category: "Civil Engineer",
        qty: 5,
        salary: "4500 + Food",
        food: "Yes",
        accommodation: "Yes",
        contract: "2 Years",
      },
      {
        sn: 2,
        category: "General Helper",
        qty: 100,
        salary: "1000 + 200",
        food: "Yes",
        accommodation: "Yes",
        contract: "2 Years",
      },
      {
        sn: 3,
        category: "Mason (Tile/Plaster)",
        qty: 40,
        salary: "1400 + OT",
        food: "Yes",
        accommodation: "Yes",
        contract: "2 Years",
      },
    ],
    terms: [
      "Visa & Ticket: Provided by the company.",
      "Medical: Provided by the company.",
      "Working Hours: 8 hours per day + OT.",
      "Overtime: As per Saudi labor law.",
      "Accommodation: Provided.",
      "Contract: 2 Years renewable.",
    ],
  },
  {
    id: "uae",
    name: "U.A.E",
    currency: "AED",
    batch: "#2024-UAE-05",
    jobs: [
      {
        sn: 1,
        category: "Security Guard (PSBD)",
        qty: 30,
        salary: "2700 (All Inc)",
        food: "No",
        accommodation: "Yes",
        contract: "2 Years",
      },
      {
        sn: 2,
        category: "Cleaner",
        qty: 50,
        salary: "1100 + OT",
        food: "Yes",
        accommodation: "Yes",
        contract: "2 Years",
      },
      {
        sn: 3,
        category: "Sales Associate",
        qty: 20,
        salary: "2500 + Comm",
        food: "No",
        accommodation: "Yes",
        contract: "2 Years",
      },
    ],
    terms: [
      "Visa & Ticket: Provided.",
      "Medical: Provided.",
      "Working Hours: 12 hours (including break) for security.",
      "Transport: Provided.",
      "Gratuity: As per UAE labor law.",
    ],
  },
  {
    id: "malaysia",
    name: "Malaysia",
    currency: "MYR",
    batch: "#2024-MY-02",
    jobs: [
      {
        sn: 1,
        category: "Factory Worker",
        qty: 200,
        salary: "1500 + OT",
        food: "No",
        accommodation: "Yes",
        contract: "3 Years",
      },
      {
        sn: 2,
        category: "Plantation Worker",
        qty: 50,
        salary: "1500 + OT",
        food: "No",
        accommodation: "Yes",
        contract: "3 Years",
      },
    ],
    terms: [
      "Visa & Ticket: Provided (Free Recruitment).",
      "Medical: Provided.",
      "Levy: Paid by Employer.",
      "Working Hours: 8 hours/day.",
      "Contract: 3 Years.",
    ],
  },
  {
    id: "japan",
    name: "Japan",
    currency: "JPY",
    batch: "#2024-JP-TITP",
    jobs: [
      {
        sn: 1,
        category: "Care Giver (SSW)",
        qty: 20,
        salary: "160,000",
        food: "No",
        accommodation: "Subsidized",
        contract: "5 Years",
      },
      {
        sn: 2,
        category: "Food Processing",
        qty: 15,
        salary: "150,000",
        food: "No",
        accommodation: "Subsidized",
        contract: "3 Years",
      },
    ],
    terms: [
      "Visa & Ticket: Provided.",
      "Language: N4 Level Required.",
      "Insurance: Social insurance provided.",
      "Accommodation: Shared apartment (subsidized).",
    ],
  },
  {
    id: "kuwait",
    name: "Kuwait",
    currency: "KWD",
    batch: "#2024-KW-01",
    jobs: [
      {
        sn: 1,
        category: "Light Driver",
        qty: 10,
        salary: "120 + 20",
        food: "No",
        accommodation: "Yes",
        contract: "2 Years",
      },
      {
        sn: 2,
        category: "Restaurant Worker",
        qty: 25,
        salary: "100 + Food",
        food: "Yes",
        accommodation: "Yes",
        contract: "2 Years",
      },
    ],
    terms: [
      "Visa & Ticket: Provided.",
      "Medical: Provided.",
      "Working Hours: 9 hours.",
      "Overtime: As per Kuwait labor law.",
      "Leave: 30 days every year.",
    ],
  },
    {
    id: "bahrain",
    name: "Bahrain",
    currency: "BHD",
    batch: "#2024-BH-01",
    jobs: [
      {
        sn: 1,
        category: "Construction Worker",
        qty: 30,
        salary: "90 + OT",
        food: "Yes",
        accommodation: "Yes",
        contract: "2 Years",
      },
    ],
    terms: [
      "Visa & Ticket: Provided.",
      "Medical: Provided.",
      "Working Hours: 8 hours.",
      "Overtime: As per Bahrain labor law.",
    ],
  },
];

export default function DemandSample() {
  const [selectedCountryId, setSelectedCountryId] = useState(countries[0].id);

  const activeCountry = countries.find((c) => c.id === selectedCountryId) || countries[0];

  return (
    <main className="min-h-screen bg-slate-50">
      <Header />
      
      {/* Hero Section */}
      <section className="bg-primary-950 pt-32 pb-16 text-white text-center border-b-4 border-secondary-500">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-secondary-400">Sample Demand</h1>
          <p className="text-primary-100 max-w-2xl mx-auto">
            Review our latest job demand samples across various countries. 
            We ensure transparent and competitive packages for all candidates.
          </p>
        </div>
      </section>

      {/* Demand Content Section */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            
            {/* Country Tabs - Scrollable on mobile */}
            <div className="mb-10 overflow-x-auto pb-4 scrollbar-hide">
              <div className="flex justify-start md:justify-center gap-2 min-w-max px-2">
                {countries.map((country) => (
                  <button
                    key={country.id}
                    onClick={() => setSelectedCountryId(country.id)}
                    className={cn(
                      "relative px-6 py-3 rounded-full font-medium text-sm transition-all whitespace-nowrap",
                      selectedCountryId === country.id
                        ? "text-secondary-400"
                        : "text-slate-600 hover:text-slate-900"
                    )}
                  >
                    {selectedCountryId === country.id && (
                      <motion.div
                        layoutId="activeTab"
                        className="absolute inset-0 bg-primary-950 rounded-full shadow-md"
                        transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                      />
                    )}
                    <span className="relative z-10">{country.name}</span>
                  </button>
                ))}
              </div>
            </div>
            
            {/* Animated Content Wrapper */}
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedCountryId}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3, ease: "easeInOut" }}
              >
                {/* Table Card (Dark Theme) */}
                <div className="bg-primary-950 rounded-xl shadow-2xl overflow-hidden mb-12 border border-primary-900">
                  <div className="bg-primary-900/50 px-8 py-6 flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-primary-800">
                    <div>
                      <h2 className="text-2xl font-bold text-white flex items-center gap-3">
                        Demand from <span className="text-secondary-400">{activeCountry.name}</span>
                      </h2>
                      <p className="text-primary-300 text-sm mt-1">Currency: {activeCountry.currency}</p>
                    </div>
                    <span className="bg-secondary-500 text-primary-950 px-3 py-1 rounded-sm text-sm font-bold self-start md:self-center">
                      Batch: {activeCountry.batch}
                    </span>
                  </div>
                  
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead className="bg-primary-900 border-b border-primary-800">
                        <tr>
                          <th className="px-6 py-4 text-left text-sm font-bold text-secondary-400">S.N.</th>
                          <th className="px-6 py-4 text-left text-sm font-bold text-secondary-400">Category / Job Title</th>
                          <th className="px-6 py-4 text-center text-sm font-bold text-secondary-400">Quantity</th>
                          <th className="px-6 py-4 text-left text-sm font-bold text-secondary-400">Salary ({activeCountry.currency})</th>
                          <th className="px-6 py-4 text-center text-sm font-bold text-secondary-400">Type</th>
                          <th className="px-6 py-4 text-left text-sm font-bold text-secondary-400">Contract</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-primary-800/50">
                        {activeCountry.jobs.map((job) => (
                          <tr key={job.sn} className="hover:bg-primary-900 transition-colors">
                            <td className="px-6 py-4 text-sm text-primary-200">{job.sn}</td>
                            <td className="px-6 py-4 text-sm font-medium text-white">{job.category}</td>
                            <td className="px-6 py-4 text-sm text-primary-200 text-center">{job.qty}</td>
                            <td className="px-6 py-4 text-sm text-secondary-400 font-bold">{job.salary}</td>
                            <td className="px-6 py-4 text-sm text-primary-300 text-center">
                              <span className="inline-flex flex-col gap-1 text-xs">
                              <span className={job.food === 'Yes' ? 'text-green-400' : 'text-gray-500'}>Food</span>
                              <span className={job.accommodation === 'Yes' ? 'text-green-400' : 'text-gray-500'}>Room</span>
                              </span>
                            </td>
                            <td className="px-6 py-4 text-sm text-primary-200">{job.contract}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Terms & Conditions */}
                <div className="bg-slate-50 rounded-xl border border-slate-200 p-8">
                  <div className="flex items-start gap-4 mb-6">
                    <div className="w-10 h-10 rounded-full bg-primary-100 flex items-center justify-center shrink-0">
                      <Info className="w-5 h-5 text-primary-700" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-900">Terms & Conditions</h3>
                      <p className="text-gray-500 text-sm mt-1">Standard terms applicable to demands from {activeCountry.name}.</p>
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    {activeCountry.terms.map((term, index) => (
                      <div key={index} className="flex items-start gap-3 p-3 rounded-lg hover:bg-white hover:shadow-sm transition-all">
                        <Check className="w-5 h-5 text-secondary-600 mt-0.5" />
                        <span className="text-gray-700 text-sm leading-relaxed">{term}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

          </div>
        </div>
      </section>
    </main>
  );
}
