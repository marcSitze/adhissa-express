'use client'

import Link from "next/link"
import { Button } from "@/components/ui/button"
import Image from "next/image"
import { Logo } from "@/app/assets"
import { useRef, useEffect } from "react"
import gsap from "gsap"

export default function Header() {
  const headerRef = useRef(null)
  const logoRef = useRef(null)
  const navRef = useRef<any>(null)
  const ctaRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Logo animation
      gsap.from(logoRef.current, {
        opacity: 0,
        x: -30,
        duration: 0.6,
        ease: "power2.out",
      })

      // Nav items animation
      gsap.from(navRef.current?.querySelectorAll('a') || [], {
        opacity: 0,
        y: -20,
        duration: 0.5,
        stagger: 0.1,
        delay: 0.2,
        ease: "power2.out",
      })

      // CTA button animation
      gsap.from(ctaRef.current, {
        opacity: 0,
        x: 30,
        duration: 0.6,
        delay: 0.4,
        ease: "power2.out",
      })
    }, headerRef)

    return () => ctx.revert()
  }, [])
  return (
    <header ref={headerRef} className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="absolute right-0 -mr-2 wl-2 w-1 h-1 bg-transparent shadow-secondary rounded-full shadow-[0_0_200px_100px_rgba(0,0,0,0.25)]"></div>
      <div className="container mx-auto flex h-20 max-w-7xl items-center justify-between px-4 md:px-6">
        <Link ref={logoRef} href="/" className="flex items-center gap-2">
          <div className="flex -ml-[44px] w-52 items-center justify-center rounded-lg text-primary-foreground font-bold text-lg">
            <Image src={Logo} alt="Adhissa Express Logo" width={200} height={100} />
          </div>
          {/* <span className="hidden font-bold text-foreground md:inline-block">Adhissa Express</span> */}
        </Link>

        <nav ref={navRef} className="hidden md:flex items-center gap-8">
          <Link href="#services" className="text-sm font-medium text-foreground hover:text-primary transition-colors">
            Services
          </Link>
          <Link
            href="#destinations"
            className="text-sm font-medium text-foreground hover:text-primary transition-colors"
          >
            Destinations
          </Link>
          <Link
            href="#testimonials"
            className="text-sm font-medium text-foreground hover:text-primary transition-colors"
          >
            Success Stories
          </Link>
          <Link href="#contact" className="text-sm font-medium text-foreground hover:text-primary transition-colors">
            Contact
          </Link>
        </nav>

        <Button ref={ctaRef} className="bg-primary hover:bg-primary/90 text-primary-foreground">Start Your Journey</Button>
      </div>
    </header>
  )
}
