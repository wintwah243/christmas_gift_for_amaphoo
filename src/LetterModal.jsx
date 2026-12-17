import { useEffect, useRef, useState } from 'react'

const RSVP_WEBHOOK = import.meta.env.VITE_RSVP_WEBHOOK_URL
const HEART_POSITIONS = [5, 15, 24, 33, 42, 51, 60, 69, 78, 87, 95]

async function sendReply(invite, answer, signal) {
  const response = await fetch(RSVP_WEBHOOK, {
    method: 'POST',
    body: new URLSearchParams({ invite, action: 'submit', answer }),
    credentials: 'omit',
    referrerPolicy: 'no-referrer',
    signal: AbortSignal.any([signal, AbortSignal.timeout(12_000)]),
  })

  const result = await response.json()
  if (response.status === 404 && result?.state === 'invalid') return { state: 'invalid' }
  if (!response.ok || result?.state !== 'sent') throw new Error('RSVP delivery was not confirmed')
  return { state: 'sent', answer }
}

export default function LetterModal({ onClose, text }) {
  const dialogRef = useRef(null)
  const titleRef = useRef(null)
  const requestRef = useRef(null)
  const [invite] = useState(() => new URLSearchParams(window.location.hash.slice(1)).get('invite'))
  const [result, setResult] = useState({ state: 'ready' })
  const available = Boolean(RSVP_WEBHOOK && invite)
  const view = available ? result.state : 'unavailable'
  const canReply = available && view !== 'submitting' && view !== 'invalid'

  useEffect(() => {
    const dialog = dialogRef.current
    dialog.showModal()
    titleRef.current.focus()
    return () => dialog.close()
  }, [])

  useEffect(() => () => requestRef.current?.abort(), [])

  async function submitReply(answer) {
    if (!canReply || requestRef.current) return
    const controller = new AbortController()
    requestRef.current = controller
    setResult({ state: 'submitting' })
    try {
      const next = await sendReply(invite, answer, controller.signal)
      if (!controller.signal.aborted) setResult(next)
    } catch {
      if (!controller.signal.aborted) setResult({ state: 'error' })
    } finally {
      requestRef.current = null
    }
  }

  function close() {
    dialogRef.current.close()
    onClose()
  }

  return (
    <dialog
      ref={dialogRef}
      className="letter-dialog"
      aria-labelledby="letter-title"
      onCancel={(event) => {
        event.preventDefault()
        close()
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) close()
      }}
    >
      <article className="letter-paper">
        <header className="letter-header">
          <span className="letter-envelope" aria-hidden="true"><span>♥</span></span>
          <h2 ref={titleRef} id="letter-title" className="font-pixel" tabIndex={-1}>A Christmas Letter For You</h2>
        </header>
        <p className="letter-message">{text}</p>
        <section className="letter-rsvp" aria-labelledby="rsvp-question">
          <h3 id="rsvp-question">Will you go on a Christmas date with me?</h3>
          <div className="letter-actions">
            <button type="button" className="pixel-btn letter-yes" disabled={!canReply} onClick={() => submitReply('yes')}>Yes</button>
            <button type="button" className="pixel-btn letter-no" disabled={!canReply} onClick={() => submitReply('no')}>No</button>
          </div>
          <div role="status">
            {view === 'submitting' && <p>Sending your reply…</p>}
            {view === 'error' && <p>Couldn’t confirm delivery. You can choose an answer again.</p>}
            {view === 'unavailable' && !RSVP_WEBHOOK && <p>Replies aren’t set up yet.</p>}
            {(view === 'invalid' || (view === 'unavailable' && RSVP_WEBHOOK)) && <p>Open your invitation link to reply.</p>}
            {view === 'sent' && (
              <div className="letter-result">
                <span aria-hidden="true">{result.answer === 'yes' ? '💖' : '😔'}</span>
                <p>{result.answer === 'yes' ? 'It’s a date! Your yes was sent.' : 'Your no was sent. Thank you for letting me know.'}</p>
              </div>
            )}
          </div>
        </section>
        <footer className="letter-footer">
          <button type="button" className="pixel-btn letter-no" onClick={close}>Close</button>
        </footer>
      </article>
      {view === 'sent' && result.answer === 'yes' && (
        <div className="letter-hearts" aria-hidden="true">
          {HEART_POSITIONS.map((left, index) => (
            <span key={left} style={{ left: `${left}%`, animationDelay: `${(index % 5) * 0.17}s` }}>♥</span>
          ))}
        </div>
      )}
    </dialog>
  )
}
