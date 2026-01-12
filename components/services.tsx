import { Services1, Services2, Services3, Services4 } from "@/app/assets"
import { Card } from "@/components/ui/card"
import { CheckCircle2, FileText, BookOpen, Briefcase } from "lucide-react"
import Image from "next/image"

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
  return (
    <section id="services" className="py-16 md:py-24 bg-background">
      <div className="container mx-auto max-w-7xl px-4 md:px-6">
        <div className="mb-12 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Our Services</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Complete support for your journey to studying abroad
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service) => {
            const Icon = service.icon
            return (
              <Card
                key={service.title}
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
