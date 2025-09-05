import { pgTable, serial, varchar, text, timestamp, integer, decimal, boolean } from 'drizzle-orm/pg-core'

export const customers = pgTable('customers', {
  id: serial('id').primaryKey(),
  email: varchar('email', { length: 255 }).notNull().unique(),
  firstName: varchar('first_name', { length: 100 }).notNull(),
  lastName: varchar('last_name', { length: 100 }).notNull(),
  phone: varchar('phone', { length: 20 }),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
})

export const orders = pgTable('orders', {
  id: serial('id').primaryKey(),
  customerId: integer('customer_id').references(() => customers.id).notNull(),
  orderNumber: varchar('order_number', { length: 50 }).notNull().unique(),
  status: varchar('status', { length: 20 }).notNull().default('pending'), // pending, processing, shipped, delivered, cancelled
  quantity: integer('quantity').notNull().default(1),
  unitPrice: decimal('unit_price', { precision: 10, scale: 2 }).notNull(),
  totalAmount: decimal('total_amount', { precision: 10, scale: 2 }).notNull(),
  shippingAddress: text('shipping_address').notNull(),
  billingAddress: text('billing_address').notNull(),
  paymentStatus: varchar('payment_status', { length: 20 }).notNull().default('pending'), // pending, paid, failed, refunded
  trackingNumber: varchar('tracking_number', { length: 100 }),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
})

export const reviews = pgTable('reviews', {
  id: serial('id').primaryKey(),
  customerId: integer('customer_id').references(() => customers.id).notNull(),
  orderId: integer('order_id').references(() => orders.id),
  rating: integer('rating').notNull(), // 1-5 stars
  title: varchar('title', { length: 200 }),
  comment: text('comment').notNull(),
  isVerified: boolean('is_verified').default(false), // verified purchase
  isPublished: boolean('is_published').default(false), // approved for display
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
})

export const emailSubscribers = pgTable('email_subscribers', {
  id: serial('id').primaryKey(),
  email: varchar('email', { length: 255 }).notNull().unique(),
  isActive: boolean('is_active').default(true),
  source: varchar('source', { length: 50 }).default('popup'), // popup, checkout, footer
  createdAt: timestamp('created_at').defaultNow().notNull(),
})

export const analytics = pgTable('analytics', {
  id: serial('id').primaryKey(),
  event: varchar('event', { length: 100 }).notNull(), // page_view, add_to_cart, purchase, etc.
  page: varchar('page', { length: 200 }),
  userAgent: text('user_agent'),
  ipAddress: varchar('ip_address', { length: 45 }),
  referrer: text('referrer'),
  sessionId: varchar('session_id', { length: 100 }),
  customerId: integer('customer_id').references(() => customers.id),
  metadata: text('metadata'), // JSON string for additional data
  createdAt: timestamp('created_at').defaultNow().notNull(),
})
