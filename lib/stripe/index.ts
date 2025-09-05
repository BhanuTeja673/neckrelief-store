import Stripe from 'stripe'
import { loadStripe } from '@stripe/stripe-js'

// Server-side Stripe instance
export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: '2024-12-18.acacia',
})

// Client-side Stripe instance
export const getStripe = () => {
  return loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!)
}

// Product configuration
export const PRODUCT_CONFIG = {
  neckrelief: {
    name: 'NeckRelief™ Smart Heated Neck Massager',
    price: 4999, // $49.99 in cents
    originalPrice: 5999, // $59.99 in cents
    currency: 'usd',
    images: ['/product-image.jpg'], // You'll need to add actual product images
    description: 'Experience instant relief from neck pain with heat therapy and massage',
  }
}

// Shipping configuration
export const SHIPPING_CONFIG = {
  freeShippingThreshold: 0, // Free shipping on all orders
  rates: [
    {
      id: 'free_shipping',
      name: 'Free Shipping',
      price: 0,
      delivery_estimate: '5-7 business days'
    }
  ]
}
