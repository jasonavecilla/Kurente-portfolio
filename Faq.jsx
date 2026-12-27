import { useState } from 'react'

const faqs = [
  ['What can Kurente Labs do for me?', 'Drafting support, early load estimates, and websites and apps for contractors.'],
  ['Can the drawings be used for a permit?', 'Electrical plans for permits must be reviewed, signed and sealed by a licensed electrical engineer first.'],
  ['How do we start?', 'Send the location, building type and what you need.'],
  ['Is the contractor system available?', 'Not yet. It is still in development, and you can join early access.'],
]

export default function Faq() {
  const [open, setOpen] = useState(0)
  return (
    <section id="faq">
      <h2>Frequently asked questions</h2>
      <div className="faq">
        {faqs.map(([q, a], i) => (
          <div key={q}>
            <button aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)}>{q}</button>
            {open === i && <p>{a}</p>}
          </div>
        ))}
      </div>
    </section>
  )
}
