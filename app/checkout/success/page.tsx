'use client'

import { useEffect, useState } from 'react'
import { useSearchParams } from 'next/navigation'
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { CheckCircle, Package, Mail, ArrowLeft } from "lucide-react"
import Link from 'next/link'

export default function CheckoutSuccess() {
  const searchParams = useSearchParams()
  const [orderDetails, setOrderDetails] = useState<any>(null)
  
  const orderNumber = searchParams.get('order_number')
  const paymentIntentId = searchParams.get('payment_intent')

  useEffect(() => {
    // Track successful purchase
    if (orderNumber) {
      fetch('/api/analytics', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          event: 'checkout_success_viewed',
          page: '/checkout/success',
          metadata: { orderNumber, paymentIntentId }
        })
      })
    }
  }, [orderNumber, paymentIntentId])

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-2xl mx-auto px-4">
        <Card className="text-center">
          <CardContent className="p-8">
            <CheckCircle className="w-20 h-20 text-green-500 mx-auto mb-6" />
            
            <h1 className="text-3xl font-bold text-gray-900 mb-4">
              Payment Successful! 🎉
            </h1>
            
            <p className="text-lg text-gray-600 mb-6">
              Thank you for your purchase! Your NeckRelief™ device is on its way.
            </p>

            {orderNumber && (
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
                <p className="text-blue-800 font-semibold">
                  Order Number: #{orderNumber}
                </p>
                <p className="text-blue-600 text-sm mt-1">
                  Save this number for tracking your order
                </p>
              </div>
            )}

            <div className="grid md:grid-cols-2 gap-6 mb-8">
              <div className="bg-white border rounded-lg p-6">
                <Package className="w-8 h-8 text-blue-600 mx-auto mb-3" />
                <h3 className="font-semibold mb-2">What's Next?</h3>
                <p className="text-sm text-gray-600">
                  Your order is being processed and will ship within 1-2 business days. 
                  You'll receive tracking information via email.
                </p>
              </div>
              
              <div className="bg-white border rounded-lg p-6">
                <Mail className="w-8 h-8 text-green-600 mx-auto mb-3" />
                <h3 className="font-semibold mb-2">Check Your Email</h3>
                <p className="text-sm text-gray-600">
                  A confirmation email with your receipt and order details 
                  has been sent to your email address.
                </p>
              </div>
            </div>

            <div className="bg-gradient-to-r from-blue-50 to-purple-50 border rounded-lg p-6 mb-6">
              <h3 className="text-lg font-semibold mb-3">🎯 Get Ready for Relief!</h3>
              <div className="text-left space-y-2 text-sm">
                <p>✅ <strong>Day 1-3:</strong> Your NeckRelief™ ships with tracking</p>
                <p>✅ <strong>Day 5-7:</strong> Delivery to your door (free shipping)</p>
                <p>✅ <strong>Day 8+:</strong> Start experiencing daily relief!</p>
              </div>
            </div>

            <div className="space-y-4">
              <Link href="/">
                <Button className="w-full bg-blue-600 hover:bg-blue-700">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Continue Shopping
                </Button>
              </Link>
              
              <p className="text-xs text-gray-500">
                Questions? Contact us at support@neckrelief.com or 1-800-NECK-RELIEF
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Additional Information */}
        <div className="mt-8 grid md:grid-cols-3 gap-4 text-center">
          <div className="bg-white rounded-lg p-4 border">
            <div className="text-2xl mb-2">🛡️</div>
            <h4 className="font-semibold text-sm">30-Day Guarantee</h4>
            <p className="text-xs text-gray-600">Not satisfied? Full refund</p>
          </div>
          
          <div className="bg-white rounded-lg p-4 border">
            <div className="text-2xl mb-2">📞</div>
            <h4 className="font-semibold text-sm">24/7 Support</h4>
            <p className="text-xs text-gray-600">We're here to help</p>
          </div>
          
          <div className="bg-white rounded-lg p-4 border">
            <div className="text-2xl mb-2">⭐</div>
            <h4 className="font-semibold text-sm">4.9/5 Rating</h4>
            <p className="text-xs text-gray-600">Loved by thousands</p>
          </div>
        </div>
      </div>
    </div>
  )
}
