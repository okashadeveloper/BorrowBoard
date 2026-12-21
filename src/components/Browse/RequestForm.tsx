import { useState } from 'react'
import type { FormEvent } from 'react'
import { Modal } from '../shared/Modal'
import type { Item } from '../../types/borrowboard'
import { useBorrowBoard } from '../../store/useBorrowBoard'
import { useFeedback } from '../Layout/feedback'

export function RequestForm({ item, onClose }: { item: Item; onClose: () => void }) {
  const { state, createRequest } = useBorrowBoard()
  const announce = useFeedback()
  const [error, setError] = useState('')

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const result = createRequest(item.id, state.currentUserId, String(data.get('dueDate')), String(data.get('note')))
    if (!result.ok) return setError(result.error)
    announce(result, 'Request sent to the owner.')
    onClose()
  }

  return (
    <Modal title="Request item" onClose={onClose}>
      <p className="modal-description">{item.name}</p>
      <form className="form-stack" onSubmit={submit}>
        <label className="field-label">Return date<input autoFocus name="dueDate" type="date" required /></label>
        <label className="field-label">Note <span className="optional-label">(optional)</span><textarea name="note" rows={3} maxLength={400} placeholder="Add a message for the owner" /></label>
        {error && <p className="form-error" role="alert">{error}</p>}
        <div className="modal-actions">
          <button type="button" className="button button-secondary" onClick={onClose}>Cancel</button>
          <button type="submit" className="button button-primary">Send request</button>
        </div>
      </form>
    </Modal>
  )
}
