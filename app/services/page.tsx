import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Phone, Mail, MapPin, CheckCircle, Leaf, Trash2, Scissors, Droplets, TreePine, Hammer } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import SocialMediaLinks from "@/components/social-media-links" // Assuming SocialMediaLinks component is imported

export default function ServicesPage() {
  const landscapingServices = [
    {
      name: "Lawn Mowing",
      description: "Professional grass cutting with precision edging and cleanup",
      features: ["Weekly/bi-weekly schedules", "Mulching mowers", "Edge trimming", "Debris removal"],
      icon: <Scissors className="h-6 w-6" />,
    },
    {
      name: "Weeding & Garden Care",
      description: "Complete weed removal and garden bed maintenance",
      features: ["Hand weeding", "Pre-emergent treatment", "Garden bed cleanup", "Plant care"],
      icon: <Leaf className="h-6 w-6" />,
    },
    {
      name: "Raking & Leaf Removal",
      description: "Seasonal cleanup and debris removal services",
      features: ["Fall leaf removal", "Spring cleanup", "Debris hauling", "Composting options"],
      icon: <TreePine className="h-6 w-6" />,
    },
    {
      name: "Edging & Trimming",
      description: "Precise lawn edging and shrub trimming for a polished look",
      features: ["Sidewalk edging", "Driveway borders", "Shrub shaping", "Tree trimming"],
      icon: <Scissors className="h-6 w-6" />,
    },
    {
      name: "Mulching",
      description: "Professional mulch installation for healthy gardens",
      features: ["Organic mulch options", "Weed barrier installation", "Moisture retention", "Aesthetic enhancement"],
      icon: <Leaf className="h-6 w-6" />,
    },
    {
      name: "Planting Services",
      description: "Expert plant installation and landscape design",
      features: ["Native plant selection", "Seasonal flowers", "Shrub installation", "Garden design"],
      icon: <TreePine className="h-6 w-6" />,
    },
  ]

  const maintenanceServices = [
    {
      name: "Pruning & Tree Care",
      description: "Professional tree and shrub pruning for health and aesthetics",
      features: ["Seasonal pruning", "Dead branch removal", "Shape maintenance", "Health assessment"],
      icon: <Scissors className="h-6 w-6" />,
    },
    {
      name: "Tilling & Soil Prep",
      description: "Garden plot preparation and soil conditioning",
      features: ["Small garden plots", "Soil aeration", "Compost mixing", "Planting bed prep"],
      icon: <Hammer className="h-6 w-6" />,
    },
    {
      name: "Gutter Cleaning",
      description: "Complete gutter cleaning and maintenance services",
      features: ["Debris removal", "Downspout clearing", "Gutter inspection", "Minor repairs"],
      icon: <Droplets className="h-6 w-6" />,
    },
    {
      name: "Power Washing",
      description: "Professional pressure washing for driveways, patios, and more",
      features: ["Driveway cleaning", "Patio restoration", "Sidewalk washing", "Deck cleaning"],
      icon: <Droplets className="h-6 w-6" />,
    },
  ]

  const junkRemovalServices = [
    {
      name: "Residential Junk Removal",
      description: "Complete home cleanout and junk hauling services",
      features: ["Furniture removal", "Appliance disposal", "Electronics recycling", "General household items"],
      icon: <Trash2 className="h-6 w-6" />,
    },
    {
      name: "Yard Waste Removal",
      description: "Brush, branches, and organic waste cleanup",
      features: ["Branch removal", "Brush clearing", "Organic waste disposal", "Storm cleanup"],
      icon: <TreePine className="h-6 w-6" />,
    },
    {
      name: "Pet Cleanup Services",
      description: "Professional pet waste removal and yard sanitization",
      features: ["Regular cleanup schedules", "Waste disposal", "Yard deodorizing", "Health-safe practices"],
      icon: <Leaf className="h-6 w-6" />,
    },
    {
      name: "Construction Debris",
      description: "Safe removal of construction and renovation waste",
      features: ["Material sorting", "Proper disposal", "Recycling options", "Site cleanup"],
      icon: <Hammer className="h-6 w-6" />,
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="bg-primary text-primary-foreground sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-secondary rounded-full flex items-center justify-center">
                <Image
                  src="/images/lalors-logo.png"
                  alt="Lalor's Precision Landscaping Logo"
                  width={40}
                  height={40}
                  className="rounded-full"
                />
              </div>
              <div>
                <h1 className="text-xl font-bold">Lalor's Precision Landscaping</h1>
                <p className="text-sm opacity-90">& Junk Removal</p>
              </div>
            </Link>
            <div className="hidden md:flex space-x-6">
              <Link href="/" className="hover:text-secondary transition-colors">
                Home
              </Link>
              <Link href="/services" className="text-secondary font-semibold">
                Services
              </Link>
              <Link href="/contact" className="hover:text-secondary transition-colors">
                Contact
              </Link>
            </div>
            <Button variant="secondary" size="sm">
              <Phone className="h-4 w-4 mr-2" />
              Call Now
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="bg-primary text-primary-foreground py-16">
        <div className="container mx-auto px-4 text-center">
          <Badge variant="secondary" className="mb-6 text-lg px-4 py-2">
            Complete Service Portfolio
          </Badge>
          <h1 className="text-4xl md:text-6xl font-bold mb-6 text-balance">
            Our <span className="text-secondary">Professional</span> Services
          </h1>
          <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto text-balance leading-relaxed">
            From comprehensive landscaping to efficient junk removal, we provide precise and professional services
            tailored to your needs.
          </p>
        </div>
      </section>

      {/* Landscaping Services */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Landscaping Services</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-balance">
              Transform your outdoor space with our comprehensive landscaping solutions.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {landscapingServices.map((service, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-2 bg-secondary/10 rounded-lg text-secondary">{service.icon}</div>
                    <CardTitle className="text-xl">{service.name}</CardTitle>
                  </div>
                  <CardDescription className="text-base">{service.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {service.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center gap-2 text-sm">
                        <CheckCircle className="h-4 w-4 text-secondary flex-shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Maintenance Services */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Maintenance & Specialty Services</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-balance">
              Keep your property in perfect condition with our specialized maintenance services.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {maintenanceServices.map((service, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-2 bg-secondary/10 rounded-lg text-secondary">{service.icon}</div>
                    <CardTitle className="text-lg">{service.name}</CardTitle>
                  </div>
                  <CardDescription className="text-sm">{service.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {service.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center gap-2 text-xs">
                        <CheckCircle className="h-3 w-3 text-secondary flex-shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Junk Removal Services */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Junk Removal Services</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-balance">
              Efficient and responsible junk removal for residential and commercial properties.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {junkRemovalServices.map((service, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-2 bg-secondary/10 rounded-lg text-secondary">{service.icon}</div>
                    <CardTitle className="text-lg">{service.name}</CardTitle>
                  </div>
                  <CardDescription className="text-sm">{service.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {service.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center gap-2 text-xs">
                        <CheckCircle className="h-3 w-3 text-secondary flex-shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Service Areas */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Service Areas</h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto text-balance">
            We proudly serve the greater El Paso area with reliable, professional services.
          </p>
          <div className="flex flex-wrap justify-center gap-4 mb-8">
            <Badge variant="outline" className="text-lg px-4 py-2">
              <MapPin className="h-4 w-4 mr-2" />
              El Paso, TX
            </Badge>
            <Badge variant="outline" className="text-lg px-4 py-2">
              <MapPin className="h-4 w-4 mr-2" />
              Las Cruces, NM
            </Badge>
            <Badge variant="outline" className="text-lg px-4 py-2">
              <MapPin className="h-4 w-4 mr-2" />
              Fabens, TX
            </Badge>
          </div>
          <p className="text-muted-foreground mb-8">
            Don't see your area listed? Contact us to discuss service availability in your location.
          </p>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-primary text-primary-foreground py-20">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-balance">Ready to Get Started?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto text-balance leading-relaxed">
            Contact Dawson today for a free consultation and quote. Experience the precision and professionalism that
            sets us apart.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary" className="text-lg px-8 py-4">
              Get Free Quote
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="text-lg px-8 py-4 border-secondary text-secondary hover:bg-secondary hover:text-primary bg-transparent"
            >
              <Phone className="h-4 w-4 mr-2" />
              Call 515-293-0949
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-muted py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 text-center md:text-left">
            <div>
              <h3 className="font-bold text-lg mb-4">Lalor's Precision Landscaping</h3>
              <p className="text-muted-foreground mb-4">
                Professional landscaping and junk removal services in the El Paso area.
              </p>
              <p className="text-sm text-muted-foreground">Precise & professional every time</p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Contact Info</h4>
              <div className="space-y-2 text-sm">
                <p className="flex items-center justify-center md:justify-start gap-2">
                  <Phone className="h-4 w-4" />
                  515-293-0949
                </p>
                <p className="flex items-center justify-center md:justify-start gap-2">
                  <Mail className="h-4 w-4" />
                  Lalorsprecisionlandscaping@gmail.com
                </p>
                <p className="flex items-center justify-center md:justify-start gap-2">
                  <MapPin className="h-4 w-4" />
                  Serving El Paso, Las Cruces, Fabens
                </p>
              </div>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <div className="text-sm space-y-1">
                <Link href="/" className="block hover:text-secondary transition-colors">
                  Home
                </Link>
                <Link href="/services" className="block hover:text-secondary transition-colors">
                  Services
                </Link>
                <Link href="/contact" className="block hover:text-secondary transition-colors">
                  Contact
                </Link>
              </div>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Follow Us</h4>
              <div className="flex justify-center md:justify-start mb-4">
                <SocialMediaLinks variant="footer" />
              </div>
              <p className="text-xs text-muted-foreground">Follow us for landscaping tips and project updates!</p>
            </div>
          </div>
          <div className="border-t border-border mt-8 pt-8 text-center text-sm text-muted-foreground">
            <p>&copy; 2024 Lalor's Precision Landscaping & Junk Removal. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
