'use client'

import { Services1, Services2, Services3, Services4 } from "@/app/assets"
import { Card } from "@/components/ui/card"
import { CheckCircle2, FileText, BookOpen, Briefcase } from "lucide-react"
import Image from "next/image"
import { useRef, useEffect } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/dist/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

const services = [
  {
    icon: BookOpen,
    title: "University Selection",
    description:
      "Expert guidance matching your academic profile with top-ranked universities worldwide that best fit your goals and budget.",
    image: Services1,
  },
  {
    icon: FileText,
    title: "Application Support",
    description:
      "Comprehensive assistance with essay writing, personal statements, and application submission to maximize your acceptance chances.",
    image: Services3,
  },
  {
    icon: CheckCircle2,
    title: "Visa & Immigration",
    description:
      "Navigate complex visa requirements with our experienced team ensuring smooth processing and timely approvals.",
    image: Services4,
  },
  {
    icon: Briefcase,
    title: "Scholarship Guidance",
    description:
      "Access to exclusive scholarship databases and personalized search strategies to secure full or partial funding.",
    image: Services2
  },
]

export default function Services() {
  const sectionRef = useRef<any>(null)
  const cardsRef = useRef<any>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Header animation
      gsap.from(sectionRef.current?.querySelector('h2'), {
        opacity: 0,
        y: 30,
        duration: 0.8,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top center",
        },
      })

      gsap.from(sectionRef.current?.querySelector('p'), {
        opacity: 0,
        y: 30,
        duration: 0.8,
        delay: 0.2,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top center",
        },
      })

      // Cards animation
      gsap.from(cardsRef.current?.children || [], {
        // opacity: 0,
        y: 50,
        duration: 0.6,
        stagger: 0.15,
        scrollTrigger: {
          trigger: cardsRef.current,
          start: "top center",
        },
      })

      // Hover animation on cards
      const cards = cardsRef.current?.querySelectorAll('[data-service-card]')
      cards?.forEach((card: any) => {
        card.addEventListener('mouseenter', () => {
          gsap.to(card, { duration: 0.3, y: -10, ease: 'power2.out' })
        })
        card.addEventListener('mouseleave', () => {
          gsap.to(card, { duration: 0.3, y: 0, ease: 'power2.out' })
        })
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} id="services" className="py-16 md:py-24 bg-background">
      <div className="container mx-auto max-w-7xl px-4 md:px-6">
        <div className="mb-12 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Our Services</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Complete support for your journey to studying abroad
          </p>
        </div>

        <div ref={cardsRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service) => {
            const Icon = service.icon
            return (
              <Card
                key={service.title}
                data-service-card
                className="overflow-hidden border-border hover:shadow-xl transition-all duration-300 flex flex-col"
              >
                <div className="relative h-40 w-full">
                  <Image src={service.image || "/placeholder.svg"} alt={service.title} fill className="object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
                </div>
                <div className="p-6 flex-1 flex flex-col">
                  <Icon className="h-12 w-12 text-primary mb-4" />
                  <h3 className="font-semibold text-foreground mb-2 text-lg">{service.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{service.description}</p>
                </div>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
