'use client'

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Star, Shield, Truck, RotateCcw, Zap, Heart, Clock, Smartphone, X } from "lucide-react"
import { useState, useEffect } from "react"
import OrderForm from "@/components/forms/OrderForm"
import EmailSubscribe from "@/components/forms/EmailSubscribe"
import ReviewForm from "@/components/forms/ReviewForm"

export default function Home() {
  const [quantity, setQuantity] = useState(1)
  const [showVideo, setShowVideo] = useState(false)
  const [showOrderForm, setShowOrderForm] = useState(false)
  const [showReviewForm, setShowReviewForm] = useState(false)
  const [showEmailPopup, setShowEmailPopup] = useState(false)

  const unitPrice = 49.99
  const totalAmount = quantity * unitPrice

  // Show email popup after 30 seconds
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowEmailPopup(true)
    }, 30000)

    return () => clearTimeout(timer)
  }, [])

  // Track page view
  useEffect(() => {
    fetch('/api/analytics', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        event: 'page_view',
        page: '/',
      })
    }).catch(console.error)
  }, [])

  const handleAddToCart = () => {
    // Track add to cart event
    fetch('/api/analytics', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        event: 'add_to_cart',
        page: '/',
        metadata: { quantity, amount: totalAmount }
      })
    }).catch(console.error)

    setShowOrderForm(true)
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="border-b border-gray-100 bg-white/95 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="text-2xl font-bold text-blue-600">NeckRelief™</div>
          <div className="flex items-center gap-4">
            <div className="hidden md:flex items-center gap-2 text-sm text-gray-600">
              <Shield className="w-4 h-4" />
              30-Day Guarantee
            </div>
            <div className="hidden md:flex items-center gap-2 text-sm text-gray-600">
              <Truck className="w-4 h-4" />
              Free Shipping
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-16 md:py-24 bg-gradient-to-b from-blue-50 to-white">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <Badge className="bg-blue-100 text-blue-700 hover:bg-blue-100">
                  ⚡ 132 people are viewing this right now
                </Badge>
                <h1 className="text-4xl md:text-6xl font-bold text-gray-900 leading-tight">
                  Say Goodbye to Neck Pain in 15 Minutes
                </h1>
                <p className="text-xl text-gray-600 leading-relaxed">
                  Experience instant relaxation with NeckRelief™ – the smart neck massager trusted by thousands of professionals and students.
                </p>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 text-lg" onClick={handleAddToCart}>
                  Shop Now & Relax Today
                </Button>
                <Button 
                  variant="outline" 
                  size="lg" 
                  className="px-8 py-4 text-lg border-blue-200 text-blue-600 hover:bg-blue-50"
                  onClick={() => setShowVideo(true)}
                >
                  Watch Demo
                </Button>
              </div>

              <div className="flex items-center gap-6 pt-4">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  ))}
                  <span className="ml-2 text-gray-600">4.9/5 (2,847 reviews)</span>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="bg-gradient-to-br from-blue-100 to-blue-200 rounded-3xl p-8 relative overflow-hidden">
                <div className="w-full h-96 bg-gray-200 rounded-2xl flex items-center justify-center">
                  <div className="text-center text-gray-500">
                    <div className="w-24 h-24 bg-blue-600 rounded-full mx-auto mb-4 flex items-center justify-center">
                      <Heart className="w-12 h-12 text-white" />
                    </div>
                    <p className="text-lg font-medium">NeckRelief™ Product Image</p>
                    <p className="text-sm">Smart Heated Neck Massager</p>
                  </div>
                </div>
                <div className="absolute -top-4 -right-4 bg-red-500 text-white px-4 py-2 rounded-full text-sm font-bold transform rotate-12">
                  Save $10!
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Problem → Solution Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Stop Living with Daily Pain
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Long hours of sitting, poor posture, and stress create a cycle of neck pain and headaches. 
              NeckRelief™ breaks that cycle with targeted heat therapy and massage.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h3 className="text-2xl font-bold text-gray-900">The Problem:</h3>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-red-500 rounded-full mt-3"></div>
                  <p className="text-gray-700">Hours of desk work causing neck stiffness</p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-red-500 rounded-full mt-3"></div>
                  <p className="text-gray-700">Poor posture leading to chronic pain</p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-red-500 rounded-full mt-3"></div>
                  <p className="text-gray-700">Stress and tension building up daily</p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-red-500 rounded-full mt-3"></div>
                  <p className="text-gray-700">Expensive therapy sessions and medications</p>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <h3 className="text-2xl font-bold text-blue-600">The Solution:</h3>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-blue-500 rounded-full mt-3"></div>
                  <p className="text-gray-700">Instant relief with heat therapy and massage</p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-blue-500 rounded-full mt-3"></div>
                  <p className="text-gray-700">Portable design for home, office, or travel</p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-blue-500 rounded-full mt-3"></div>
                  <p className="text-gray-700">Doctor-inspired technology you can trust</p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-blue-500 rounded-full mt-3"></div>
                  <p className="text-gray-700">One-time investment, lifetime of relief</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Grid */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Why Choose NeckRelief™?
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="text-center p-6 border-gray-100 hover:shadow-lg transition-shadow">
              <CardContent className="space-y-4">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto">
                  <Zap className="w-8 h-8 text-blue-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900">Relieves Pain Fast</h3>
                <p className="text-gray-600">Feel relief in just 15 minutes with targeted heat therapy and vibration massage.</p>
              </CardContent>
            </Card>

            <Card className="text-center p-6 border-gray-100 hover:shadow-lg transition-shadow">
              <CardContent className="space-y-4">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto">
                  <Heart className="w-8 h-8 text-blue-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900">Improves Posture</h3>
                <p className="text-gray-600">Regular use helps strengthen neck muscles and improve your overall posture.</p>
              </CardContent>
            </Card>

            <Card className="text-center p-6 border-gray-100 hover:shadow-lg transition-shadow">
              <CardContent className="space-y-4">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto">
                  <Smartphone className="w-8 h-8 text-blue-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900">Portable & Rechargeable</h3>
                <p className="text-gray-600">Lightweight design with long-lasting battery. Use anywhere, anytime.</p>
              </CardContent>
            </Card>

            <Card className="text-center p-6 border-gray-100 hover:shadow-lg transition-shadow">
              <CardContent className="space-y-4">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto">
                  <Shield className="w-8 h-8 text-blue-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900">Doctor-Inspired Technology</h3>
                <p className="text-gray-600">Developed with healthcare professionals using proven therapeutic techniques.</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Social Proof Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Trusted by 10,000+ Happy Customers
            </h2>
            <Button 
              variant="outline" 
              onClick={() => setShowReviewForm(true)}
              className="mb-8"
            >
              Share Your Experience
            </Button>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: "Sarah M.",
                role: "Software Developer",
                review: "Finally found relief from my chronic neck pain! I use it every day after work and feel so much better.",
                rating: 5
              },
              {
                name: "Mike R.",
                role: "Remote Worker",
                review: "This device is a game-changer. Portable, effective, and so easy to use. Worth every penny!",
                rating: 5
              },
              {
                name: "Lisa K.",
                role: "Student",
                review: "Perfect for study sessions. Helps me stay focused without neck strain. Highly recommend!",
                rating: 5
              }
            ].map((testimonial, index) => (
              <Card key={index} className="p-6 border-gray-100">
                <CardContent className="space-y-4">
                  <div className="flex items-center gap-1">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <p className="text-gray-700 italic">"{testimonial.review}"</p>
                  <div>
                    <p className="font-bold text-gray-900">{testimonial.name}</p>
                    <p className="text-sm text-gray-600">{testimonial.role}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Video Demo Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              See NeckRelief™ in Action
            </h2>
            <p className="text-xl text-gray-600">
              Watch how easy it is to get instant relief from neck pain and stress.
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="bg-gray-200 rounded-2xl aspect-video flex items-center justify-center">
              <div className="text-center text-gray-500">
                <div className="w-24 h-24 bg-blue-600 rounded-full mx-auto mb-4 flex items-center justify-center cursor-pointer hover:bg-blue-700 transition-colors">
                  <div className="w-0 h-0 border-l-8 border-l-white border-t-6 border-t-transparent border-b-6 border-b-transparent ml-1"></div>
                </div>
                <p className="text-lg font-medium">Product Demo Video</p>
                <p className="text-sm">Click to play lifestyle demonstration</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Product Purchase Section */}
      <section className="py-16 bg-blue-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <Card className="p-8 border-blue-200">
              <CardContent className="space-y-8">
                <div className="text-center">
                  <h2 className="text-3xl font-bold text-gray-900 mb-4">
                    NeckRelief™ Smart Heated Neck Massager
                  </h2>
                  <div className="flex items-center justify-center gap-4 mb-6">
                    <span className="text-3xl font-bold text-blue-600">${unitPrice}</span>
                    <span className="text-xl text-gray-500 line-through">$59.99</span>
                    <Badge className="bg-red-500 text-white">Save $10</Badge>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-8">
                  <div className="space-y-4">
                    <h3 className="text-xl font-bold text-gray-900">Key Features:</h3>
                    <ul className="space-y-2">
                      <li className="flex items-start gap-2">
                        <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                        <span className="text-gray-700">Relieves stiffness & pain in minutes</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                        <span className="text-gray-700">Heat therapy to improve blood circulation</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                        <span className="text-gray-700">Lightweight & portable for home, office, or travel</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                        <span className="text-gray-700">Adjustable settings for personalized comfort</span>
                      </li>
                    </ul>
                  </div>

                  <div className="space-y-6">
                    <div className="flex items-center gap-4">
                      <label className="text-gray-700 font-medium">Quantity:</label>
                      <div className="flex items-center gap-2">
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => setQuantity(Math.max(1, quantity - 1))}
                        >
                          -
                        </Button>
                        <span className="w-12 text-center">{quantity}</span>
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => setQuantity(quantity + 1)}
                        >
                          +
                        </Button>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <Button size="lg" className="w-full bg-blue-600 hover:bg-blue-700 text-white py-4 text-lg" onClick={handleAddToCart}>
                        Order Yours Before Stock Runs Out
                      </Button>
                      <p className="text-center text-sm text-gray-600">
                        Buy 2, Save 20% – One for you, one for family
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Newsletter Signup */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Get 10% Off Your First Order
            </h2>
            <p className="text-gray-600 mb-8">
              Subscribe to our newsletter for exclusive deals and wellness tips.
            </p>
            <EmailSubscribe 
              source="footer"
              placeholder="Enter your email for 10% off"
              buttonText="Get Discount"
              className="max-w-md mx-auto"
            />
          </div>
        </div>
      </section>

      {/* Guarantee Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              30-Day Money Back Guarantee
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We're so confident you'll love NeckRelief™ that we offer a full 30-day money-back guarantee. 
              Try it risk-free!
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Secure Checkout</h3>
              <p className="text-gray-600">SSL encrypted payment processing</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Truck className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Free Shipping</h3>
              <p className="text-gray-600">Fast delivery to your door</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <RotateCcw className="w-8 h-8 text-purple-600" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Easy Returns</h3>
              <p className="text-gray-600">Hassle-free return process</p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="max-w-3xl mx-auto space-y-6">
            {[
              {
                question: "How long does shipping take?",
                answer: "We offer free shipping with delivery in 5-7 business days within the US."
              },
              {
                question: "Is it safe to use daily?",
                answer: "Yes! NeckRelief™ is designed for daily use and follows all safety guidelines for therapeutic devices."
              },
              {
                question: "How long does the battery last?",
                answer: "The rechargeable battery provides up to 3 hours of continuous use on a single charge."
              },
              {
                question: "What if it doesn't work for me?",
                answer: "We offer a 30-day money-back guarantee. If you're not satisfied, return it for a full refund."
              }
            ].map((faq, index) => (
              <Card key={index} className="p-6 border-gray-100">
                <CardContent>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{faq.question}</h3>
                  <p className="text-gray-700">{faq.answer}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="text-2xl font-bold text-blue-400 mb-4">NeckRelief™</div>
              <p className="text-gray-400">
                Making wellness accessible for everyone, everywhere.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-bold mb-4">Quick Links</h3>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white">About Us</a></li>
                <li><a href="#" className="hover:text-white">Contact</a></li>
                <li><a href="#" className="hover:text-white">Shipping Info</a></li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-bold mb-4">Support</h3>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white">FAQ</a></li>
                <li><a href="#" className="hover:text-white">Returns</a></li>
                <li><a href="#" className="hover:text-white">Warranty</a></li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-bold mb-4">Contact</h3>
              <div className="space-y-2 text-gray-400">
                <p>support@neckrelief.com</p>
                <p>1-800-NECK-RELIEF</p>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 NeckRelief™. All rights reserved.</p>
          </div>
        </div>
      </footer>

      {/* Modals */}
      <Dialog open={showOrderForm} onOpenChange={setShowOrderForm}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Complete Your Order</DialogTitle>
          </DialogHeader>
          <OrderForm 
            quantity={quantity}
            unitPrice={unitPrice}
            totalAmount={totalAmount}
          />
        </DialogContent>
      </Dialog>

      <Dialog open={showReviewForm} onOpenChange={setShowReviewForm}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Share Your Experience</DialogTitle>
          </DialogHeader>
          <ReviewForm />
        </DialogContent>
      </Dialog>

      <Dialog open={showEmailPopup} onOpenChange={setShowEmailPopup}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="text-center">Get 10% Off!</DialogTitle>
            <button 
              onClick={() => setShowEmailPopup(false)}
              className="absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100"
            >
              <X className="h-4 w-4" />
            </button>
          </DialogHeader>
          <div className="text-center space-y-4">
            <p className="text-gray-600">
              Subscribe to our newsletter and get 10% off your first NeckRelief™ order!
            </p>
            <EmailSubscribe 
              source="popup"
              placeholder="Enter your email"
              buttonText="Get 10% Off"
            />
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}
