import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Star, Users, ThumbsUp, MessageCircle } from "lucide-react"
import { SocialMediaLinks } from "./social-media-links"

export function SocialProofSection() {
  const stats = [
    {
      icon: <Users className="h-6 w-6" />,
      number: "500+",
      label: "Happy Customers",
      description: "Satisfied clients across El Paso area",
    },
    {
      icon: <Star className="h-6 w-6" />,
      number: "4.9",
      label: "Average Rating",
      description: "Based on Google Reviews",
    },
    {
      icon: <ThumbsUp className="h-6 w-6" />,
      number: "100%",
      label: "Satisfaction Rate",
      description: "Guaranteed quality work",
    },
  ]

  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Join Our Community</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-balance">
            Follow us on social media for landscaping tips, project updates, and special offers.
          </p>
        </div>

        {/* Social Stats */}
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {stats.map((stat, index) => (
            <Card key={index} className="text-center">
              <CardHeader>
                <div className="mx-auto mb-4 p-3 bg-secondary/10 rounded-full w-fit text-secondary">{stat.icon}</div>
                <CardTitle className="text-3xl font-bold">{stat.number}</CardTitle>
                <p className="font-semibold text-lg">{stat.label}</p>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground text-sm">{stat.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Social Media Links */}
        <div className="text-center space-y-6">
          <SocialMediaLinks size="lg" />

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Badge variant="outline" className="text-sm px-3 py-1">
              <MessageCircle className="h-3 w-3 mr-1" />
              Leave us a Google Review
            </Badge>
            <Badge variant="outline" className="text-sm px-3 py-1">
              <Star className="h-3 w-3 mr-1" />
              See our latest projects on Instagram
            </Badge>
          </div>
        </div>
      </div>
    </section>
  )
}
