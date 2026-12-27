export const EMAIL = 'avecillajason77@gmail.com'
export async function send(data) {
  const res = await fetch(`https://formsubmit.co/ajax/${EMAIL}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify(data),
  })
  const out = await res.json().catch(() => ({}))
  if (!res.ok || String(out.success) === 'false') throw new Error('send failed')
}
