"use client";

import { Testimonial1, Testimonial2, Testimonial3 } from "@/app/assets";
import { Card } from "@/components/ui/card";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import { Star } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef } from "react";

gsap.registerPlugin(ScrollTrigger);

const testimonials = [
  {
    name: "Amara Okafor",
    university: "University of Toronto",
    country: "Nigeria",
    quote:
      "Adhissa Express made my dream of studying in Canada a reality. Their support through the entire process was invaluable.",
    rating: 5,
    image: Testimonial1,
  },
  {
    name: "Kwesi Mensah",
    university: "University of Melbourne",
    country: "Ghana",
    quote:
      "The scholarship guidance I received helped me secure a 50% tuition waiver. Highly recommended!",
    rating: 5,
    image: Testimonial2,
  },
  {
    name: "Zainab Hassan",
    university: "LSE",
    country: "Kenya",
    quote:
      "Professional, responsive, and genuinely invested in my success. Best decision to work with Adhissa Express.",
    rating: 5,
    image: Testimonial3,
  },
  {
    name: "David Eze",
    university: "UC Berkeley",
    country: "Tanzania",
    quote:
      "From visa application to enrollment, they handled everything with precision and care.",
    rating: 5,
    image: Testimonial1,
  },
];

export default function Testimonials() {
  const sectionRef = useRef(null);
  const cardsRef = useRef<any>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Header animation
      gsap.from(".testimonial-heading", {
        opacity: 0,
        y: 30,
        duration: 0.8,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top center",
        },
      });

      gsap.from(".testimonial-heading-container p", {
        opacity: 0,
        y: 30,
        duration: 0.8,
        delay: 0.2,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top center",
        },
      });

      // Cards animation with stagger
      gsap.from(cardsRef.current?.children || [], {
        opacity: 0,
        y: 40,
        duration: 0.6,
        stagger: 0.12,
        scrollTrigger: {
          trigger: cardsRef.current,
          start: "top center+=100",
        },
      });

      // Hover animation on testimonial cards
      const cards = cardsRef.current?.querySelectorAll(
        "[data-testimonial-card]"
      );
      cards?.forEach((card: any) => {
        card.addEventListener("mouseenter", () => {
          gsap.to(card, {
            duration: 0.3,
            scale: 1.05,
            boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1)",
            ease: "power2.out",
          });
        });
        card.addEventListener("mouseleave", () => {
          gsap.to(card, {
            duration: 0.3,
            scale: 1,
            boxShadow: "0 1px 3px rgba(0, 0, 0, 0.1)",
            ease: "power2.out",
          });
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="testimonials"
      className="py-16 md:py-24 bg-primary/5"
    >
      <div className="container mx-auto max-w-7xl px-4 md:px-6">
        <div className="testimonial-heading-container mb-12 text-center">
          <h2 className="testimonial-heading text-3xl md:text-4xl font-bold text-foreground mb-4">
            Student Success Stories
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Join hundreds of African students who've successfully studied abroad
          </p>
        </div>

        <div
          ref={cardsRef}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {testimonials.map((testimonial) => (
            <Card
              key={testimonial.name}
              data-testimonial-card
              className="testimonial-card p-6 border-border hover:shadow-lg transition-shadow overflow-hidden flex flex-col"
            >
              <div className="flex gap-1 mb-4">
                {Array(testimonial.rating)
                  .fill(null)
                  .map((_, i) => (
                    <Star
                      key={i}
                      className="h-4 w-4 fill-primary text-primary"
                    />
                  ))}
              </div>
              <p className="text-foreground mb-4 leading-relaxed italic flex-1">
                {testimonial.quote}
              </p>

              <div className="flex items-center gap-3">
                <div className="relative h-12 w-12 flex-shrink-0">
                  <Image
                    src={testimonial.image || "/placeholder.svg"}
                    alt={testimonial.name}
                    fill
                    className="object-cover rounded-full"
                  />
                </div>
                <div>
                  <p className="font-semibold text-foreground text-sm">
                    {testimonial.name}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {testimonial.university}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    📍 {testimonial.country}
                  </p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
