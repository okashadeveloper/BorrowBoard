import { useEffect, useRef } from 'react'
import type { ReactNode } from 'react'

export function Modal({ title, children, onClose }: { title: string; children: ReactNode; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const element = dialog.current
    element?.showModal()
    return () => element?.close()
  }, [])

  return (
    <dialog ref={dialog} className="modal" aria-labelledby="dialog-title" onCancel={event => {
      event.preventDefault()
      onClose()
    }}>
      <div className="modal-heading">
        <h2 id="dialog-title">{title}</h2>
        <button type="button" className="quiet-button" onClick={onClose} aria-label="Close dialog">×</button>
      </div>
      {children}
    </dialog>
  )
}
