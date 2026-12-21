
import { useState } from 'react'
import { products, rupees } from '../data/products'

export function ProductCard({ item, shop }) {
  const isAdded = shop.cart.includes(item.id)

  return (
    <article className="group flex min-w-0 flex-col overflow-hidden rounded-xl border border-amber-600/40 bg-white p-2 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg sm:p-3">

      {/* Product image */}
      <a href={`#/product/${item.id}`} className="relative block">
        <img
          src={item.image}
          alt={item.name}
          loading="lazy"
          className="aspect-square w-full rounded-lg bg-maroon/10 object-cover"
        />

        {/* Stock indicator */}
        <span className="absolute right-2 top-2 rounded-md bg-red-700 px-2 py-1 text-[10px] font-medium text-white sm:text-xs">
          Only {item.left} left
        </span>

        {/* Product name */}
        <h3 className="mt-2 line-clamp-2 min-h-10 text-sm font-medium leading-5 text-gray-800 sm:text-base">
          {item.name}
        </h3>
      </a>

      {/* Price and cart button */}
      <div className="mt-auto flex flex-wrap items-center justify-between gap-2 pt-3">
        <strong className="text-sm text-gray-900 sm:text-base">
          {rupees(item.price)}
        </strong>

        <button
          className="btn min-h-9 flex-1 px-2 text-xs sm:flex-none sm:px-4 sm:text-sm"
          disabled={isAdded}
          onClick={() => shop.add(item.id)}
        >
          {isAdded ? 'Added' : 'Add to cart'}
        </button>
      </div>
    </article>
  )
}

const tabs = [
  'All Jewellery',
  'Gold Jewellery',
  'Daily Wearables',
  'Earrings',
  'Wedding'
]

export default function Designs({ shop, initial }) {
  const [tab, setTab] = useState(
    initial ? decodeURIComponent(initial) : tabs[0]
  )

  const [sort, setSort] = useState('popular')

  const list = products
    .filter((p) => tab === tabs[0] || p.category === tab)
    .sort((a, b) => {
      if (sort === 'low') return a.price - b.price
      if (sort === 'high') return b.price - a.price
      return 0
    })

  return (
    <>
      {/* Category navigation */}
      <div className="sticky top-0 z-20 bg-maroon shadow-md">
        <div className="flex gap-2 overflow-x-auto px-3 py-3 scrollbar-hide sm:justify-center sm:px-5">
          {tabs.map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`shrink-0 whitespace-nowrap rounded-lg border border-gold/40 px-3 py-2 text-xs transition-colors sm:px-4 sm:text-sm ${
                t === tab
                  ? 'bg-gold text-maroon font-semibold'
                  : 'text-ivory hover:bg-gold/20'
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {/* Product listing */}
      <section className="wrap mx-auto w-full px-3 py-4 sm:px-5 sm:py-6 lg:px-8">

        {/* Results and sorting */}
        <div className="mb-4 flex flex-col gap-3 sm:mb-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-gray-700">
            Showing <strong>{list.length}</strong> results
          </p>

          <label className="flex items-center justify-between gap-3 text-sm text-gray-700 sm:justify-end">
            <span>Sort by</span>

            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="min-h-10 flex-1 rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm outline-none focus:border-amber-600 sm:flex-none"
            >
              <option value="popular">Popularity</option>
              <option value="low">Price: low to high</option>
              <option value="high">Price: high to low</option>
            </select>
          </label>
        </div>

        {/* Responsive product grid */}
        {list.length > 0 ? (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-2 sm:gap-4 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-4">
            {list.map((p) => (
              <ProductCard key={p.id} item={p} shop={shop} />
            ))}
          </div>
        ) : (
          <div className="py-16 text-center">
            <p className="text-lg font-medium text-gray-700">
              No jewellery found.
            </p>
            <p className="mt-2 text-sm text-gray-500">
              Try selecting another category.
            </p>
          </div>
        )}
      </section>
    </>
  )
}
