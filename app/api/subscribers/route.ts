import { NextRequest, NextResponse } from 'next/server'
import { db, emailSubscribers } from '@/lib/db'
import { eq } from 'drizzle-orm'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { email, source = 'popup' } = body

    // Validate email
    if (!email || !email.includes('@')) {
      return NextResponse.json({ error: 'Valid email is required' }, { status: 400 })
    }

    // Check if email already exists
    const existing = await db.select().from(emailSubscribers).where(eq(emailSubscribers.email, email)).limit(1)
    
    if (existing.length > 0) {
      if (existing[0].isActive) {
        return NextResponse.json({ 
          success: true, 
          message: 'Email already subscribed' 
        })
      } else {
        // Reactivate subscription
        await db.update(emailSubscribers)
          .set({ isActive: true })
          .where(eq(emailSubscribers.email, email))
        
        return NextResponse.json({
          success: true,
          message: 'Subscription reactivated'
        })
      }
    }

    // Create new subscription
    const newSubscriber = await db.insert(emailSubscribers).values({
      email,
      source,
      isActive: true
    }).returning()

    return NextResponse.json({
      success: true,
      subscriber: newSubscriber[0],
      message: 'Successfully subscribed to newsletter'
    })

  } catch (error) {
    console.error('Subscription error:', error)
    return NextResponse.json({ error: 'Failed to subscribe' }, { status: 500 })
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const email = searchParams.get('email')

    if (!email) {
      return NextResponse.json({ error: 'Email is required' }, { status: 400 })
    }

    // Deactivate subscription
    await db.update(emailSubscribers)
      .set({ isActive: false })
      .where(eq(emailSubscribers.email, email))

    return NextResponse.json({
      success: true,
      message: 'Successfully unsubscribed'
    })

  } catch (error) {
    console.error('Unsubscribe error:', error)
    return NextResponse.json({ error: 'Failed to unsubscribe' }, { status: 500 })
  }
}
