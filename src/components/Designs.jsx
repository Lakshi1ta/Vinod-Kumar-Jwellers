import { useState } from 'react'
import { products, rupees } from '../data/products'

export function ProductCard({ item, shop }) {
  return (
    <article className="flex flex-col rounded-xl border border-amber-600/40 bg-white p-2">
      <a href={`#/product/${item.id}`} className="relative">
        <img src={item.image} alt={item.name} className="aspect-square w-full rounded-lg bg-maroon/10 object-cover" />
        <span className="absolute right-2 top-2 rounded bg-red-700 px-2 py-1 text-xs text-white">Only {item.left} left</span>
        <h3 className="mt-2">{item.name}</h3>
      </a>
      <div className="mt-auto flex items-center justify-between gap-2 pt-3">
        <strong>{rupees(item.price)}</strong>
        <button className="btn" disabled={shop.cart.includes(item.id)} onClick={() => shop.add(item.id)}>{shop.cart.includes(item.id) ? 'Added' : 'Add to cart'}</button>
      </div>
    </article>
  )
}

const tabs = ['All Jewellery', 'Gold Jewellery', 'Daily Wearables', 'Earrings', 'Wedding']

export default function Designs({ shop, initial }) {
  const [tab, setTab] = useState(initial ? decodeURIComponent(initial) : tabs[0])
  const [sort, setSort] = useState('popular')
  const list = products.filter((p) => tab === tabs[0] || p.category === tab)
  if (sort !== 'popular') list.sort((a, b) => sort === 'low' ? a.price - b.price : b.price - a.price)
  return (
    <>
      <div className="flex justify-center gap-2 overflow-x-auto bg-maroon p-3">
        {tabs.map((t) => <button key={t} onClick={() => setTab(t)} className={`whitespace-nowrap rounded-lg border border-gold/40 px-4 py-2 text-sm ${t === tab ? 'bg-gold' : 'text-ivory'}`}>{t}</button>)}
      </div>
      <div className="wrap">
        <div className="my-5 flex justify-between text-sm">
          <p>Showing {list.length} results</p>
          <label>Sort by <select value={sort} onChange={(e) => setSort(e.target.value)} className="rounded border bg-white p-1">
            <option value="popular">Popularity</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option>
          </select></label>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{list.map((p) => <ProductCard key={p.id} item={p} shop={shop} />)}</div>
      </div>
    </>
  )
}
