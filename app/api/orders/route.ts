import { NextRequest, NextResponse } from 'next/server'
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
      unitPrice,
      totalAmount,
      shippingAddress,
      billingAddress
    } = body

    // Validate required fields
    if (!email || !firstName || !lastName || !quantity || !unitPrice || !totalAmount || !shippingAddress || !billingAddress) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
    }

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

    // Create order
    const newOrder = await db.insert(orders).values({
      customerId: customer[0].id,
      orderNumber,
      quantity: parseInt(quantity),
      unitPrice: unitPrice.toString(),
      totalAmount: totalAmount.toString(),
      shippingAddress,
      billingAddress,
      status: 'pending',
      paymentStatus: 'pending'
    }).returning()

    return NextResponse.json({
      success: true,
      order: newOrder[0],
      message: 'Order created successfully'
    })

  } catch (error) {
    console.error('Order creation error:', error)
    return NextResponse.json({ error: 'Failed to create order' }, { status: 500 })
  }
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const orderNumber = searchParams.get('orderNumber')
    const email = searchParams.get('email')

    if (!orderNumber && !email) {
      return NextResponse.json({ error: 'Order number or email required' }, { status: 400 })
    }

    let orderQuery
    if (orderNumber) {
      orderQuery = db.select({
        order: orders,
        customer: customers
      }).from(orders)
        .innerJoin(customers, eq(orders.customerId, customers.id))
        .where(eq(orders.orderNumber, orderNumber))
    } else {
      orderQuery = db.select({
        order: orders,
        customer: customers
      }).from(orders)
        .innerJoin(customers, eq(orders.customerId, customers.id))
        .where(eq(customers.email, email!))
    }

    const result = await orderQuery

    return NextResponse.json({
      success: true,
      orders: result
    })

  } catch (error) {
    console.error('Order fetch error:', error)
    return NextResponse.json({ error: 'Failed to fetch orders' }, { status: 500 })
  }
}
