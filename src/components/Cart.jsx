import { products, rupees } from '../data/products'

export default function Cart({ shop }) {
  const items = products.filter((p) => shop.cart.includes(p.id))
  return (
    <div className="wrap max-w-2xl py-10">
      <h1 className="mb-6 text-3xl">Your cart</h1>
      {!items.length && <p>Your cart is empty. <a href="#/designs" className="underline">Browse designs</a></p>}
      {items.map((p) => (
        <div key={p.id} className="flex items-center gap-4 border-b py-3">
          <img src={p.image} alt="" className="size-16 rounded bg-maroon/10 object-cover" />
          <div className="flex-1"><p>{p.name}</p><strong>{rupees(p.price)}</strong></div>
          <button className="text-sm underline" onClick={() => shop.remove(p.id)}>Remove</button>
        </div>
      ))}
      {!!items.length && <><p className="my-5 text-right text-xl">Total {rupees(items.reduce((s, p) => s + p.price, 0))}</p><a href="#/contact" className="btn w-full">Enquire to order</a></>}
    </div>
  )
}
