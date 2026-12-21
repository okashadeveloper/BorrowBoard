import { useState } from 'react'
import type { FormEvent } from 'react'
import { Modal } from '../shared/Modal'
import { categories } from '../../types/borrowboard'
import type { Category, Item } from '../../types/borrowboard'
import { useBorrowBoard } from '../../store/useBorrowBoard'
import { useFeedback } from '../Layout/feedback'

export function ItemForm({ item, onClose }: { item?: Item; onClose: () => void }) {
  const { addItem, editItem } = useBorrowBoard()
  const announce = useFeedback()
  const [error, setError] = useState('')

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const values = {
      name: String(data.get('name')),
      category: String(data.get('category')) as Category,
      description: String(data.get('description')),
    }
    const result = item ? editItem(item.id, values) : addItem(values)
    if (!result.ok) return setError(result.error)
    announce(result, item ? 'Item updated.' : 'Item listed.')
    onClose()
  }

  return (
    <Modal title={item ? 'Edit item' : 'List an item'} onClose={onClose}>
      <form className="form-stack" onSubmit={submit}>
        <label className="field-label">Item name<input autoFocus name="name" required maxLength={100} defaultValue={item?.name} placeholder="e.g. Scientific calculator" /></label>
        <label className="field-label">Category<select name="category" required defaultValue={item?.category ?? ''}>
          <option value="" disabled>Select a category</option>
          {categories.map(category => <option key={category}>{category}</option>)}
        </select></label>
        <label className="field-label">Description <span className="optional-label">(optional)</span>
          <textarea name="description" rows={3} maxLength={400} defaultValue={item?.description} placeholder="Anything the borrower should know?" />
        </label>
        {error && <p className="form-error" role="alert">{error}</p>}
        <div className="modal-actions">
          <button type="button" className="button button-secondary" onClick={onClose}>Cancel</button>
          <button type="submit" className="button button-primary">{item ? 'Save changes' : 'List item'}</button>
        </div>
      </form>
    </Modal>
  )
}
