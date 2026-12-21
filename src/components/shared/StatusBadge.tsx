import type { ComputedItemStatus } from '../../types/borrowboard'

type BadgeStatus = ComputedItemStatus | 'returned'

const badges: Record<BadgeStatus, { label: string; classes: string }> = {
  available: { label: 'Available', classes: 'bg-available-bg text-available' },
  pending: { label: 'Pending', classes: 'bg-pending-bg text-pending' },
  lent: { label: 'Lent out', classes: 'bg-lent-bg text-lent' },
  overdue: { label: 'Overdue', classes: 'bg-overdue-bg text-overdue' },
  returned: { label: 'Returned', classes: 'bg-returned-bg text-returned' },
}

export function StatusBadge({ status }: { status: BadgeStatus }) {
  const badge = badges[status]
  return <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${badge.classes}`}>{badge.label}</span>
}
