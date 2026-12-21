import { products } from '../data/products'
import { ProductCard } from './Designs'

export default function Wishlist({ shop }) {
  const items = products.filter((p) => shop.wish.includes(p.id))
  return (
    <div className="wrap py-10">
      <h1 className="mb-6 text-3xl">Your wishlist</h1>
      {!items.length && <p>Tap the heart on a product to save it here. <a href="#/designs" className="underline">Browse designs</a></p>}
      <div className="grid gap-4 sm:grid-cols-3">{items.map((p) => (
        <div key={p.id}><ProductCard item={p} shop={shop} /><button className="mt-1 text-sm underline" onClick={() => shop.toggle(p.id)}>Remove</button></div>
      ))}</div>
    </div>
  )
}
