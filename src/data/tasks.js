export const PRIORITIES = ['High', 'Medium', 'Low'];

export const CATEGORIES = [
  'Academic',
  'Personal',
  'Project',
  'Work',
  'Health',
  'Finance',
];

export const STATUSES = ['Raised', 'Pending', 'Closed'];

export const INITIAL_TASKS = [
  {
    id: 'TSK-101',
    header: 'Prepare quarterly slide deck',
    description:
      'Summarize Q3 milestones, resource utilization, and upcoming deliverables into a concise 12-slide presentation for the Friday review meeting.',
    priority: 'High',
    category: 'Work',
    raisedAt: '2026-08-20T09:15:00',
    dueDate: '2026-08-28',
    status: 'Pending',
  },
  {
    id: 'TSK-102',
    header: 'Revise database indexing chapter',
    description:
      'Read through B-tree and hash indexing notes, solve five practice query optimization exercises, and write a brief cheat sheet.',
    priority: 'High',
    category: 'Academic',
    raisedAt: '2026-08-21T14:30:00',
    dueDate: '2026-08-28',
    status: 'Raised',
  },
  {
    id: 'TSK-103',
    header: 'Renew apartment electricity autopay',
    description:
      'Verify the linked bank account before the billing cycle resets and archive last month’s utility receipt.',
    priority: 'Medium',
    category: 'Finance',
    raisedAt: '2026-08-18T11:05:00',
    dueDate: '2026-09-02',
    status: 'Pending',
  },
  {
    id: 'TSK-104',
    header: 'Refactor navigation bar layout',
    description:
      'Clean up responsive breakpoints on the sidebar drawer and ensure keyboard focus outlines remain visible across all route links.',
    priority: 'Medium',
    category: 'Project',
    raisedAt: '2026-08-19T16:40:00',
    dueDate: '2026-09-05',
    status: 'Raised',
  },
  {
    id: 'TSK-105',
    header: 'Schedule annual dental checkup',
    description:
      'Call the neighborhood clinic to book a morning slot next week and confirm whether prior X-rays need to be brought along.',
    priority: 'Low',
    category: 'Health',
    raisedAt: '2026-08-16T10:00:00',
    dueDate: '2026-09-10',
    status: 'Raised',
  },
  {
    id: 'TSK-106',
    header: 'Organize family weekend dinner',
    description:
      'Finalize the menu, pick up fresh vegetables and desserts from the market, and confirm arrival times with everyone.',
    priority: 'Low',
    category: 'Personal',
    raisedAt: '2026-08-12T18:20:00',
    dueDate: '2026-08-22',
    status: 'Closed',
  },
  {
    id: 'TSK-107',
    header: 'Submit monthly expense statement',
    description:
      'Compile travel receipts, categorize software subscriptions, and submit the signed reimbursement PDF to the accounts portal.',
    priority: 'High',
    category: 'Finance',
    raisedAt: '2026-08-10T09:45:00',
    dueDate: '2026-08-18',
    status: 'Closed',
  },
  {
    id: 'TSK-108',
    header: 'Complete UI wireframe review',
    description:
      'Walk through the mobile dashboard prototype with teammates, note spacing adjustments, and export updated screens for development.',
    priority: 'Medium',
    category: 'Project',
    raisedAt: '2026-08-15T13:10:00',
    dueDate: '2026-08-29',
    status: 'Pending',
  },
];
