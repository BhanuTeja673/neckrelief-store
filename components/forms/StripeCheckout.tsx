'use client'

import { useState, useEffect } from 'react'
import { loadStripe } from '@stripe/stripe-js'
import {
  Elements,
  CardElement,
  useStripe,
  useElements
} from '@stripe/react-stripe-js'
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Loader2, CheckCircle, CreditCard, Lock } from "lucide-react"

const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!)

interface CheckoutFormProps {
  quantity: number
  unitPrice: number
  totalAmount: number
}

function CheckoutForm({ quantity, unitPrice, totalAmount }: CheckoutFormProps) {
  const stripe = useStripe()
  const elements = useElements()
  const [isLoading, setIsLoading] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)
  const [orderNumber, setOrderNumber] = useState('')
  const [error, setError] = useState('')
  const [clientSecret, setClientSecret] = useState('')
  
  const [formData, setFormData] = useState({
    email: '',
    firstName: '',
    lastName: '',
    phone: '',
    shippingAddress: '',
    billingAddress: '',
    sameAsShipping: true
  })

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value
    }))
  }

  const createPaymentIntent = async () => {
    try {
      const response = await fetch('/api/stripe/create-payment-intent', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...formData,
          quantity,
          billingAddress: formData.sameAsShipping ? formData.shippingAddress : formData.billingAddress
        }),
      })

      const result = await response.json()

      if (result.success) {
        setClientSecret(result.clientSecret)
        setOrderNumber(result.orderNumber)
        return true
      } else {
        setError(result.error || 'Failed to create payment intent')
        return false
      }
    } catch (error) {
      console.error('Payment intent error:', error)
      setError('Failed to initialize payment. Please try again.')
      return false
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!stripe || !elements) {
      return
    }

    setIsLoading(true)
    setError('')

    // Create payment intent first
    const paymentIntentCreated = await createPaymentIntent()
    if (!paymentIntentCreated) {
      setIsLoading(false)
      return
    }

    const cardElement = elements.getElement(CardElement)
    if (!cardElement) {
      setError('Card element not found')
      setIsLoading(false)
      return
    }

    // Confirm payment
    const { error: stripeError, paymentIntent } = await stripe.confirmCardPayment(clientSecret, {
      payment_method: {
        card: cardElement,
        billing_details: {
          name: `${formData.firstName} ${formData.lastName}`,
          email: formData.email,
          phone: formData.phone || undefined,
          address: {
            line1: (formData.sameAsShipping ? formData.shippingAddress : formData.billingAddress).split(',')[0] || '',
            city: (formData.sameAsShipping ? formData.shippingAddress : formData.billingAddress).split(',')[1]?.trim() || '',
            state: (formData.sameAsShipping ? formData.shippingAddress : formData.billingAddress).split(',')[2]?.trim() || '',
            postal_code: (formData.sameAsShipping ? formData.shippingAddress : formData.billingAddress).split(',')[3]?.trim() || '',
            country: 'US',
          }
        }
      }
    })

    if (stripeError) {
      setError(stripeError.message || 'Payment failed')
    } else if (paymentIntent?.status === 'succeeded') {
      setIsSuccess(true)
      
      // Track analytics
      await fetch('/api/analytics', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          event: 'purchase_completed',
          page: '/',
          metadata: { orderNumber, amount: totalAmount, paymentIntentId: paymentIntent.id }
        })
      })
    }

    setIsLoading(false)
  }

  if (isSuccess) {
    return (
      <Card className="max-w-md mx-auto">
        <CardContent className="text-center p-8">
          <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
          <h3 className="text-2xl font-bold text-gray-900 mb-2">Payment Successful!</h3>
          <p className="text-gray-600 mb-4">
            Your order #{orderNumber} has been confirmed and paid.
          </p>
          <p className="text-sm text-gray-500">
            You'll receive a confirmation email shortly with tracking information.
          </p>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Lock className="w-5 h-5" />
          Secure Checkout
        </CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="firstName">First Name *</Label>
              <Input
                id="firstName"
                name="firstName"
                value={formData.firstName}
                onChange={handleInputChange}
                required
              />
            </div>
            <div>
              <Label htmlFor="lastName">Last Name *</Label>
              <Input
                id="lastName"
                name="lastName"
                value={formData.lastName}
                onChange={handleInputChange}
                required
              />
            </div>
          </div>

          <div>
            <Label htmlFor="email">Email *</Label>
            <Input
              id="email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleInputChange}
              required
            />
          </div>

          <div>
            <Label htmlFor="phone">Phone</Label>
            <Input
              id="phone"
              name="phone"
              type="tel"
              value={formData.phone}
              onChange={handleInputChange}
            />
          </div>

          <div>
            <Label htmlFor="shippingAddress">Shipping Address *</Label>
            <Textarea
              id="shippingAddress"
              name="shippingAddress"
              value={formData.shippingAddress}
              onChange={handleInputChange}
              placeholder="Street address, city, state, zip code"
              required
            />
          </div>

          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              id="sameAsShipping"
              name="sameAsShipping"
              checked={formData.sameAsShipping}
              onChange={handleInputChange}
              className="rounded"
            />
            <Label htmlFor="sameAsShipping">Billing address same as shipping</Label>
          </div>

          {!formData.sameAsShipping && (
            <div>
              <Label htmlFor="billingAddress">Billing Address *</Label>
              <Textarea
                id="billingAddress"
                name="billingAddress"
                value={formData.billingAddress}
                onChange={handleInputChange}
                placeholder="Street address, city, state, zip code"
                required={!formData.sameAsShipping}
              />
            </div>
          )}

          <div className="space-y-4">
            <Label className="flex items-center gap-2">
              <CreditCard className="w-4 h-4" />
              Payment Information
            </Label>
            <div className="p-4 border rounded-lg">
              <CardElement
                options={{
                  style: {
                    base: {
                      fontSize: '16px',
                      color: '#424770',
                      '::placeholder': {
                        color: '#aab7c4',
                      },
                    },
                  },
                }}
              />
            </div>
          </div>

          {error && (
            <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
              <p className="text-red-600 text-sm">{error}</p>
            </div>
          )}

          <div className="border-t pt-4">
            <div className="flex justify-between items-center mb-4">
              <span className="text-lg font-bold">Total: ${totalAmount.toFixed(2)}</span>
              <span className="text-sm text-gray-600">Quantity: {quantity}</span>
            </div>
            
            <Button 
              type="submit" 
              className="w-full bg-blue-600 hover:bg-blue-700" 
              size="lg"
              disabled={!stripe || isLoading}
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Processing Payment...
                </>
              ) : (
                <>
                  <Lock className="w-4 h-4 mr-2" />
                  Pay ${totalAmount.toFixed(2)}
                </>
              )}
            </Button>
            
            <p className="text-xs text-gray-500 text-center mt-2">
              Secured by Stripe • Your payment information is encrypted and secure
            </p>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}

export default function StripeCheckout({ quantity, unitPrice, totalAmount }: CheckoutFormProps) {
  return (
    <Elements stripe={stripePromise}>
      <CheckoutForm quantity={quantity} unitPrice={unitPrice} totalAmount={totalAmount} />
    </Elements>
  )
}
