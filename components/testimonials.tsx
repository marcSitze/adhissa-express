import { Testimonial1, Testimonial2, Testimonial3 } from "@/app/assets"
import { Card } from "@/components/ui/card"
import { Star } from "lucide-react"
import Image from "next/image"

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
    quote: "The scholarship guidance I received helped me secure a 50% tuition waiver. Highly recommended!",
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
    quote: "From visa application to enrollment, they handled everything with precision and care.",
    rating: 5,
    image: Testimonial1,
  },
]

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-16 md:py-24 bg-primary/5">
      <div className="container mx-auto max-w-7xl px-4 md:px-6">
        <div className="mb-12 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Student Success Stories</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Join hundreds of African students who've successfully studied abroad
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {testimonials.map((testimonial) => (
            <Card
              key={testimonial.name}
              className="p-6 border-border hover:shadow-lg transition-shadow overflow-hidden flex flex-col"
            >
              <div className="flex gap-1 mb-4">
                {Array(testimonial.rating)
                  .fill(null)
                  .map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-primary text-primary" />
                  ))}
              </div>
              <p className="text-foreground mb-4 leading-relaxed italic flex-1">{testimonial.quote}</p>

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
                  <p className="font-semibold text-foreground text-sm">{testimonial.name}</p>
                  <p className="text-xs text-muted-foreground">{testimonial.university}</p>
                  <p className="text-xs text-muted-foreground">📍 {testimonial.country}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
