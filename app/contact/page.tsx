"use client"

import type React from "react"

import { useState, useEffect } from "react"
import Header from "@/components/layout/header"
import Footer from "@/components/layout/footer"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Phone, Mail, MapPin, Clock } from "lucide-react"

const clarityOptions = [
  "IF (Internally Flawless)",
  "VVS1 (Very, Very Slightly Included 1)",
  "VVS2 (Very, Very Slightly Included 2)",
  "VS1 (Very Slightly Included 1)",
  "VS2 (Very Slightly Included 2)",
  "SI1 (Slightly Included 1)",
  "SI2 (Slightly Included 2)",
]

const shapeOptions = [
  "Round Cut",
  "Pear shaped tsavorite cut",
  "Trilliant shaped tsavorite cut",
  "Oval shaped tsavorite cut",
  "Emerald shaped tsavorite cut",
  "Cushion shaped tsavorite cut",
]

interface FormData {
  name: string
  email: string
  dimensions: string
  clarity: string
  shapes: string
  message: string
}

interface FormErrors {
  name?: string
  email?: string
  message?: string
}

export default function ContactPage() {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    dimensions: "",
    clarity: "",
    shapes: "",
    message: "",
  })

  const [errors, setErrors] = useState<FormErrors>({})
  const [touchedFields, setTouchedFields] = useState<Set<string>>(new Set())
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)

  // Auto-hide message after 10 seconds
  useEffect(() => {
    if (message) {
      const timer = setTimeout(() => {
        setMessage(null)
      }, 10000)
      return () => clearTimeout(timer)
    }
  }, [message])

  const validateField = (name: string, value: string): string | undefined => {
    switch (name) {
      case "name":
        if (!value.trim()) return "Name is required"
        if (value.trim().length < 2) return "Name must be at least 2 characters"
        return undefined
      case "email":
        if (!value.trim()) return "Email is required"
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
        if (!emailRegex.test(value)) return "Please enter a valid email address"
        return undefined
      case "message":
        if (!value.trim()) return "Message is required"
        if (value.trim().length < 10) return "Message must be at least 10 characters"
        return undefined
      default:
        return undefined
    }
  }

  const handleInputChange = (name: string, value: string) => {
    setFormData((prev) => ({ ...prev, [name]: value }))

    // Validate field if it has been touched
    if (touchedFields.has(name)) {
      const error = validateField(name, value)
      setErrors((prev) => ({ ...prev, [name]: error }))
    }
  }

  const handleBlur = (name: string) => {
    setTouchedFields((prev) => new Set(prev).add(name))
    const error = validateField(name, formData[name as keyof FormData])
    setErrors((prev) => ({ ...prev, [name]: error }))
  }

  const isFormValid = () => {
    const requiredFields = ["name", "email", "message"]
    return requiredFields.every((field) => {
      const value = formData[field as keyof FormData]
      return value.trim() && !validateField(field, value)
    })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      const response = await fetch("/api/contact.php", {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: new URLSearchParams({
          name: formData.name,
          email: formData.email,
          dimensions: formData.dimensions,
          clarity: formData.clarity,
          shapes: formData.shapes,
          message: formData.message,
        }),
      })

      if (response.ok) {
        setMessage({
          type: "success",
          text: "Thank you for your inquiry! We will get back to you within 24 hours.",
        })
        // Reset form
        setFormData({
          name: "",
          email: "",
          dimensions: "",
          clarity: "",
          shapes: "",
          message: "",
        })
        setTouchedFields(new Set())
        setErrors({})
      } else {
        throw new Error("Failed to send message")
      }
    } catch (error) {
      setMessage({
        type: "error",
        text: "Failed to send message. Please try again later.",
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen bg-white">
      <Header />

      {/* Hero Section */}
      <section className="py-24 bg-gradient-to-br from-emerald-800 via-emerald-700 to-emerald-600 relative overflow-hidden">
        <div className="absolute inset-0">
          <div
            className="absolute inset-0 opacity-20 bg-cover bg-center"
            style={{ backgroundImage: "url(/shop3.jpg)" }}
          />
          <div className="absolute inset-0 bg-emerald-800/50" />
          <div
            className="absolute inset-0 opacity-10"
            style={{
              backgroundImage: `
                radial-gradient(circle at 25% 25%, rgba(255,255,255,0.1) 2px, transparent 2px),
                radial-gradient(circle at 75% 75%, rgba(255,255,255,0.1) 2px, transparent 2px)
              `,
              backgroundSize: "100px 100px",
              animation: "float 20s ease-in-out infinite",
            }}
          />
        </div>

        <div className="relative z-10 container mx-auto px-4 text-center">
          <div className="gem-icon w-20 h-20 bg-gradient-to-br from-emerald-400 to-emerald-800 transform rotate-45 mx-auto mb-8 shadow-2xl relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-transparent via-white/30 to-transparent transform -translate-x-full animate-shine" />
          </div>
          <h1 className="text-5xl md:text-6xl font-bold text-white font-serif mb-6">Contact Us</h1>
          <p className="text-xl text-white/90 max-w-3xl mx-auto">
            Ready to discover premium Tsavorite gemstones? Get in touch with us for inquiries, custom orders, and more
            information.
          </p>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="py-24 bg-gradient-to-br from-emerald-50 to-green-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div
              className="bg-white p-8 rounded-lg shadow-xl border border-emerald-100"
              style={{
                clipPath: "polygon(15px 0%, 100% 0%, calc(100% - 15px) 100%, 0% 100%)",
              }}
            >
              <h2 className="text-2xl font-bold text-gray-900 font-serif mb-6">Get In Touch</h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Input
                      placeholder="Your Name *"
                      value={formData.name}
                      onChange={(e) => handleInputChange("name", e.target.value)}
                      onBlur={() => handleBlur("name")}
                      className={`bg-gray-50 border-gray-300 text-gray-900 placeholder-gray-500 focus:border-emerald-600 focus:ring-emerald-600 ${
                        errors.name ? "border-red-500" : ""
                      }`}
                    />
                    {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
                  </div>
                  <div>
                    <Input
                      type="email"
                      placeholder="Your Email *"
                      value={formData.email}
                      onChange={(e) => handleInputChange("email", e.target.value)}
                      onBlur={() => handleBlur("email")}
                      className={`bg-gray-50 border-gray-300 text-gray-900 placeholder-gray-500 focus:border-emerald-600 focus:ring-emerald-600 ${
                        errors.email ? "border-red-500" : ""
                      }`}
                    />
                    {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
                  </div>
                </div>

                <div>
                  <Input
                    placeholder="Dimensions (mm)"
                    value={formData.dimensions}
                    onChange={(e) => handleInputChange("dimensions", e.target.value)}
                    className="bg-gray-50 border-gray-300 text-gray-900 placeholder-gray-500 focus:border-emerald-600 focus:ring-emerald-600"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Select value={formData.clarity} onValueChange={(value) => handleInputChange("clarity", value)}>
                      <SelectTrigger className="bg-gray-50 border-gray-300 text-gray-900 focus:border-emerald-600 focus:ring-emerald-600">
                        <SelectValue placeholder="Select Clarity" />
                      </SelectTrigger>
                      <SelectContent className="bg-white border-gray-300">
                        {clarityOptions.map((option) => (
                          <SelectItem key={option} value={option} className="text-gray-900 hover:bg-emerald-50">
                            {option}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Select value={formData.shapes} onValueChange={(value) => handleInputChange("shapes", value)}>
                      <SelectTrigger className="bg-gray-50 border-gray-300 text-gray-900 focus:border-emerald-600 focus:ring-emerald-600">
                        <SelectValue placeholder="Select Shape" />
                      </SelectTrigger>
                      <SelectContent className="bg-white border-gray-300">
                        {shapeOptions.map((option) => (
                          <SelectItem key={option} value={option} className="text-gray-900 hover:bg-emerald-50">
                            {option}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div>
                  <Textarea
                    placeholder="Your Message *"
                    rows={5}
                    value={formData.message}
                    onChange={(e) => handleInputChange("message", e.target.value)}
                    onBlur={() => handleBlur("message")}
                    className={`bg-gray-50 border-gray-300 text-gray-900 placeholder-gray-500 focus:border-emerald-600 focus:ring-emerald-600 ${
                      errors.message ? "border-red-500" : ""
                    }`}
                  />
                  {errors.message && <p className="text-red-500 text-sm mt-1">{errors.message}</p>}
                </div>

                <Button
                  type="submit"
                  disabled={!isFormValid() || isSubmitting}
                  className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? "Sending..." : "Send Message"}
                </Button>

                {/* Inline Message Display */}
                {message && (
                  <div
                    className={`mt-4 p-3 rounded-md text-sm ${
                      message.type === "success"
                        ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                        : "bg-red-50 text-red-700 border border-red-200"
                    }`}
                  >
                    {message.text}
                  </div>
                )}
              </form>
            </div>

            {/* Contact Information */}
            <div className="space-y-8">
              <div
                className="bg-white p-8 rounded-lg shadow-xl border border-emerald-100"
                style={{
                  clipPath: "polygon(15px 0%, 100% 0%, calc(100% - 15px) 100%, 0% 100%)",
                }}
              >
                <h2 className="text-2xl font-bold text-gray-900 font-serif mb-6">Contact Information</h2>
                <div className="space-y-6">
                  <div className="flex items-start space-x-4">
                    <Phone className="h-6 w-6 text-emerald-600 mt-1 flex-shrink-0" />
                    <div>
                      <h3 className="text-gray-900 font-semibold mb-2">Phone Numbers</h3>
                      <p className="text-gray-700">+254 799 445 800</p>
                      <p className="text-gray-700">+254 769 411 649</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <Mail className="h-6 w-6 text-emerald-600 mt-1 flex-shrink-0" />
                    <div>
                      <h3 className="text-gray-900 font-semibold mb-2">Email Address</h3>
                      <p className="text-gray-700">barakaminingmi4@gmail.com</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <MapPin className="h-6 w-6 text-emerald-600 mt-1 flex-shrink-0" />
                    <div>
                      <h3 className="text-gray-900 font-semibold mb-2">Address</h3>
                      <p className="text-gray-700">
                        Baraka Mining & Minerals Ltd
                        <br />
                        Voi, Taita Taveta, Kenya
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <Clock className="h-6 w-6 text-emerald-600 mt-1 flex-shrink-0" />
                    <div>
                      <h3 className="text-gray-900 font-semibold mb-2">Business Hours</h3>
                      <p className="text-gray-700">Daily: 8:00 AM to 10:00 PM</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Map */}
              <div
                className="bg-white rounded-lg shadow-xl border border-emerald-100 overflow-hidden"
                style={{
                  clipPath: "polygon(15px 0%, 100% 0%, calc(100% - 15px) 100%, 0% 100%)",
                }}
              >
                <div className="aspect-video bg-gray-100">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2308.2292165270364!2d39.68341304027766!3d-4.0456333571099945!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x184012f3ab14e4a1%3A0x6520ad3f99ae32f7!2sKarama%20Chemist!5e0!3m2!1sen!2ske!4v1664952585513!5m2!1sen!2ske"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
