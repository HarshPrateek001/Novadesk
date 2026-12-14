// Illustrative development fees in INR thousands. Recurring provider fees are excluded.
export const scopes = {
  website: {
    questions: [
      ['What kind of website?', [['Business website', 0], ['Landing page', 0], ['Portfolio', 3], ['Blog or publication', 10], ['Booking website', 18]]],
      ['Who will update the content?', [['Developer updates', 0], ['My team needs a CMS', 15]]],
    ],
    size: { label: 'How many pages?', unit: 'page', initial: 5, hint: 'Count Home, About and Contact separately. Up to 5 pages are included.' },
    extras: [['Enquiry form with CRM sync', 8], ['Multiple languages', 12], ['Online payments', 12], ['AI assistant', 25]],
  },
  store: {
    questions: [
      ['What should we build?', [['Complete custom store', 45], ['Shopify or WooCommerce setup', 0], ['Storefront for an existing backend', 12], ['Backend and database for an existing storefront', 24]]],
      ['How is your catalogue organised?', [['Simple products', 0], ['Size, colour or other variants', 10], ['Bundles and custom options', 18]]],
      ['How will products be added?', [['My team will add them', 0], ['Import a spreadsheet', 6], ['Migrate an existing catalogue', 15]]],
    ],
    inclusions: [
      'Includes storefront, backend, database, cart, checkout, product admin and order management.',
      'Includes theme setup, catalogue, cart, checkout and the platform’s built-in admin. Platform fees are separate.',
      'Includes the customer-facing store, cart and connection to your existing checkout and product APIs.',
      'Includes product and order APIs, database, admin tools and integration with your existing storefront.',
    ],
    size: { label: 'How many products at launch?', unit: 'product', initial: 50, hint: 'Count each main product once. The first 50 are included. Choose variants separately.' },
    extras: [['Payment gateway', 12], ['Shipping and tracking', 12], ['Inventory sync', 18], ['Returns and refunds', 10], ['Multiple sellers', 40], ['Customer accounts', 10]],
  },
  software: {
    questions: [
      ['Which system do you need?', [['HRMS', 0], ['CRM', 0], ['ERP', 65], ['Billing and invoicing', -30], ['Inventory management', -15], ['Other business software', 0]]],
      ['How many people will use it?', [['1–10 users', 0], ['11–50 users', 8], ['51–200 users', 20], ['201+ users', 40]]],
      ['Where will it run?', [['Web browser', 0], ['Offline desktop', 15], ['Web and offline sync', 35]]],
    ],
    inclusions: ['Employee records and roles', 'Contacts and sales pipeline', 'Shared records, purchasing and sales', 'Customers, invoices and receipts', 'Stock records and movements', 'Secure login and core records'],
    modules: [
      [['Attendance and leave', 15], ['Payroll and payslips', 28], ['Biometric integration', 18], ['Recruitment', 20]],
      [['Lead assignment', 10], ['Follow-up reminders', 8], ['WhatsApp integration', 15], ['Sales reports', 12]],
      [['Inventory', 22], ['Accounting', 30], ['Manufacturing', 40], ['HR and payroll', 35]],
      [['GST reports', 12], ['Payment reminders', 8], ['Payment gateway', 12], ['Barcode and POS', 18]],
      [['Barcode scanning', 12], ['Multiple warehouses', 20], ['Purchase orders', 15], ['Low-stock alerts', 6]],
      [['Approval workflows', 15], ['Reports and exports', 10], ['External API', 18], ['Document management', 15]],
    ],
    extras: [['Existing data migration', 16], ['Multiple branches', 20]],
  },
  app: {
    questions: [
      ['What will the app do?', [['Customer self-service', 0], ['Shopping', 30], ['Booking and appointments', 20], ['Delivery and logistics', 40], ['Learning and courses', 25], ['Internal team operations', 10], ['Other app idea', 0]]],
      ['Which platforms?', [['Android', 0], ['iOS', 0], ['Android and iOS', 45]]],
      ['What do you already have?', [['Working backend and APIs', 0], ['Need a backend and database', 35], ['Need backend, database and admin dashboard', 50]]],
      ['Who needs a separate app experience?', [['One user group', 0], ['Customers and staff', 20], ['Customers, vendors and delivery partners', 45]]],
    ],
    extras: [['Push notifications', 8], ['Payments', 12], ['GPS and live tracking', 22], ['Offline sync', 24], ['In-app chat', 18], ['Camera and file uploads', 10]],
  },
  ai: {
    questions: [
      ['What should we automate?', [['Lead follow-up', 0], ['Customer support', 12], ['Invoice extraction', 16], ['Reports and data entry', 8], ['Order processing', 10], ['Other workflow', 0]]],
      ['How should it work?', [['Fixed rules and actions', 0], ['AI reads or writes content', 14], ['AI uses a private knowledge base', 28]]],
      ['What starts each run?', [['A schedule', 0], ['A form or app event', 4], ['An incoming email or message', 6]]],
      ['How many tools must connect?', [['1–2 tools', 0], ['3–5 tools', 12], ['6+ tools', 26]]],
    ],
    size: { label: 'How many distinct automations?', unit: 'workflow', initial: 1, hint: 'Sending a welcome email and updating a CRM can be one workflow. Count separate processes, not monthly runs.' },
    extras: [['Human approval step', 8], ['Custom API connection', 16], ['Run history dashboard', 15], ['WhatsApp integration', 12]],
  },
};

export function sizeFee(key, count) {
  if (key === 'website') return Math.max(0, count - 5) * 4;
  if (key === 'ai') return (count - 1) * 18;
  if (key === 'store') {
    if (count <= 50) return 0;
    if (count <= 250) return 8;
    if (count <= 1000) return 18;
    if (count <= 5000) return 35;
    return 55;
  }
  return 0;
}
