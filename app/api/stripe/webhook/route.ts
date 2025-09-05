import { NextRequest, NextResponse } from 'next/server'
import { stripe } from '@/lib/stripe'
import { db, orders } from '@/lib/db'
import { eq } from 'drizzle-orm'

export async function POST(request: NextRequest) {
  const body = await request.text()
  const signature = request.headers.get('stripe-signature')!

  let event

  try {
    event = stripe.webhooks.constructEvent(
      body,
      signature,
      process.env.STRIPE_WEBHOOK_SECRET!
    )
  } catch (err) {
    console.error('Webhook signature verification failed:', err)
    return NextResponse.json({ error: 'Invalid signature' }, { status: 400 })
  }

  try {
    switch (event.type) {
      case 'payment_intent.succeeded':
        const paymentIntent = event.data.object
        const orderNumber = paymentIntent.metadata.orderNumber

        if (orderNumber) {
          // Update order status to paid
          await db.update(orders)
            .set({ 
              paymentStatus: 'paid',
              status: 'processing',
              updatedAt: new Date()
            })
            .where(eq(orders.orderNumber, orderNumber))

          console.log(`Payment succeeded for order: ${orderNumber}`)
        }
        break

      case 'payment_intent.payment_failed':
        const failedPayment = event.data.object
        const failedOrderNumber = failedPayment.metadata.orderNumber

        if (failedOrderNumber) {
          // Update order status to failed
          await db.update(orders)
            .set({ 
              paymentStatus: 'failed',
              updatedAt: new Date()
            })
            .where(eq(orders.orderNumber, failedOrderNumber))

          console.log(`Payment failed for order: ${failedOrderNumber}`)
        }
        break

      case 'charge.dispute.created':
        const dispute = event.data.object
        const chargeId = dispute.charge
        
        // Handle dispute - you might want to send notifications here
        console.log(`Dispute created for charge: ${chargeId}`)
        break

      default:
        console.log(`Unhandled event type: ${event.type}`)
    }

    return NextResponse.json({ received: true })
  } catch (error) {
    console.error('Webhook processing error:', error)
    return NextResponse.json({ error: 'Webhook processing failed' }, { status: 500 })
  }
}
