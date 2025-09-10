"use client"

import type React from "react"
import { useState } from "react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Badge } from "@/components/ui/badge"
import { Phone, Mail, MapPin, Clock, Send, CheckCircle } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import SocialMediaLinks from "@/components/social-media-links"

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    serviceType: "",
    propertySize: "",
    message: "",
    urgency: "",
    services: [] as string[],
  })

  const [isSubmitted, setIsSubmitted] = useState(false)

  const serviceOptions = [
    "Lawn Mowing",
    "Weeding & Garden Care",
    "Raking & Leaf Removal",
    "Edging & Trimming",
    "Mulching",
    "Planting Services",
    "Pruning & Tree Care",
    "Tilling & Soil Prep",
    "Gutter Cleaning",
    "Power Washing",
    "Junk Removal",
    "Yard Waste Removal",
    "Pet Cleanup",
    "Construction Debris",
  ]

  const handleServiceChange = (service: string, checked: boolean) => {
    if (checked) {
      setFormData((prev) => ({
        ...prev,
        services: [...prev.services, service],
      }))
    } else {
      setFormData((prev) => ({
        ...prev,
        services: prev.services.filter((s) => s !== service),
      }))
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Here you would typically send the form data to your backend
    console.log("Form submitted:", formData)
    setIsSubmitted(true)
  }

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Card className="max-w-md mx-auto text-center">
          <CardHeader>
            <div className="mx-auto mb-4 p-3 bg-secondary/10 rounded-full w-fit">
              <CheckCircle className="h-8 w-8 text-secondary" />
            </div>
            <CardTitle className="text-2xl">Thank You!</CardTitle>
            <CardDescription>
              Your quote request has been submitted successfully. Dawson will contact you within 24 hours.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button onClick={() => setIsSubmitted(false)} className="w-full">
              Submit Another Request
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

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
              <Link href="/services" className="hover:text-secondary transition-colors">
                Services
              </Link>
              <Link href="/contact" className="text-secondary font-semibold">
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
            Get Your Free Quote
          </Badge>
          <h1 className="text-4xl md:text-6xl font-bold mb-6 text-balance">
            Contact <span className="text-secondary">Dawson</span> Today
          </h1>
          <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto text-balance leading-relaxed">
            Ready to transform your outdoor space? Get in touch for a free consultation and personalized quote.
          </p>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Contact Form */}
            <div className="lg:col-span-2">
              <Card>
                <CardHeader>
                  <CardTitle className="text-2xl">Request a Free Quote</CardTitle>
                  <CardDescription>
                    Fill out the form below and Dawson will get back to you within 24 hours with a personalized quote.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Personal Information */}
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="name">Full Name *</Label>
                        <Input
                          id="name"
                          value={formData.name}
                          onChange={(e) => handleInputChange("name", e.target.value)}
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="email">Email Address *</Label>
                        <Input
                          id="email"
                          type="email"
                          value={formData.email}
                          onChange={(e) => handleInputChange("email", e.target.value)}
                          required
                        />
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="phone">Phone Number *</Label>
                        <Input
                          id="phone"
                          type="tel"
                          value={formData.phone}
                          onChange={(e) => handleInputChange("phone", e.target.value)}
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="address">Property Address</Label>
                        <Input
                          id="address"
                          value={formData.address}
                          onChange={(e) => handleInputChange("address", e.target.value)}
                          placeholder="City, State"
                        />
                      </div>
                    </div>

                    {/* Service Details */}
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="serviceType">Primary Service Type *</Label>
                        <Select
                          value={formData.serviceType}
                          onValueChange={(value) => handleInputChange("serviceType", value)}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Select primary service" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="landscaping">Landscaping Services</SelectItem>
                            <SelectItem value="junk-removal">Junk Removal</SelectItem>
                            <SelectItem value="maintenance">Property Maintenance</SelectItem>
                            <SelectItem value="combination">Combination Services</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="propertySize">Property Size</Label>
                        <Select
                          value={formData.propertySize}
                          onValueChange={(value) => handleInputChange("propertySize", value)}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Select property size" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="small">Small (Under 0.25 acres)</SelectItem>
                            <SelectItem value="medium">Medium (0.25 - 0.5 acres)</SelectItem>
                            <SelectItem value="large">Large (0.5 - 1 acre)</SelectItem>
                            <SelectItem value="xl">Extra Large (Over 1 acre)</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="urgency">Timeline</Label>
                      <Select value={formData.urgency} onValueChange={(value) => handleInputChange("urgency", value)}>
                        <SelectTrigger>
                          <SelectValue placeholder="When do you need this completed?" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="asap">As soon as possible</SelectItem>
                          <SelectItem value="week">Within a week</SelectItem>
                          <SelectItem value="month">Within a month</SelectItem>
                          <SelectItem value="flexible">I'm flexible</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    {/* Services Needed */}
                    <div className="space-y-4">
                      <Label>Services Needed (Select all that apply)</Label>
                      <div className="grid md:grid-cols-2 gap-3">
                        {serviceOptions.map((service) => (
                          <div key={service} className="flex items-center space-x-2">
                            <Checkbox
                              id={service}
                              checked={formData.services.includes(service)}
                              onCheckedChange={(checked) => handleServiceChange(service, checked as boolean)}
                            />
                            <Label htmlFor={service} className="text-sm font-normal">
                              {service}
                            </Label>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Message */}
                    <div className="space-y-2">
                      <Label htmlFor="message">Additional Details</Label>
                      <Textarea
                        id="message"
                        value={formData.message}
                        onChange={(e) => handleInputChange("message", e.target.value)}
                        placeholder="Please describe your project in detail, including any specific requirements or preferences..."
                        rows={4}
                      />
                    </div>

                    <Button type="submit" size="lg" className="w-full">
                      <Send className="h-4 w-4 mr-2" />
                      Submit Quote Request
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>

            {/* Contact Information */}
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Contact Information</CardTitle>
                  <CardDescription>Get in touch directly with Dawson</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-secondary/10 rounded-lg">
                      <Phone className="h-5 w-5 text-secondary" />
                    </div>
                    <div>
                      <p className="font-semibold">Phone</p>
                      <p className="text-muted-foreground">515-293-0949</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-secondary/10 rounded-lg">
                      <Mail className="h-5 w-5 text-secondary" />
                    </div>
                    <div>
                      <p className="font-semibold">Email</p>
                      <p className="text-muted-foreground text-sm">Lalorsprecisionlandscaping@gmail.com</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-secondary/10 rounded-lg">
                      <MapPin className="h-5 w-5 text-secondary" />
                    </div>
                    <div>
                      <p className="font-semibold">Service Areas</p>
                      <p className="text-muted-foreground text-sm">El Paso, Las Cruces, Fabens</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Business Hours</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-center gap-3">
                    <Clock className="h-4 w-4 text-secondary" />
                    <div className="flex-1">
                      <div className="flex justify-between">
                        <span className="text-sm">Monday - Friday</span>
                        <span className="text-sm font-semibold">7:00 AM - 6:00 PM</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Clock className="h-4 w-4 text-secondary" />
                    <div className="flex-1">
                      <div className="flex justify-between">
                        <span className="text-sm">Saturday</span>
                        <span className="text-sm font-semibold">8:00 AM - 4:00 PM</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Clock className="h-4 w-4 text-secondary" />
                    <div className="flex-1">
                      <div className="flex justify-between">
                        <span className="text-sm">Sunday</span>
                        <span className="text-sm font-semibold">Emergency Only</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Why Choose Us?</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-secondary" />
                    <span className="text-sm">Free consultations & quotes</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-secondary" />
                    <span className="text-sm">Licensed & insured</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-secondary" />
                    <span className="text-sm">Satisfaction guaranteed</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-secondary" />
                    <span className="text-sm">Local El Paso business</span>
                  </div>
                </CardContent>
              </Card>
            </div>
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
