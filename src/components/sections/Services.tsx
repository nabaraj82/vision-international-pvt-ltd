"use client";
import AnimateOnScroll from "@/components/ui/AnimateOnScroll";
import {
  HardHat,
  Utensils,
  Shield,
  HeartPulse,
  Factory,
  Truck,
  Globe,
  Users,
} from "lucide-react";

const categories = [
  {
    title: "Construction & Engineering",
    icon: HardHat,
    desc: "Civil Engineers, Architects, Masons, Carpenters, Electricians",
    color: "bg-orange-100 text-orange-600",
  },
  {
    title: "Hospitality & Catering",
    icon: Utensils,
    desc: "Chefs, Cooks, Waiters, Housekeepers, Front Desk Officers",
    color: "bg-blue-100 text-blue-600",
  },
  {
    title: "Security Services",
    icon: Shield,
    desc: "Security Guards, Watchmen, Bodyguards, Safety Officers",
    color: "bg-slate-100 text-slate-800",
  },
  {
    title: "Medical & Healthcare",
    icon: HeartPulse,
    desc: "Nurses, Caregivers, Lab Technicians, Hospital Assistants",
    color: "bg-red-100 text-red-600",
  },
  {
    title: "Factory & Manufacturing",
    icon: Factory,
    desc: "Factory Workers, Helpers, Machine Operators, Assembly Line",
    color: "bg-emerald-100 text-emerald-600",
  },
  {
    title: "Transport & Driving",
    icon: Truck,
    desc: "Heavy Drivers, Light Drivers, Forklift Operators, Mechanics",
    color: "bg-yellow-100 text-yellow-700",
  },
  {
    title: "Oil & Gas",
    icon: Globe,
    desc: "Riggers, Welders, Pipe Fitters, Safety Supervisors",
    color: "bg-cyan-100 text-cyan-700",
  },
  {
    title: "General Manpower",
    icon: Users,
    desc: "Cleaners, Gardeners, Office Boys, General Helpers",
    color: "bg-purple-100 text-purple-600",
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="text-primary-600 font-semibold tracking-wider uppercase mb-3">
            Our Expertise
          </div>
          <h2 className="text-4xl font-bold text-gray-900 mb-6">
            Industries We Serve
          </h2>
          <p className="text-lg text-gray-600">
            We supply highly skilled, semi-skilled, and unskilled manpower
            across various sectors to meet the dynamic needs of international
            employers.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((item, index) => (
            <AnimateOnScroll key={index} delay={index * 0.1}>
              <div
                className="bg-slate-50 rounded-2xl p-6 hover:shadow-lg transition-all border border-slate-100 group cursor-pointer hover:-translate-y-1 h-full"
              >
                <div
                  className={`w-14 h-14 rounded-xl ${item.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}
                >
                  <item.icon className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-primary-600 transition-colors">
                  {item.title}
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </AnimateOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
