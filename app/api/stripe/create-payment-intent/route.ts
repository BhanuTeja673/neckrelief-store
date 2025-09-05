import { NextRequest, NextResponse } from 'next/server'
import { stripe, PRODUCT_CONFIG } from '@/lib/stripe'
import { db, customers, orders } from '@/lib/db'
import { eq } from 'drizzle-orm'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const {
      email,
      firstName,
      lastName,
      phone,
      quantity,
      shippingAddress,
      billingAddress
    } = body

    // Validate required fields
    if (!email || !firstName || !lastName || !quantity || !shippingAddress || !billingAddress) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
    }

    const unitPrice = PRODUCT_CONFIG.neckrelief.price
    const totalAmount = quantity * unitPrice

    // Check if customer exists or create new one
    let customer = await db.select().from(customers).where(eq(customers.email, email)).limit(1)
    
    if (customer.length === 0) {
      const newCustomer = await db.insert(customers).values({
        email,
        firstName,
        lastName,
        phone: phone || null,
      }).returning()
      customer = newCustomer
    }

    // Generate order number
    const orderNumber = `NR-${Date.now()}-${Math.random().toString(36).substr(2, 9).toUpperCase()}`

    // Create order in database
    const newOrder = await db.insert(orders).values({
      customerId: customer[0].id,
      orderNumber,
      quantity: parseInt(quantity),
      unitPrice: (unitPrice / 100).toString(), // Convert cents to dollars
      totalAmount: (totalAmount / 100).toString(),
      shippingAddress,
      billingAddress,
      status: 'pending',
      paymentStatus: 'pending'
    }).returning()

    // Create Stripe customer if doesn't exist
    let stripeCustomer
    try {
      const existingCustomers = await stripe.customers.list({
        email: email,
        limit: 1
      })
      
      if (existingCustomers.data.length > 0) {
        stripeCustomer = existingCustomers.data[0]
      } else {
        stripeCustomer = await stripe.customers.create({
          email,
          name: `${firstName} ${lastName}`,
          phone: phone || undefined,
          address: {
            line1: shippingAddress.split(',')[0] || '',
            city: shippingAddress.split(',')[1]?.trim() || '',
            state: shippingAddress.split(',')[2]?.trim() || '',
            postal_code: shippingAddress.split(',')[3]?.trim() || '',
            country: 'US',
          }
        })
      }
    } catch (error) {
      console.error('Stripe customer creation error:', error)
      // Continue without Stripe customer if creation fails
    }

    // Create payment intent
    const paymentIntent = await stripe.paymentIntents.create({
      amount: totalAmount,
      currency: PRODUCT_CONFIG.neckrelief.currency,
      customer: stripeCustomer?.id,
      metadata: {
        orderNumber,
        customerId: customer[0].id.toString(),
        quantity: quantity.toString(),
      },
      description: `${quantity}x ${PRODUCT_CONFIG.neckrelief.name}`,
      shipping: {
        name: `${firstName} ${lastName}`,
        address: {
          line1: shippingAddress.split(',')[0] || '',
          city: shippingAddress.split(',')[1]?.trim() || '',
          state: shippingAddress.split(',')[2]?.trim() || '',
          postal_code: shippingAddress.split(',')[3]?.trim() || '',
          country: 'US',
        }
      },
      automatic_payment_methods: {
        enabled: true,
      },
    })

    return NextResponse.json({
      success: true,
      clientSecret: paymentIntent.client_secret,
      orderNumber,
      order: newOrder[0]
    })

  } catch (error) {
    console.error('Payment intent creation error:', error)
    return NextResponse.json({ 
      error: 'Failed to create payment intent',
      details: error instanceof Error ? error.message : 'Unknown error'
    }, { status: 500 })
  }
}
