"use client";
import AnimateOnScroll from "@/components/ui/AnimateOnScroll";
import Image from "next/image";
import { CheckCircle2 } from "lucide-react";

const features = [
  "Government Approved Agency",
  "ISO Certified Management",
  "Thousands of Satisfied Clients",
  "Ethical Recruitment Process",
];

export default function About() {
  return (
    <section id="about" className="py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image Content */}
          <AnimateOnScroll direction="left">
            <div className="relative">
              <div className="absolute -inset-4 bg-primary-100 rounded-2xl transform -rotate-3 -z-10" />
              <div className="relative aspect-4/3 rounded-2xl overflow-hidden shadow-2xl">
                {/* Placeholder for About Image */}
                <Image
                  src="https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-1.2.1&auto=format&fit=crop&w=2000&q=80"
                  alt="Vision International Team"
                  fill
                  unoptimized
                  className="object-cover w-full h-full"
                />
                <div className="absolute inset-0 bg-linear-to-t from-black/60 to-transparent flex items-end p-8">
                  <div className="text-white">
                    <p className="font-bold text-3xl">20+</p>
                    <p className="text-sm opacity-90">Years of Experience</p>
                  </div>
                </div>
              </div>
            </div>
          </AnimateOnScroll>

          {/* Text Content */}
          <AnimateOnScroll direction="right" delay={0.2}>
            <div>
              <div className="text-primary-600 font-semibold tracking-wider uppercase mb-3">
                About Us
              </div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                Excellence in Manpower Recruitment
              </h2>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                Vision International Employment (P.) Ltd. is a premier recruiting
                agency based in Kathmandu, Nepal. Since our establishment, we have
                been dedicated to supplying quality workforce to international
                labor markets. We specialize in bridging the gap between skilled
                Nepalese workers and trusted employers in the Middle East and
                Malaysia.
              </p>
              <p className="text-gray-600 mb-8 leading-relaxed">
                Our approach is rooted in transparency, reliability, and
                professionalism. We understand the value of human capital and
                strive to provide the best matches for both employers and job
                seekers.
              </p>

              <div className="grid sm:grid-cols-2 gap-4">
                {features.map((item, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-primary-600 shrink-0" />
                    <span className="text-gray-700 font-medium">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </AnimateOnScroll>
        </div>
      </div>
    </section>
  );
}
