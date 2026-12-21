import { useState } from 'react'

export function EnquiryForm({ title, intro, label }) {
  const [note, setNote] = useState('')
  const submit = (e) => {
    e.preventDefault()
    const d = new FormData(e.target)
    const body = `${d.get('message')}\n\n${d.get('name')}, ${d.get('phone')}`
    location.href = `mailto:info@vinodkumarjewellers.com?subject=${encodeURIComponent(title)}&body=${encodeURIComponent(body)}`
    setNote('Send the email that opens in your mail app to finish.')
  }
  return (
    <form onSubmit={submit} className="wrap grid max-w-xl gap-3 py-10">
      <h1 className="text-4xl">{title}</h1><p>{intro}</p>
      <input name="name" required placeholder="Your name" className="field" />
      <input name="phone" required type="tel" placeholder="Phone number" className="field" />
      <textarea name="message" required rows="5" placeholder={label} className="field" />
      <button className="btn">Send enquiry</button>
      <p role="status">{note}</p>
    </form>
  )
}

// Put your real email here. FormSubmit sends the enquiry and image to it.
const EMAIL = 'info@vinodkumarjewellers.com'

export default function CustomOrder() {
  const [preview, setPreview] = useState('')
  const [error, setError] = useState('')

  const pick = (e) => {
    const file = e.target.files[0]
    setError('')
    setPreview('')
    if (!file) return
    if (!file.type.startsWith('image/') || file.size > 5 * 1024 * 1024) {
      setError('Choose an image smaller than 5 MB.')
      e.target.value = ''
      return
    }
    setPreview(URL.createObjectURL(file))
  }

  return (
    <form action={`https://formsubmit.co/${EMAIL}`} method="POST" encType="multipart/form-data" className="wrap grid max-w-xl gap-3 py-10">
      <h1 className="text-4xl">Custom order</h1>
      <p>Send us your design and our artisans will make it.</p>
      <input type="hidden" name="_subject" value="New custom order" />
      <input name="name" required placeholder="Your name" className="field" />
      <input name="phone" required type="tel" placeholder="Phone number" className="field" />
      <textarea name="message" required rows="5" placeholder="Jewellery type, weight, budget and date needed" className="field" />
      <label className="text-sm font-medium">
        Your design (image, up to 5 MB)
        <input type="file" name="attachment" accept="image/*" onChange={pick} className="field mt-1" />
      </label>
      {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
      {preview && <img src={preview} alt="Your selected design" className="max-h-64 rounded-lg" />}
      <button className="btn">Send enquiry</button>
    </form>
  )
}
