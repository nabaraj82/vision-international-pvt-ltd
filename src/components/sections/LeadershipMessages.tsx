"use client";
import { Quote } from "lucide-react";
import Image from "next/image";
import AnimateOnScroll from "@/components/ui/AnimateOnScroll";

export default function LeadershipMessages() {
  return (
    <section className="py-24 bg-slate-50 space-y-24">
      <div className="container mx-auto px-4">
        {/* Managing Director Message */}
        <AnimateOnScroll>
          <div className="max-w-6xl mx-auto bg-white rounded-3xl shadow-xl overflow-hidden mb-20">
            <div className="grid md:grid-cols-5">
              {/* Image Side */}
              <div className="md:col-span-2 relative min-h-[300px] md:min-h-full">
                <Image
                  src="https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
                  alt="Managing Director"
                  fill
                  className="absolute inset-0 w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent md:hidden" />
              </div>

              {/* Content Side */}
              <div className="md:col-span-3 p-8 md:p-12 flex flex-col justify-center relative">
                <Quote className="absolute top-8 right-8 text-primary-100 w-20 h-20 -rotate-12" />

                <div className="relative z-10">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">
                    Message from Managing Director
                  </h3>
                  <div className="h-1 w-20 bg-primary-500 mb-6"></div>

                  <blockquote className="text-gray-600 italic mb-6 leading-relaxed">
                    &quot;At Vision International, we believe that human resources
                    are the most valuable asset of any nation. Our mission is to
                    connect this potential with global opportunities, ensuring
                    dignity, safety, and prosperity for our workers while
                    providing reliable talent to our international partners. We
                    are committed to ethical recruitment practices and excellence
                    in service.&quot;
                  </blockquote>

                  <div>
                    <div className="font-bold text-gray-900 text-lg">
                      Mr. TR, Acharya
                    </div>
                    <div className="text-primary-600 text-sm font-medium">
                      Managing Director
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </AnimateOnScroll>

        {/* Director Message */}
        <AnimateOnScroll delay={0.2}>
          <div className="max-w-6xl mx-auto bg-white rounded-3xl shadow-xl overflow-hidden">
            <div className="grid md:grid-cols-5">
              {/* Content Side - Order 2 on mobile, Order 1 on desktop */}
              <div className="md:col-span-3 p-8 md:p-12 flex flex-col justify-center relative order-2 md:order-1">
                <Quote className="absolute top-8 left-8 text-primary-100 w-20 h-20 rotate-12" />

                <div className="relative z-10 md:text-right flex flex-col items-start md:items-end">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">
                    Message from Director
                  </h3>
                  <div className="h-1 w-20 bg-primary-500 mb-6"></div>

                  <blockquote className="text-gray-600 italic mb-6 leading-relaxed text-left md:text-right">
                    &quot;Our commitment goes beyond just recruitment; it is about
                    building lasting relationships and fostering trust. We strive
                    to create pathways for success for both our candidates and
                    clients, ensuring that every placement is a step towards a
                    brighter future. Innovation and integrity are at the heart of
                    everything we do.&quot;
                  </blockquote>

                  <div className="text-left md:text-right">
                    <div className="font-bold text-gray-900 text-lg">
                      [Director Name]
                    </div>
                    <div className="text-primary-600 text-sm font-medium">
                      Director
                    </div>
                  </div>
                </div>
              </div>

              {/* Image Side - Order 1 on mobile, Order 2 on desktop */}
              <div className="md:col-span-2 relative min-h-[300px] md:min-h-full order-1 md:order-2">
                <Image
                  src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
                  alt="Director"
                  fill
                  className="absolute inset-0 w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent md:hidden" />
              </div>
            </div>
          </div>
        </AnimateOnScroll>
      </div>
    </section>
  );
}
