import { StatusBadge } from '../shared/StatusBadge'
import type { ComputedItemStatus, Item, Loan } from '../../types/borrowboard'

export function ItemCard({
  item, status, owner, borrower, loan, isOwner, isPending, waitlistPosition, canJoinWaitlist,
  onEdit, onDelete, onRequest, onJoinWaitlist, onLeaveWaitlist,
}: {
  item: Item
  status: ComputedItemStatus
  owner: string
  borrower?: string
  loan?: Loan
  isOwner: boolean
  isPending: boolean
  waitlistPosition: number
  canJoinWaitlist: boolean
  onEdit: () => void
  onDelete: () => void
  onRequest: () => void
  onJoinWaitlist: () => void
  onLeaveWaitlist: () => void
}) {
  return (
    <article className={status === 'overdue' ? 'item-card item-card-overdue' : 'item-card'} aria-label={item.name}>
      {item.photoDataUrl && <img className="item-photo" src={item.photoDataUrl} alt={item.name} loading="lazy" />}
      <div className="item-card-content">
        <div className="item-card-top">
          <span className="category-label">{item.category}</span>
          <StatusBadge status={status} />
        </div>
        <h2>{item.name}</h2>
        <p className="item-meta">Owned by {owner}</p>
        {item.description && <p className="item-description">{item.description}</p>}
        {loan && (
          <dl className="loan-details">
            <div><dt>Borrower</dt><dd>{borrower ?? 'Unknown user'}</dd></div>
            <div><dt>Due date</dt><dd><time dateTime={loan.dueDate}>{loan.dueDate}</time></dd></div>
          </dl>
        )}
        {waitlistPosition > 0 && (
          <p className={!loan && waitlistPosition === 1 && !isPending ? 'waitlist-notice waitlist-ready' : 'waitlist-notice'}>
            {!loan && waitlistPosition === 1 && !isPending ? 'Your turn to request' : `Waitlist position ${waitlistPosition}`}
          </p>
        )}
        <div className="item-actions">
          {isOwner ? (
            <>
              <button type="button" className="button button-secondary" onClick={onEdit}>Edit</button>
              <button type="button" className="button button-secondary" onClick={onDelete}>Delete</button>
            </>
          ) : (
            <>
              <button type="button" className="button button-secondary" onClick={onRequest} disabled={!!loan || isPending}>
                {loan ? 'Unavailable' : isPending ? 'Request pending' : 'Request item'}
              </button>
              {waitlistPosition > 0 && <button type="button" className="button button-secondary" onClick={onLeaveWaitlist}>Leave waitlist</button>}
              {waitlistPosition === 0 && canJoinWaitlist && <button type="button" className="button button-secondary" onClick={onJoinWaitlist}>Join waitlist</button>}
            </>
          )}
        </div>
      </div>
    </article>
  )
}
