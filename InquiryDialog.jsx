import { useEffect, useRef, useState } from 'react'
import { send, EMAIL } from './api.js'

const features = ['Load estimate', 'Voltage drop', 'Material list and quotation', 'Project tracking', 'Billing']

export default function InquiryDialog({ topic, onClose }) {
  const ref = useRef(null)
  const [status, setStatus] = useState('')
  const early = topic === 'Early access'
  useEffect(() => { if (!ref.current.open) ref.current.showModal() }, [])

  async function submit(e) {
    e.preventDefault()
    const data = Object.fromEntries(new FormData(e.currentTarget))
    setStatus('sending')
    try {
      await send({ ...data, _subject: `New client inquiry - ${topic}` })
      setStatus('ok')
    } catch { setStatus('error') }
  }

  return (
    <dialog id="sg" ref={ref} onClose={onClose}>
      <header>
        <div><h3>{early ? 'Join early access' : 'Request a quote'}</h3>
          <p>{early ? 'Your suggestions help shape the system.' : 'Tell us what you need built or fixed.'}</p></div>
        <button type="button" className="x" aria-label="Close" onClick={onClose}>×</button>
      </header>
      {status === 'ok' ? (
        <div className="st" role="status"><p>Thank you! Your request was submitted.</p><button className="go" onClick={onClose}>Done</button></div>
      ) : (
        <form onSubmit={submit}>
          <label>Full name<input name="name" autoComplete="name" required /></label>
          <label>Email<input name="email" type="email" autoComplete="email" required /></label>
          {early ? (<>
            <label>Company (optional)<input name="company" /></label>
            <label>Team size<select name="team" required defaultValue=""><option value="">Choose one</option>{['1', '2-5', '6-20', '21+'].map(o => <option key={o}>{o}</option>)}</select></label>
            <p><b>Which features do you want?</b></p>
            {features.map(f => <label className="ck" key={f}><input type="checkbox" name={`Feature: ${f}`} value="Yes" />{f}</label>)}
            <label>Suggest your own feature (optional)<textarea name="suggested_feature" rows="2" /></label>
          </>) : (<>
            <label>Phone or Messenger (optional)<input name="phone" autoComplete="tel" /></label>
            <label>Service needed<select name="service" required defaultValue=""><option value="">Choose one</option>{['Website', 'App', 'Electrical', 'Other'].map(o => <option key={o}>{o}</option>)}</select></label>
          </>)}
          <label>{early ? 'What slows your work down the most?' : 'Project details'}<textarea name="message" rows="4" required /></label>
          <input name="_honey" tabIndex={-1} autoComplete="off" />
          {status === 'error' && <p role="alert">Not sent. Please email {EMAIL}.</p>}
          <button className="go" disabled={status === 'sending'}>{status === 'sending' ? 'Sending…' : early ? 'Join early access' : 'Send request'}</button>
        </form>
      )}
    </dialog>
  )
}
