"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Phone, Mail, MapPin, Star, Leaf, Trash2, Scissors, Menu, X, ArrowRight } from "lucide-react"
import Image from "next/image"
import PhotoGallery from "@/components/photo-gallery"
import SocialMediaLinks from "@/components/social-media-links"
import { SocialProofSection } from "@/components/social-proof-section"
import { useState } from "react"

export default function HomePage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const scrollToForm = () => {
    const formElement = document.getElementById("contact")
    if (formElement) {
      formElement.scrollIntoView({ behavior: "smooth" })
    }
  }

  const handleCall = () => {
    window.location.href = "tel:515-293-0949"
  }

  const services = [
    {
      icon: <Leaf className="h-8 w-8" />,
      title: "Landscaping Services",
      description: "Complete lawn care including mowing, weeding, raking, and edging",
      items: ["Mowing", "Weeding", "Raking", "Edging", "Mulching", "Planting"],
    },
    {
      icon: <Trash2 className="h-8 w-8" />,
      title: "Junk Removal",
      description: "Professional junk removal and cleanup services",
      items: ["Residential cleanup", "Brush cleanup", "Pet cleanup", "General hauling"],
    },
    {
      icon: <Scissors className="h-8 w-8" />,
      title: "Maintenance & Care",
      description: "Specialized maintenance services for your property",
      items: ["Pruning", "Tilling", "Gutter cleaning", "Power washing"],
    },
  ]

  const testimonials = [
    {
      name: "Sarah Johnson",
      location: "El Paso, TX",
      rating: 5,
      text: "Dawson and his team transformed our backyard completely. Professional, punctual, and precise work every time!",
    },
    {
      name: "Mike Rodriguez",
      location: "Las Cruces, NM",
      rating: 5,
      text: "Best junk removal service in the area. They cleaned out our garage efficiently and left everything spotless.",
    },
    {
      name: "Lisa Chen",
      location: "Fabens, TX",
      rating: 5,
      text: "Regular lawn maintenance has never been easier. Dawson's team is reliable and does excellent work.",
    },
  ]

  const galleryImages = [
    {
      id: "1",
      src: "https://i.pinimg.com/1200x/16/c7/01/16c70164847c1bc8b052e5f028944032.jpg",
      alt: "Beautiful landscaped front yard transformation",
      category: "Landscaping",
      title: "Front Yard Transformation",
      description: "Complete lawn renovation with new sod, flower beds, and edging",
    },
    {
      id: "2",
      src: "https://i.pinimg.com/1200x/26/98/2c/26982cee140b3d8f70b2a71253a56083.jpg",
      alt: "Garage cleanout before and after",
      category: "Junk Removal",
      title: "Garage Cleanout",
      description: "Full garage junk removal and organization service",
    },
    {
      id: "3",
      src: "https://i.pinimg.com/1200x/ed/ae/72/edae72f5b049d2f31ba35f75f9d12f0f.jpg",
      alt: "Professional lawn mowing with striped pattern",
      category: "Lawn Care",
      title: "Precision Lawn Mowing",
      description: "Weekly lawn maintenance with professional striping",
    },
    {
      id: "4",
      src: "https://i.pinimg.com/736x/4b/dc/a0/4bdca0f6cd72d74462b18f7679c32573.jpg",
      alt: "Mulched garden beds with flowers",
      category: "Landscaping",
      title: "Garden Bed Installation",
      description: "New mulched beds with seasonal plantings",
    },
    {
      id: "5",
      src: "https://i.pinimg.com/1200x/11/37/fd/1137fd434941013a3f0673057bf6bc52.jpg",
      alt: "Power washed driveway",
      category: "Maintenance",
      title: "Driveway Power Washing",
      description: "Professional pressure washing restoration",
    },
    {
      id: "6",
      src: "https://i.pinimg.com/1200x/16/c7/01/16c70164847c1bc8b052e5f028944032.jpg",
      alt: "Professionally pruned trees and shrubs",
      category: "Maintenance",
      title: "Tree & Shrub Pruning",
      description: "Seasonal pruning for healthy growth and appearance",
    },
  ]

  const galleryCategories = ["Landscaping", "Junk Removal", "Lawn Care", "Maintenance"]

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation - Enhanced for mobile with hamburger menu */}
      <nav className="bg-primary text-primary-foreground sticky top-0 z-50">
        <div className="container mx-auto px-4 py-3 md:py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2 md:space-x-3">
              <div className="w-10 h-10 md:w-12 md:h-12 bg-secondary rounded-full flex items-center justify-center">
                <Image
                  src="/images/lalors-logo.png"
                  alt="Lalor's Precision Landscaping Logo"
                  width={32}
                  height={32}
                  className="md:w-10 md:h-10 rounded-full"
                />
              </div>
              
            </div>

            <div className="hidden lg:flex space-x-6">
              <a href="#home" className="hover:text-secondary transition-colors">
                Home
              </a>
              <a href="#about" className="hover:text-secondary transition-colors">
                About
              </a>
              <a href="#services" className="hover:text-secondary transition-colors">
                Services
              </a>
              <a href="#gallery" className="hover:text-secondary transition-colors">
                Gallery
              </a>
              <a href="#contact" className="hover:text-secondary transition-colors">
                Contact
              </a>
              <SocialMediaLinks variant="header" />
            </div>

            <div className="flex items-center gap-2">
              <Button variant="secondary" size="sm" className="text-xs md:text-sm px-3 md:px-4" onClick={handleCall}>
                <Phone className="h-3 w-3 md:h-4 md:w-4 mr-1 md:mr-2" />
                <span className="hidden sm:inline">Call Now</span>
                <span className="sm:hidden">Call</span>
              </Button>

              <Button
                variant="ghost"
                size="sm"
                className="lg:hidden text-primary-foreground"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              >
                {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </Button>
            </div>
          </div>

          {mobileMenuOpen && (
            <div className="lg:hidden mt-4 pb-4 border-t border-secondary/20">
              <div className="flex flex-col space-y-3 pt-4">
                <a
                  href="#home"
                  className="hover:text-secondary transition-colors"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Home
                </a>
                <a
                  href="#about"
                  className="hover:text-secondary transition-colors"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  About
                </a>
                <a
                  href="#services"
                  className="hover:text-secondary transition-colors"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Services
                </a>
                <a
                  href="#gallery"
                  className="hover:text-secondary transition-colors"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Gallery
                </a>
                <a
                  href="#contact"
                  className="hover:text-secondary transition-colors"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Contact
                </a>
                <div className="pt-2">
                  <SocialMediaLinks variant="header" />
                </div>
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section - Removed business name text */}
      <section
        id="home"
        className="relative bg-primary text-primary-foreground py-16 md:py-20 overflow-hidden"
        style={{
          backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0.5)), url('https://i.pinimg.com/736x/4f/af/8e/4faf8eab7bcb107e070a932326b53f7b.jpg')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      >
        <div className="container mx-auto px-4 text-center relative z-10">
          <Badge variant="secondary" className="mb-4 md:mb-6 text-sm md:text-lg px-3 md:px-4 py-1 md:py-2">
            Serving El Paso • Las Cruces • Fabens
          </Badge>
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-bold mb-4 md:mb-6 text-balance">
            Precise & Professional
            <span className="block text-secondary">Every Time</span>
          </h1>
          <p className="text-lg md:text-xl lg:text-2xl mb-6 md:mb-8 max-w-3xl mx-auto text-balance leading-relaxed px-4">
            Transform your outdoor space with our comprehensive landscaping and junk removal services. Quality work you
            can trust, delivered with precision.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 md:gap-4 justify-center px-4">
            <Button
              size="lg"
              variant="secondary"
              className="text-base md:text-lg px-6 md:px-8 py-3 md:py-4"
              onClick={scrollToForm}
            >
              Get Free Quote
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="text-base md:text-lg px-6 md:px-8 py-3 md:py-4 border-secondary text-secondary hover:bg-secondary hover:text-primary bg-transparent"
              onClick={() => document.getElementById("services")?.scrollIntoView({ behavior: "smooth" })}
            >
              View Services
            </Button>
          </div>
          <div className="mt-8 md:mt-12 flex flex-col sm:flex-row items-center justify-center gap-4 md:gap-6 text-xs md:text-sm px-4">
            <div className="flex items-center gap-2">
              <Phone className="h-3 w-3 md:h-4 md:w-4" />
              <span>515-293-0949</span>
            </div>
            <div className="flex items-center gap-2">
              <Mail className="h-3 w-3 md:h-4 md:w-4" />
              <span className="text-center break-all sm:break-normal">Lalorsprecisionlandscaping@gmail.com</span>
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="py-16 md:py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-8 md:gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 md:mb-6">About Dawson Lalor</h2>
              <p className="text-lg md:text-xl text-muted-foreground mb-6 leading-relaxed">
                With years of experience in landscaping and property maintenance, Dawson Lalor founded Lalor's Precision
                Landscaping with a simple mission: deliver precise, professional service every time.
              </p>
              <div className="space-y-4 mb-6">
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-secondary rounded-full mt-3 flex-shrink-0"></div>
                  <p className="text-muted-foreground">
                    <strong className="text-foreground">Licensed & Insured:</strong> Fully licensed and insured for your
                    peace of mind
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-secondary rounded-full mt-3 flex-shrink-0"></div>
                  <p className="text-muted-foreground">
                    <strong className="text-foreground">Local Expertise:</strong> Deep knowledge of El Paso area
                    landscaping needs
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-secondary rounded-full mt-3 flex-shrink-0"></div>
                  <p className="text-muted-foreground">
                    <strong className="text-foreground">Quality Guarantee:</strong> We stand behind every job with our
                    satisfaction guarantee
                  </p>
                </div>
              </div>
              <Button
                size="lg"
                className="bg-secondary text-secondary-foreground hover:bg-secondary/90"
                onClick={scrollToForm}
              >
                Get Your Free Quote
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
            <div className="relative">
              <div className="aspect-square rounded-lg overflow-hidden bg-muted">
                <Image
                  src="https://i.pinimg.com/736x/4f/af/8e/4faf8eab7bcb107e070a932326b53f7b.jpg"
                  alt="Dawson Lalor working on landscaping project"
                  width={600}
                  height={600}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 bg-secondary text-secondary-foreground p-6 rounded-lg shadow-lg">
                <div className="text-center">
                  <div className="text-2xl font-bold">5+</div>
                  <div className="text-sm">Years Experience</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section - Added CTAs to service cards */}
      <section id="services" className="py-16 md:py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 md:mb-6">Our Services</h2>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto text-balance px-4">
              From complete landscaping to professional junk removal, we handle it all with precision and care.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 mb-12 md:mb-16">
            {services.map((service, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                <CardHeader className="pb-4">
                  <div className="mx-auto mb-3 md:mb-4 p-2 md:p-3 bg-secondary/10 rounded-full w-fit text-secondary">
                    {service.icon}
                  </div>
                  <CardTitle className="text-xl md:text-2xl">{service.title}</CardTitle>
                  <CardDescription className="text-sm md:text-base">{service.description}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex flex-wrap gap-2 justify-center">
                    {service.items.map((item, itemIndex) => (
                      <Badge key={itemIndex} variant="outline" className="text-xs md:text-sm">
                        {item}
                      </Badge>
                    ))}
                  </div>
                  <Button
                    variant="outline"
                    className="w-full mt-4 border-secondary text-secondary hover:bg-secondary hover:text-secondary-foreground bg-transparent"
                    onClick={scrollToForm}
                  >
                    Get Quote for {service.title}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center">
            <p className="text-base md:text-lg text-muted-foreground mb-4 md:mb-6 px-4">
              And much more! Contact us for custom services.
            </p>
            <Button
              size="lg"
              className="bg-secondary text-secondary-foreground hover:bg-secondary/90"
              onClick={() => window.open("/services", "_blank")}
            >
              See All Services
            </Button>
          </div>
        </div>
      </section>

      {/* Gallery Section - Mobile optimized */}
      <section id="gallery" className="py-16 md:py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 md:mb-6">Our Work Gallery</h2>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto text-balance px-4">
              See the quality and precision of our work through these recent projects in the El Paso area.
            </p>
          </div>

          <PhotoGallery images={galleryImages} categories={galleryCategories} />
        </div>
      </section>

      {/* Testimonials Section - Mobile optimized */}
      <section className="py-16 md:py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 md:mb-6">What Our Clients Say</h2>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto text-balance px-4">
              Don't just take our word for it. Here's what our satisfied customers have to say.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="text-center">
                <CardHeader className="pb-4">
                  <div className="flex justify-center mb-3 md:mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 md:h-5 md:w-5 fill-secondary text-secondary" />
                    ))}
                  </div>
                  <CardDescription className="text-sm md:text-base italic text-balance px-2">
                    "{testimonial.text}"
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <CardTitle className="text-base md:text-lg">{testimonial.name}</CardTitle>
                  <p className="text-xs md:text-sm text-muted-foreground flex items-center justify-center gap-1 mt-1">
                    <MapPin className="h-3 w-3" />
                    {testimonial.location}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Social Proof Section */}
      <SocialProofSection />

      {/* Contact Form Section - New addition */}
      <section id="contact" className="py-16 md:py-20 bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 md:mb-6">Get Your Free Quote</h2>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto text-balance px-4">
              Ready to transform your outdoor space? Fill out the form below and we'll get back to you within 24 hours.
            </p>
          </div>

          <div className="max-w-2xl mx-auto">
            <Card>
              <CardHeader>
                <CardTitle className="text-2xl text-center">Request a Quote</CardTitle>
                <CardDescription className="text-center">
                  Tell us about your project and we'll provide a detailed estimate
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">First Name *</label>
                    <input
                      type="text"
                      className="w-full px-3 py-2 border border-input rounded-md focus:outline-none focus:ring-2 focus:ring-ring"
                      placeholder="Enter your first name"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Last Name *</label>
                    <input
                      type="text"
                      className="w-full px-3 py-2 border border-input rounded-md focus:outline-none focus:ring-2 focus:ring-ring"
                      placeholder="Enter your last name"
                      required
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Phone Number *</label>
                    <input
                      type="tel"
                      className="w-full px-3 py-2 border border-input rounded-md focus:outline-none focus:ring-2 focus:ring-ring"
                      placeholder="(555) 123-4567"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Email Address *</label>
                    <input
                      type="email"
                      className="w-full px-3 py-2 border border-input rounded-md focus:outline-none focus:ring-2 focus:ring-ring"
                      placeholder="your@email.com"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium">Service Address *</label>
                  <input
                    type="text"
                    className="w-full px-3 py-2 border border-input rounded-md focus:outline-none focus:ring-2 focus:ring-ring"
                    placeholder="Street address where service is needed"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium">Services Needed *</label>
                  <div className="grid grid-cols-2 gap-2 text-sm">
                    {[
                      "Lawn Mowing",
                      "Landscaping",
                      "Junk Removal",
                      "Weeding",
                      "Raking",
                      "Edging",
                      "Mulching",
                      "Planting",
                      "Pruning",
                      "Power Washing",
                      "Gutter Cleaning",
                      "Other",
                    ].map((service) => (
                      <label key={service} className="flex items-center space-x-2">
                        <input type="checkbox" className="rounded" />
                        <span>{service}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium">Project Description</label>
                  <textarea
                    className="w-full px-3 py-2 border border-input rounded-md focus:outline-none focus:ring-2 focus:ring-ring min-h-[100px]"
                    placeholder="Please describe your project in detail, including any specific requirements or preferences..."
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium">Preferred Timeline</label>
                  <select className="w-full px-3 py-2 border border-input rounded-md focus:outline-none focus:ring-2 focus:ring-ring">
                    <option value="">Select timeline</option>
                    <option value="asap">As soon as possible</option>
                    <option value="week">Within a week</option>
                    <option value="month">Within a month</option>
                    <option value="flexible">I'm flexible</option>
                  </select>
                </div>

                <Button className="w-full bg-secondary text-secondary-foreground hover:bg-secondary/90 py-3">
                  Submit Quote Request
                </Button>

                <p className="text-xs text-muted-foreground text-center">
                  By submitting this form, you agree to be contacted by Lalor's Precision Landscaping regarding your
                  quote request.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section - Made button functional */}
      <section className="bg-primary text-primary-foreground py-16 md:py-20">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 md:mb-6 text-balance">
            Ready to Transform Your Space?
          </h2>
          <p className="text-lg md:text-xl mb-6 md:mb-8 max-w-2xl mx-auto text-balance leading-relaxed px-4">
            Get your free quote today and experience the precision and professionalism that sets us apart.
          </p>
          <Button
            size="lg"
            variant="secondary"
            className="text-base md:text-lg px-6 md:px-8 py-3 md:py-4"
            onClick={scrollToForm}
          >
            Contact Dawson Today
          </Button>
        </div>
      </section>

      {/* Footer - Mobile optimized */}
      <footer className="bg-muted py-8 md:py-12">
        <div className="container mx-auto px-4">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 text-center sm:text-left">
            <div className="sm:col-span-2 lg:col-span-1">
              <h3 className="font-bold text-lg mb-3 md:mb-4">Lalor's Precision Landscaping</h3>
              <p className="text-muted-foreground mb-3 md:mb-4 text-sm md:text-base">
                Professional landscaping and junk removal services in the El Paso area.
              </p>
              <p className="text-xs md:text-sm text-muted-foreground">Precise & professional every time</p>
            </div>
            <div>
              <h4 className="font-semibold mb-3 md:mb-4">Contact Info</h4>
              <div className="space-y-2 text-sm">
                <p className="flex items-center justify-center sm:justify-start gap-2">
                  <Phone className="h-4 w-4" />
                  515-293-0949
                </p>
                <p className="flex items-center justify-center sm:justify-start gap-2">
                  <Mail className="h-4 w-4" />
                  <span className="break-all sm:break-normal">Lalorsprecisionlandscaping@gmail.com</span>
                </p>
                <p className="flex items-center justify-center sm:justify-start gap-2">
                  <MapPin className="h-4 w-4" />
                  Serving El Paso, Las Cruces, Fabens
                </p>
              </div>
            </div>
            <div>
              <h4 className="font-semibold mb-3 md:mb-4">Services</h4>
              <div className="text-sm space-y-1">
                <p>Landscaping & Lawn Care</p>
                <p>Junk Removal</p>
                <p>Property Maintenance</p>
                <p>Power Washing</p>
              </div>
            </div>
            <div>
              <h4 className="font-semibold mb-3 md:mb-4">Follow Us</h4>
              <div className="flex justify-center sm:justify-start mb-3 md:mb-4">
                <SocialMediaLinks variant="footer" />
              </div>
              <p className="text-xs text-muted-foreground">
                Follow us for landscaping tips, project updates, and special offers!
              </p>
            </div>
          </div>
          <div className="border-t border-border mt-6 md:mt-8 pt-6 md:pt-8 text-center text-xs md:text-sm text-muted-foreground">
            <p>&copy; 2024 Lalor's Precision Landscaping & Junk Removal. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
