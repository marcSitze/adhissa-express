'use client'

import Link from "next/link"
import { Mail, Phone, MapPin } from "lucide-react"
import Image from "next/image"
import { LogoBg } from "@/app/assets"
import { useRef, useEffect } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/dist/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

export default function Footer() {
  const footerRef = useRef<any>(null)
  const columnsRef = useRef<any>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animate footer columns
      gsap.from(columnsRef.current?.children || [], {
        opacity: 0,
        y: 30,
        duration: 0.6,
        stagger: 0.1,
        scrollTrigger: {
          trigger: footerRef.current,
          start: "top center+=100",
        },
      })

      // Animate footer links on hover
      const links = footerRef.current?.querySelectorAll('a')
      links?.forEach((link: any) => {
        link.addEventListener('mouseenter', () => {
          gsap.to(link, {
            duration: 0.2,
            color: '#ffffff',
            ease: 'power2.out',
          })
        })
        link.addEventListener('mouseleave', () => {
          gsap.to(link, {
            duration: 0.2,
            color: 'currentColor',
            ease: 'power2.out',
          })
        })
      })

      // Animate bottom divider
      gsap.from(footerRef.current?.querySelector('[class*="border-t"]'), {
        opacity: 0,
        scaleX: 0,
        duration: 0.8,
        delay: 0.4,
        scrollTrigger: {
          trigger: footerRef.current,
          start: "top center+=100",
        },
        transformOrigin: "left",
      })
    }, footerRef)

    return () => ctx.revert()
  }, [])

  return (
    <footer ref={footerRef} className="bg-foreground text-primary-foreground">
      <div className="container mx-auto max-w-7xl px-4 md:px-6 py-12">
        <div ref={columnsRef} className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="flex w-52 items-center justify-center rounded-lg text-foreground font-bold">
                <Image src={LogoBg} alt="Adhissa Express Logo" width={200} height={100} />
              </div>
              {/* <span className="font-bold">Adhissa Express</span> */}
            </div>
            <p className="text-sm text-primary-foreground/80">
              Guiding African students to global educational excellence.
            </p>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-semibold mb-4">Services</h3>
            <ul className="space-y-2 text-sm text-primary-foreground/80">
              <li>
                <Link href="#" className="hover:text-primary-foreground transition">
                  University Selection
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-primary-foreground transition">
                  Applications
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-primary-foreground transition">
                  Visa Support
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-primary-foreground transition">
                  Scholarships
                </Link>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="font-semibold mb-4">Resources</h3>
            <ul className="space-y-2 text-sm text-primary-foreground/80">
              <li>
                <Link href="#" className="hover:text-primary-foreground transition">
                  Blog
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-primary-foreground transition">
                  Destinations
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-primary-foreground transition">
                  FAQ
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-primary-foreground transition">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold mb-4">Contact Us</h3>
            <ul className="space-y-3 text-sm text-primary-foreground/80">
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4" />
                <a href="mailto:info@adhissaexpress.com" className="hover:text-primary-foreground transition">
                  info@adhissaexpress.com
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4" />
                <a href="tel:+1234567890" className="hover:text-primary-foreground transition">
                  +1 (234) 567-890
                </a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="h-4 w-4 mt-0.5" />
                <span>Lagos, Nigeria</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-primary-foreground/70">
          <p>&copy; 2026 Adhissa Express. All rights reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <Link href="#" className="hover:text-primary-foreground transition">
              Privacy Policy
            </Link>
            <Link href="#" className="hover:text-primary-foreground transition">
              Terms of Service
            </Link>
            <Link href="#" className="hover:text-primary-foreground transition">
              Sitemap
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
