import FAQPage from '../components/FAQPage';

const faqs = [
  {
    q: 'How do I track my order?',
    a: 'You can track your order by visiting the Orders page from your account dashboard. Each order has a tracking number that you can use to see real-time updates on your shipment status.',
  },
  {
    q: 'What do the different order statuses mean?',
    a: 'Order statuses include: Processing (we\'re preparing your order), Shipped (order is on its way), Out for Delivery (arriving today), and Delivered (order has been delivered).',
  },
  {
    q: 'How long does delivery take?',
    a: 'Standard delivery takes 3-5 business days. Express delivery is available for 1-2 business days. You\'ll receive an estimated delivery date when your order ships.',
  },
  {
    q: 'Can I change my delivery address after placing an order?',
    a: 'Yes, you can change your delivery address within 2 hours of placing the order. After that, please contact our support team for assistance.',
  },
  {
    q: 'What if my order is delayed?',
    a: 'If your order is delayed beyond the estimated delivery date, please check the tracking information first. If there are no updates, contact our support team with your order number.',
  },
];

const OrderTrackingFAQPage = () => (
  <FAQPage
    title="Order Tracking"
    description="Everything you need to know about tracking your orders and managing deliveries."
    faqs={faqs}
    icon={(
      <svg className="w-7 h-7" style={{ color: '#374151' }} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10l2 2h8l2-2zM13 8h4l3 3v5h-7V8z" />
      </svg>
    )}
  />
);

export default OrderTrackingFAQPage;
