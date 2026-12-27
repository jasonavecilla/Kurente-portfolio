import { useState } from 'react'
import { send, EMAIL } from './api.js'

export default function Footer() {
  const [msg, setMsg] = useState('')
  async function submit(e) {
    e.preventDefault()
    const form = e.currentTarget
    setMsg('Sending…')
    try {
      await send({ email: form.elements.email.value, _subject: 'New updates subscriber' })
      form.reset(); setMsg('Thanks! Your email was submitted.')
    } catch { setMsg(`Not sent. Please email ${EMAIL}.`) }
  }
  return (
    <footer>© 2026 Kurente Labs
      <form id="ft" onSubmit={submit}>
        <input name="email" type="email" required placeholder="Email for updates" aria-label="Email for updates" />
        <button>Send</button>
        <span role="status">{msg}</span>
      </form>
    </footer>
  )
}
