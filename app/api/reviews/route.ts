import { NextRequest, NextResponse } from 'next/server'
import { db, reviews, customers } from '@/lib/db'
import { eq, desc } from 'drizzle-orm'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { email, rating, title, comment, orderId } = body

    // Validate required fields
    if (!email || !rating || !comment) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
    }

    if (rating < 1 || rating > 5) {
      return NextResponse.json({ error: 'Rating must be between 1 and 5' }, { status: 400 })
    }

    // Find customer by email
    const customer = await db.select().from(customers).where(eq(customers.email, email)).limit(1)
    
    if (customer.length === 0) {
      return NextResponse.json({ error: 'Customer not found' }, { status: 404 })
    }

    // Create review
    const newReview = await db.insert(reviews).values({
      customerId: customer[0].id,
      orderId: orderId || null,
      rating: parseInt(rating),
      title: title || null,
      comment,
      isVerified: orderId ? true : false, // Verified if linked to an order
      isPublished: false // Requires manual approval
    }).returning()

    return NextResponse.json({
      success: true,
      review: newReview[0],
      message: 'Review submitted successfully'
    })

  } catch (error) {
    console.error('Review creation error:', error)
    return NextResponse.json({ error: 'Failed to submit review' }, { status: 500 })
  }
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const published = searchParams.get('published')
    const limit = parseInt(searchParams.get('limit') || '10')

    let query = db.select({
      review: reviews,
      customer: {
        firstName: customers.firstName,
        lastName: customers.lastName
      }
    }).from(reviews)
      .innerJoin(customers, eq(reviews.customerId, customers.id))
      .orderBy(desc(reviews.createdAt))
      .limit(limit)

    if (published === 'true') {
      query = query.where(eq(reviews.isPublished, true))
    }

    const result = await query

    return NextResponse.json({
      success: true,
      reviews: result
    })

  } catch (error) {
    console.error('Reviews fetch error:', error)
    return NextResponse.json({ error: 'Failed to fetch reviews' }, { status: 500 })
  }
}
