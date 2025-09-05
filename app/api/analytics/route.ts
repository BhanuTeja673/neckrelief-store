import { NextRequest, NextResponse } from 'next/server'
import { db, analytics } from '@/lib/db'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { event, page, customerId, metadata } = body

    // Get request info
    const userAgent = request.headers.get('user-agent') || ''
    const referrer = request.headers.get('referer') || ''
    const forwardedFor = request.headers.get('x-forwarded-for')
    const ipAddress = forwardedFor ? forwardedFor.split(',')[0] : request.ip || ''

    // Generate session ID if not provided
    const sessionId = request.headers.get('x-session-id') || `session-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`

    // Create analytics record
    const newAnalytic = await db.insert(analytics).values({
      event,
      page: page || null,
      userAgent,
      ipAddress,
      referrer,
      sessionId,
      customerId: customerId || null,
      metadata: metadata ? JSON.stringify(metadata) : null
    }).returning()

    return NextResponse.json({
      success: true,
      analytic: newAnalytic[0]
    })

  } catch (error) {
    console.error('Analytics error:', error)
    return NextResponse.json({ error: 'Failed to track event' }, { status: 500 })
  }
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const event = searchParams.get('event')
    const page = searchParams.get('page')
    const limit = parseInt(searchParams.get('limit') || '100')

    let query = db.select().from(analytics).limit(limit)

    // Add filters if provided
    if (event) {
      query = query.where(eq(analytics.event, event))
    }

    const result = await query

    return NextResponse.json({
      success: true,
      analytics: result
    })

  } catch (error) {
    console.error('Analytics fetch error:', error)
    return NextResponse.json({ error: 'Failed to fetch analytics' }, { status: 500 })
  }
}
