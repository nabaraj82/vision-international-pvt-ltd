"use client";
import { Quote } from "lucide-react";
import Image from "next/image";
import AnimateOnScroll from "@/components/ui/AnimateOnScroll";

export default function Testimonials() {
  const testimonials = [
    {
      id: 1,
      content:
        "Vision International has been instrumental in fulfilling our workforce requirements. Their professionalism and timely service are unmatched in the industry.",
      author: "Ahmed Al-Sayed",
      role: "HR Manager, Qatar Construction Co.",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80",
    },
    {
      id: 2,
      content:
        "We have been partnering with Vision for over 5 years. The quality of candidates they provide is consistently excellent. Highly recommended.",
      author: "John Smith",
      role: "Operations Director, Dubai Logistics",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80",
    },
    {
      id: 3,
      content:
        "Their team understands the specific needs of our projects. The recruitment process is transparent, ethical, and efficient.",
      author: "Yusuf Kahn",
      role: "Project Head, Saudi Infrastructure",
      image: "https://images.unsplash.com/photo-1519345182560-3f2917c472ef?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80",
    },
  ];

  return (
    <section className="py-24 bg-white relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary-50 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 opacity-50" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-secondary-50 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2 opacity-50" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-secondary-600 font-semibold tracking-wider uppercase text-sm">
            Client Success Stories
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2 mb-4">
            What Our Clients Say
          </h2>
          <div className="h-1 w-20 bg-primary-500 mx-auto rounded-full" />
          <p className="text-gray-600 mt-6 leading-relaxed">
            We take pride in building lasting partnerships. Here is what our valued
            partners have to say about our recruitment services.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((item, index) => (
            <AnimateOnScroll key={item.id} delay={index * 0.1}>
              <div
                className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow border border-gray-100 flex flex-col relative group h-full"
              >
                <Quote className="w-10 h-10 text-primary-100 mb-6 group-hover:text-primary-200 transition-colors" />
                
                <p className="text-gray-600 italic mb-8 grow leading-relaxed">
                  &quot;{item.content}&quot;
                </p>

                <div className="flex items-center gap-4 mt-auto">
                  <div className="relative w-12 h-12 rounded-full overflow-hidden border-2 border-primary-100">
                    <Image
                      src={item.image}
                      alt={item.author}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 text-sm">
                      {item.author}
                    </h4>
                    <p className="text-primary-600 text-xs font-medium">
                      {item.role}
                    </p>
                  </div>
                </div>
                
                <div className="absolute top-0 left-0 w-full h-1 bg-linear-to-r from-primary-500 to-secondary-500 transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300 rounded-t-2xl" />
              </div>
            </AnimateOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
