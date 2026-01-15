'use client'

import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"
import { useRef, useEffect } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/dist/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

export default function CTA() {
  const sectionRef = useRef(null)
  const contentRef = useRef<any>(null)
  const buttonRef = useRef<any>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Heading animation
      gsap.from(contentRef.current?.querySelector('h2'), {
        opacity: 0,
        y: 50,
        duration: 1,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top center+=100",
        },
        ease: "power3.out",
      })

      // Paragraph animation
      gsap.from(contentRef.current?.querySelector('p'), {
        opacity: 0,
        y: 50,
        duration: 1,
        delay: 0.2,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top center+=100",
        },
        ease: "power3.out",
      })

      // Button animation
      gsap.from(buttonRef.current, {
        opacity: 0,
        scale: 0.8,
        duration: 0.8,
        delay: 0.4,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top center+=100",
        },
        ease: "back.out",
      })

      // Button hover animation
      if (buttonRef.current) {
        buttonRef.current.addEventListener('mouseenter', () => {
          gsap.to(buttonRef.current, {
            duration: 0.3,
            scale: 1.05,
            ease: 'power2.out',
          })
        })
        buttonRef.current.addEventListener('mouseleave', () => {
          gsap.to(buttonRef.current, {
            duration: 0.3,
            scale: 1,
            ease: 'power2.out',
          })
        })
      }
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} id="contact" className="py-16 md:py-24 bg-gradient-to-r from-primary to-accent">
      <div ref={contentRef} className="container mx-auto max-w-4xl px-4 md:px-6 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-4">Ready to Transform Your Future?</h2>
        <p className="text-lg text-primary-foreground/90 mb-8 max-w-2xl mx-auto">
          Start your application journey today. Our team is ready to guide you through every step.
        </p>
        <Button ref={buttonRef} size="lg" className="bg-primary-foreground hover:bg-primary-foreground/90 text-primary">
          Schedule a Consultation <ArrowRight className="ml-2 h-4 w-4" />
        </Button>
      </div>
    </section>
  )
}
