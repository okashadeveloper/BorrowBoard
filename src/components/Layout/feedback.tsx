import { createContext, useContext, useEffect, useState } from 'react'
import type { ReactNode } from 'react'
import type { StoreResult } from '../../store/contract'

const FeedbackContext = createContext<(result: StoreResult, message: string) => boolean>(() => false)

export function FeedbackProvider({ children }: { children: ReactNode }) {
  const [feedback, setFeedback] = useState<{ text: string; error: boolean } | null>(null)

  useEffect(() => {
    if (!feedback) return
    const timer = window.setTimeout(() => setFeedback(null), 5500)
    return () => window.clearTimeout(timer)
  }, [feedback])

  function announce(result: StoreResult, message: string) {
    setFeedback(result.ok ? { text: message, error: false } : { text: result.error, error: true })
    return result.ok
  }

  return (
    <FeedbackContext.Provider value={announce}>
      {children}
      <div className="feedback-region" aria-live="polite" aria-atomic="true">
        {feedback && (
          <div className={feedback.error ? 'feedback feedback-error' : 'feedback'}>
            <span>{feedback.text}</span>
            <button type="button" className="quiet-button" aria-label="Dismiss message" onClick={() => setFeedback(null)}>×</button>
          </div>
        )}
      </div>
    </FeedbackContext.Provider>
  )
}

export function useFeedback() {
  return useContext(FeedbackContext)
}
