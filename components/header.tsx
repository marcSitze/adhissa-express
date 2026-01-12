import Link from "next/link"
import { Button } from "@/components/ui/button"
import Image from "next/image"
import { Logo } from "@/app/assets"

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-20 max-w-7xl items-center justify-between px-4 md:px-6">
        <Link href="/" className="flex items-center gap-2">
          <div className="flex -ml-[44px] w-52 items-center justify-center rounded-lg text-primary-foreground font-bold text-lg">
            <Image src={Logo} alt="Adhissa Express Logo" width={200} height={100} />
          </div>
          {/* <span className="hidden font-bold text-foreground md:inline-block">Adhissa Express</span> */}
        </Link>

        <nav className="hidden md:flex items-center gap-8">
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

        <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">Start Your Journey</Button>
      </div>
    </header>
  )
}
