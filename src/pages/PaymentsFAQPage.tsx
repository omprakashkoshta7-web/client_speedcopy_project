import FAQPage from '../components/FAQPage';

const faqs = [
  {
    q: 'What payment methods do you accept?',
    a: 'We accept all major credit cards (Visa, Mastercard, American Express), debit cards, UPI, net banking, and digital wallets like Paytm, PhonePe, and Google Pay.',
  },
  {
    q: 'How do I request a refund?',
    a: 'To request a refund, go to your Orders page, select the order, and click "Request Refund". Refunds are processed within 5-7 business days to your original payment method.',
  },
  {
    q: 'When will I receive my refund?',
    a: 'Refunds are typically processed within 5-7 business days. The time it takes to appear in your account depends on your bank or payment provider.',
  },
  {
    q: 'Can I get an invoice for my order?',
    a: 'Yes, you can download invoices from your Orders page. Click on any order and select "Download Invoice" to get a PDF copy.',
  },
  {
    q: 'Is my payment information secure?',
    a: 'Yes, we use industry-standard encryption and secure payment gateways. We never store your complete card details on our servers.',
  },
  {
    q: 'Can I save my payment method for future orders?',
    a: 'Yes, you can securely save your payment methods in your Wallet for faster checkout on future orders.',
  },
];

const PaymentsFAQPage = () => (
  <FAQPage
    title="Payments & Refunds"
    description="Learn about payment methods, billing, invoices, and refund policies."
    faqs={faqs}
    icon={(
      <svg className="w-7 h-7" style={{ color: '#374151' }} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
      </svg>
    )}
  />
);

export default PaymentsFAQPage;
