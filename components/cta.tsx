import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export default function CTA() {
  return (
    <section id="contact" className="py-16 md:py-24 bg-gradient-to-r from-primary to-accent">
      <div className="container mx-auto max-w-4xl px-4 md:px-6 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-4">Ready to Transform Your Future?</h2>
        <p className="text-lg text-primary-foreground/90 mb-8 max-w-2xl mx-auto">
          Start your application journey today. Our team is ready to guide you through every step.
        </p>
        <Button size="lg" className="bg-primary-foreground hover:bg-primary-foreground/90 text-primary">
          Schedule a Consultation <ArrowRight className="ml-2 h-4 w-4" />
        </Button>
      </div>
    </section>
  )
}
