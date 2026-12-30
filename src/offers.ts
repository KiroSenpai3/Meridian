export const offers = [
  { slug: 'websites', icon: 0, name: 'Websites', line: 'A clear, fast home for your business online.',
    forWho: 'For businesses with no website, or one that no longer does them justice.',
    groups: [
      ['What we make', ['Business and corporate websites', 'Landing pages', 'Portfolio and product sites', 'Redesigns']],
      ['What is included', ['Structure and visual design', 'Development for phone and desktop', 'Performance and usability', 'Testing and launch']],
    ] },
  { slug: 'systems', icon: 2, name: 'Digital systems', line: 'Enquiries captured, organised and followed up.',
    forWho: 'For teams losing time or leads across chats, calls and inboxes.',
    groups: [
      ['Lead infrastructure', ['Lead capture and enquiry forms', 'CRM setup and website connection', 'Lead pipelines', 'Notifications']],
      ['Business automation', ['Follow-up reminders', 'Email acknowledgements', 'Lead assignment', 'Integrations with n8n, Make, Zapier or APIs']],
    ] },
  { slug: 'cafes', icon: 1, name: 'For cafés and restaurants', line: 'Menu, bookings and party enquiries, without the chaos.',
    forWho: 'For cafés, coffee shops, restaurants and bars.',
    groups: [] },
] as const

export const steps = [
  { n: 'Discover', what: 'A call about how your business runs and where time or customers slip away.', you: 'Your goals, and what frustrates you today.', get: 'A shared picture of the problem.' },
  { n: 'Define', what: 'We decide what to build and what to leave out.', you: 'Priorities and budget.', get: 'A written scope and quote before work starts.' },
  { n: 'Design', what: 'We plan the structure, then the look.', you: 'Photos, menu or content, and feedback.', get: 'A design to review.' },
  { n: 'Develop', what: 'We build the site and connect any systems.', you: 'Access to the accounts we need to connect.', get: 'A working preview.' },
  { n: 'Deliver', what: 'We test, refine and launch.', you: 'A final check and approval.', get: 'A live site and a walkthrough.' },
  { n: 'Support', what: 'Maintenance and improvements, where agreed.', you: 'Tell us what changes.', get: 'A site and systems that stay current.' },
]
