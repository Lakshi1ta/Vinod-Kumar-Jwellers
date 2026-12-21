import { useState } from 'react'

const links = [['Gold','designs/Gold Jewellery'],['New Designs','designs'],['Custom Order','custom'],['About Us','about'],['Contact','contact']]

export function Navbar({ shop }) {
  const [open, setOpen] = useState(false)
  return (
    <header className="sticky top-0 z-10 bg-deep text-ivory">
      <p className="bg-gold px-3 py-1 text-center text-xs text-deep">100% BIS Hallmarked 22K Gold. Insured shipping across India.</p>
      <nav className="wrap flex flex-wrap items-center gap-x-3 py-3">
        <a href="#/" onClick={() => setOpen(false)} className="min-w-0 flex-1 font-serif text-base text-gold sm:text-xl md:flex-none">Vinod Kumar Jewellers</a>
        <div id="menu" className={`${open ? 'flex' : 'hidden'} order-last w-full flex-col pt-2 text-sm md:order-none md:ml-auto md:mr-6 md:flex md:w-auto md:flex-row md:gap-5 md:pt-0`}>
          {links.map(([t, to]) => <a key={t} href={`#/${to}`} onClick={() => setOpen(false)} className="border-t border-ivory/10 py-3 hover:text-gold md:border-0 md:py-0">{t}</a>)}
        </div>
        <div className="flex shrink-0 items-center gap-4 text-sm" onClick={() => setOpen(false)}>
          <a href="#/wishlist">♡ {shop.wish.length}</a>
          <a href="#/cart" aria-label={`Cart, ${shop.cart.length} items`} className="relative hover:text-gold">
            <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="9" cy="20" r="1" /><circle cx="18" cy="20" r="1" />
              <path d="M2 3h3l3 12h11l2-8H6" />
            </svg>
            {shop.cart.length > 0 && <span className="absolute -right-2 -top-2 rounded-full bg-gold px-1 text-[10px] text-deep">{shop.cart.length}</span>}
          </a>
        </div>
        <button type="button" onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open} aria-controls="menu" className="shrink-0 p-1 md:hidden">
          <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <path d={open ? 'M6 6l12 12M18 6L6 18' : 'M4 7h16M4 12h16M4 17h16'} />
          </svg>
        </button>
      </nav>
    </header>
  )
}

export function Footer() {
  return (
    <footer className="mt-16 border-t-2 border-gold bg-deep py-10 text-sm text-ivory">
      <div className="wrap grid gap-8 sm:grid-cols-3">
        <div><h3 className="text-xl text-gold">Vinod Kumar Jewellers</h3><p className="mt-2">Handcrafted 22K BIS Hallmarked gold jewellery since 1962.</p></div>
        <div className="flex flex-col gap-1"><a href="#/designs">All Jewellery</a><a href="#/custom">Custom Order</a><a href="#/about">Our Story</a><a href="#/contact">Contact Us</a></div>
        <p>Delhi and Mumbai<br />+91 98100 XXXXX<br />info@vinodkumarjewellers.com</p>
      </div>
      <p className="mt-8 text-center text-xs opacity-60">© 2026 Vinod Kumar Jewellers. All rights reserved.</p>
    </footer>
  )
}
