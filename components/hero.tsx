"use client";

import { HeroImage } from "@/app/assets";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import { useRef, useEffect, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const sectionRef = useRef(null);
  const textRef = useRef(null);
  const imageRef = useRef(null);
  const statsRef = useRef<any>(null);
  const [counters, setCounters] = useState({
    students: 0,
    universities: 0,
    countries: 0,
  });

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Text content animation
      gsap.from(textRef.current, {
        opacity: 0,
        y: 50,
        duration: 1,
        ease: "power3.out",
      });

      // Image animation
      gsap.from(imageRef.current, {
        opacity: 0,
        x: 100,
        duration: 1,
        delay: 0.2,
        ease: "power3.out",
      });

      // Stats animation with scroll trigger
      gsap.from(statsRef.current?.children || [], {
        opacity: 0,
        y: 30,
        duration: 0.8,
        stagger: 0.15,
        delay: 0.4,
        ease: "power2.out",
        scrollTrigger: {
          trigger: statsRef.current,
          start: "top center+=100",
        },
      });

      // Counter animations
      const counterObj = { students: 0, universities: 0, countries: 0 };

      gsap.to(counterObj, {
        students: 500,
        universities: 50,
        countries: 15,
        duration: 2.5,
        ease: "power2.out",
        delay: 0.6,
        scrollTrigger: {
          trigger: statsRef.current,
          start: "top center+=100",
        },
        onUpdate: () => {
          setCounters({
            students: Math.floor(counterObj.students),
            universities: Math.floor(counterObj.universities),
            countries: Math.floor(counterObj.countries),
          });
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-gradient-to-b from-primary/5 to-background pt-20 md:pt-32 pb-12 md:pb-20"
    >
      <div className="container mx-auto max-w-7xl px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          {/* Text Content */}
          <div ref={textRef}>
            <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6 leading-tight">
              Your Gateway to{" "}
              <span className="text-primary">Global Education</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground mb-8 leading-relaxed">
              Adhissa Express guides African students through every step of
              studying abroad—from university selection to visa approval and
              scholarship opportunities.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                size="lg"
                className="bg-primary hover:bg-primary/90 text-primary-foreground"
              >
                Get Started Today <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-border hover:bg-muted bg-transparent"
              >
                Learn More
              </Button>
            </div>
          </div>

          <div
            ref={imageRef}
            className="relative h-96 md:h-full rounded-xl overflow-hidden shadow-lg"
          >
            <Image
              src={HeroImage}
              alt="Diverse African students studying together in a modern library"
              fill
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
          </div>
        </div>

        <div className="absolute right-0 -mr-2 w-1 h-1 bg-transparent shadow-secondary rounded-full shadow-[0_0_200px_100px_rgba(0,0,0,0.25)]"></div>

        {/* Stats Section */}
        <div
          ref={statsRef}
          className="mt-16 md:mt-24 grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-primary mb-2">
              {counters.students}+
            </div>
            <p className="text-muted-foreground">Students Placed Abroad</p>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-primary mb-2">
              {counters.universities}+
            </div>
            <p className="text-muted-foreground">Partner Universities</p>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-primary mb-2">
              {counters.countries}+
            </div>
            <p className="text-muted-foreground">Countries Covered</p>
          </div>
        </div>
      </div>
    </section>
  );
}
