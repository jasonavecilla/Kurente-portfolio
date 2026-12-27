import { useState } from 'react'
import Sections from './Sections.jsx'
import InquiryDialog from './InquiryDialog.jsx'
import Footer from './Footer.jsx'
import Faq from './Faq.jsx'

const links = ['Services', 'System', 'Projects', 'Tools', 'About', 'Contact']

export default function App() {
  const [topic, setTopic] = useState(null)
  return (
    <>
      <nav><b>Kurente Labs</b>{links.map(l => <a key={l} href={`#${l.toLowerCase()}`}>{l}</a>)}</nav>
      <Sections onInquire={setTopic} />
      <Faq />
      <Footer />
      {topic && <InquiryDialog topic={topic} onClose={() => setTopic(null)} />}
    </>
  )
}
