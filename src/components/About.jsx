import { px } from '../data/products'

export default function About() {
  return (
    <div className="wrap max-w-3xl py-10">
      <h1 className="mb-6 text-4xl">Our story</h1>
      <img src={px(31094159, 1200)} alt="Goldsmith at work" className="mb-6 aspect-video w-full rounded-xl bg-maroon/10 object-cover" />
      <p className="leading-7">Since 1962, Vinod Kumar Jewellers has made gold ornaments that families pass down. Our artisans handcraft each piece in BIS Hallmarked 22-Karat gold.</p>
    </div>
  )
}
