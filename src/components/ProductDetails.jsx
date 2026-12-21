import { products, rupees } from '../data/products'
import { ProductCard } from './Designs'

export default function ProductDetails({ shop, id }) {
  const item = products.find((p) => p.id === id)
  if (!item) return <p className="wrap py-16">Product not found. <a href="#/designs" className="underline">See all designs</a></p>
  const similar = [...products].filter((p) => p.id !== id).sort((a, b) => (b.category === item.category) - (a.category === item.category)).slice(0, 3)
  const buy = () => { if (!shop.cart.includes(id)) shop.add(id); location.hash = '#/cart' }
  return (
    <div className="wrap py-8">
      <div className="grid gap-8 md:grid-cols-2">
        <img src={item.image} alt={item.name} className="aspect-square w-full rounded-2xl bg-maroon/10 object-cover" />
        <div>
          <div className="flex justify-between gap-4">
            <h1 className="text-3xl">{item.name}</h1>
            <button aria-label="Toggle wishlist" onClick={() => shop.toggle(id)} className="text-3xl">{shop.wish.includes(id) ? '♥' : '♡'}</button>
          </div>
          <p className="my-5">Handcrafted in 22K BIS Hallmarked gold with traditional detailing, made for celebrations and everyday heirlooms.</p>
          <p className="mb-5 text-2xl">{rupees(item.price)} <span className="ml-4 text-sm text-maroon">Only {item.left} left</span></p>
          <div className="grid gap-3">
            <button className="btn" onClick={() => !shop.cart.includes(id) && shop.add(id)}>{shop.cart.includes(id) ? 'Added to cart' : 'Add to cart'}</button>
            <button className="btn" onClick={buy}>Buy now</button>
          </div>
        </div>
      </div>
      <h2 className="mb-4 mt-12 text-2xl">View similar</h2>
      <div className="grid gap-4 sm:grid-cols-3">{similar.map((p) => <ProductCard key={p.id} item={p} shop={shop} />)}</div>
      <p className="mt-8 text-center"><a href="#/designs" className="rounded-full bg-maroon px-10 py-2 text-ivory">Explore more</a></p>
    </div>
  )
}
