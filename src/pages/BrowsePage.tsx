import { useState } from 'react'
import { categories } from '../types/borrowboard'
import type { Item } from '../types/borrowboard'
import { useBorrowBoard } from '../store/useBorrowBoard'
import { useFeedback } from '../components/Layout/feedback'
import { ItemCard } from '../components/Browse/ItemCard'
import { ItemForm } from '../components/Browse/ItemForm'
import { RequestForm } from '../components/Browse/RequestForm'
import { Modal } from '../components/shared/Modal'

type Dialog = { kind: 'list' } | { kind: 'edit' | 'request' | 'delete'; itemId: string }

export default function BrowsePage() {
  const store = useBorrowBoard()
  const { state, getActiveLoanForItem, getItemStatus, deleteItem, joinWaitlist, leaveWaitlist } = store
  const announce = useFeedback()
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('')
  const [availableOnly, setAvailableOnly] = useState(false)
  const [dialog, setDialog] = useState<Dialog | null>(null)
  const [deleteError, setDeleteError] = useState('')
  const query = search.trim().toLowerCase()
  const visibleItems = state.items.filter(item =>
    item.name.toLowerCase().includes(query) &&
    (!category || item.category === category) &&
    (!availableOnly || !getActiveLoanForItem(item.id)),
  )
  const selected = dialog && 'itemId' in dialog ? state.items.find(item => item.id === dialog.itemId) : undefined
  const close = () => setDialog(null)
  const names = new Map(state.users.map(user => [user.id, user.name]))
  const hasFilters = Boolean(query || category || availableOnly)

  function clearFilters() {
    setSearch('')
    setCategory('')
    setAvailableOnly(false)
  }

  function remove(item: Item) {
    const result = deleteItem(item.id)
    if (!result.ok) return setDeleteError(result.error)
    announce(result, 'Item removed from the board.')
    close()
  }

  return (
    <>
      <section className="browse-intro" aria-labelledby="browse-title">
        <div>
          <h1 id="browse-title">Campus lending board</h1>
          <p>Find something to borrow or list an item you can lend.</p>
        </div>
        <button type="button" className="button button-primary" onClick={() => setDialog({ kind: 'list' })}>+ List an item</button>
      </section>

      <div className="browse-filters" aria-label="Item filters">
        <label className="field-label search-field">Search by name<input type="search" value={search} onChange={event => setSearch(event.target.value)} placeholder="Search items" /></label>
        <label className="field-label category-field">Category<select value={category} onChange={event => setCategory(event.target.value)}>
          <option value="">All categories</option>
          {categories.map(value => <option key={value}>{value}</option>)}
        </select></label>
        <label className="availability-field"><input type="checkbox" checked={availableOnly} onChange={event => setAvailableOnly(event.target.checked)} />Available now</label>
      </div>

      <div className="results-line"><p aria-live="polite">{visibleItems.length} {visibleItems.length === 1 ? 'item' : 'items'}</p>
        {hasFilters && <button type="button" className="text-button" onClick={clearFilters}>Clear filters</button>}
      </div>
      {visibleItems.length === 0 ? (
        <div className="empty-state">
          <h2>{hasFilters ? 'No items match' : 'No items yet'}</h2>
          <p>{hasFilters ? 'Try another search or clear the filters.' : 'List the first item you can lend.'}</p>
        </div>
      ) : (
        <div className="item-grid">
          {visibleItems.map(item => {
            const loan = getActiveLoanForItem(item.id)
            const queue = state.waitlist.filter(entry => entry.itemId === item.id)
            return <ItemCard
              key={item.id}
              item={item}
              status={getItemStatus(item.id)}
              owner={names.get(item.ownerId) ?? 'Unknown user'}
              borrower={loan ? names.get(loan.borrowerId) : undefined}
              loan={loan}
              isOwner={item.ownerId === state.currentUserId}
              isPending={state.requests.some(request => request.itemId === item.id && request.borrowerId === state.currentUserId && request.status === 'pending')}
              waitlistPosition={queue.findIndex(entry => entry.userId === state.currentUserId) + 1}
              canJoinWaitlist={!!loan && loan.borrowerId !== state.currentUserId}
              onEdit={() => setDialog({ kind: 'edit', itemId: item.id })}
              onDelete={() => {
                setDeleteError('')
                setDialog({ kind: 'delete', itemId: item.id })
              }}
              onRequest={() => setDialog({ kind: 'request', itemId: item.id })}
              onJoinWaitlist={() => announce(joinWaitlist(item.id, state.currentUserId), 'You joined the waitlist.')}
              onLeaveWaitlist={() => announce(leaveWaitlist(item.id, state.currentUserId), 'You left the waitlist.')}
            />
          })}
        </div>
      )}

      {dialog?.kind === 'list' && <ItemForm onClose={close} />}
      {dialog?.kind === 'edit' && selected && <ItemForm item={selected} onClose={close} />}
      {dialog?.kind === 'request' && selected && <RequestForm item={selected} onClose={close} />}
      {dialog?.kind === 'delete' && selected && (
        <Modal title="Delete item?" onClose={close}>
          <p className="modal-description">{getActiveLoanForItem(selected.id)
            ? `Mark ${selected.name} returned before deleting it.`
            : `Remove ${selected.name} from the lending board?`}</p>
          {deleteError && <p className="form-error" role="alert">{deleteError}</p>}
          <div className="modal-actions">
            <button type="button" className="button button-secondary" onClick={close}>Cancel</button>
            <button type="button" className="button button-danger" disabled={!!getActiveLoanForItem(selected.id)} onClick={() => remove(selected)}>Delete item</button>
          </div>
        </Modal>
      )}
    </>
  )
}
