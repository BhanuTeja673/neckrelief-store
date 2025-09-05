-- Insert sample customers
INSERT INTO customers (email, first_name, last_name, phone) VALUES
('sarah.m@example.com', 'Sarah', 'Miller', '+1-555-0101'),
('mike.r@example.com', 'Mike', 'Rodriguez', '+1-555-0102'),
('lisa.k@example.com', 'Lisa', 'Kim', '+1-555-0103'),
('john.d@example.com', 'John', 'Davis', '+1-555-0104'),
('emma.w@example.com', 'Emma', 'Wilson', '+1-555-0105');

-- Insert sample orders
INSERT INTO orders (customer_id, order_number, status, quantity, unit_price, total_amount, shipping_address, billing_address, payment_status) VALUES
(1, 'NR-1704067200-ABC123', 'delivered', 1, 49.99, 49.99, '123 Main St, San Francisco, CA 94102', '123 Main St, San Francisco, CA 94102', 'paid'),
(2, 'NR-1704153600-DEF456', 'shipped', 2, 49.99, 99.98, '456 Oak Ave, Austin, TX 73301', '456 Oak Ave, Austin, TX 73301', 'paid'),
(3, 'NR-1704240000-GHI789', 'delivered', 1, 49.99, 49.99, '789 Pine Rd, Seattle, WA 98101', '789 Pine Rd, Seattle, WA 98101', 'paid'),
(4, 'NR-1704326400-JKL012', 'processing', 1, 49.99, 49.99, '321 Elm St, Denver, CO 80202', '321 Elm St, Denver, CO 80202', 'paid'),
(5, 'NR-1704412800-MNO345', 'pending', 3, 49.99, 149.97, '654 Maple Dr, Miami, FL 33101', '654 Maple Dr, Miami, FL 33101', 'pending');

-- Insert sample reviews
INSERT INTO reviews (customer_id, order_id, rating, title, comment, is_verified, is_published) VALUES
(1, 1, 5, 'Life-changing device!', 'Finally found relief from my chronic neck pain! I use it every day after work and feel so much better. The heat therapy combined with massage is perfect.', true, true),
(2, 2, 5, 'Worth every penny', 'This device is a game-changer. Portable, effective, and so easy to use. I bought two - one for home and one for the office. Worth every penny!', true, true),
(3, 3, 5, 'Perfect for students', 'Perfect for study sessions. Helps me stay focused without neck strain. The battery lasts forever and it''s so lightweight. Highly recommend!', true, true),
(4, 4, 4, 'Great product', 'Really helps with my neck tension from working at a computer all day. Only wish it was a bit more powerful, but overall very satisfied.', true, true),
(1, 1, 5, 'Amazing results', 'I was skeptical at first, but this really works! My neck pain is almost completely gone after using it for just a week.', true, true);

-- Insert sample email subscribers
INSERT INTO email_subscribers (email, source) VALUES
('newsletter1@example.com', 'popup'),
('newsletter2@example.com', 'footer'),
('newsletter3@example.com', 'popup'),
('newsletter4@example.com', 'checkout'),
('newsletter5@example.com', 'footer');

-- Insert sample analytics data
INSERT INTO analytics (event, page, user_agent, ip_address, session_id, metadata) VALUES
('page_view', '/', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36', '192.168.1.100', 'session-001', '{"source": "direct"}'),
('add_to_cart', '/', 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36', '192.168.1.101', 'session-002', '{"quantity": 1, "amount": 49.99}'),
('purchase', '/', 'Mozilla/5.0 (iPhone; CPU iPhone OS 14_7_1 like Mac OS X) AppleWebKit/605.1.15', '192.168.1.102', 'session-003', '{"orderNumber": "NR-1704067200-ABC123", "amount": 49.99}'),
('email_subscribe', '/', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36', '192.168.1.103', 'session-004', '{"source": "popup"}'),
('review_submitted', '/', 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36', '192.168.1.104', 'session-005', '{"rating": 5}');
