import { useState } from 'react'
import type { FormEvent } from 'react'
import { Modal } from '../shared/Modal'
import { useBorrowBoard } from '../../store/useBorrowBoard'
import { useFeedback } from './feedback'

export function AddUserForm({ onClose }: { onClose: () => void }) {
  const { addUser } = useBorrowBoard()
  const announce = useFeedback()
  const [error, setError] = useState('')

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const result = addUser(String(data.get('name')), String(data.get('campusTag')))
    if (!result.ok) return setError(result.error)
    announce(result, 'User added and selected.')
    onClose()
  }

  return (
    <Modal title="Add a user" onClose={onClose}>
      <form className="form-stack" onSubmit={submit}>
        <label className="field-label">Name<input autoFocus name="name" required maxLength={80} placeholder="Full name" /></label>
        <label className="field-label">Campus tag <span className="optional-label">(optional)</span><input name="campusTag" maxLength={32} placeholder="e.g. CS-26" /></label>
        {error && <p className="form-error" role="alert">{error}</p>}
        <div className="modal-actions">
          <button type="button" className="button button-secondary" onClick={onClose}>Cancel</button>
          <button type="submit" className="button button-primary">Add user</button>
        </div>
      </form>
    </Modal>
  )
}
