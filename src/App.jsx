import { useEffect, useState } from 'react'
import { Navbar, Footer } from './components/Navbar'
import Hero from './components/Hero'
import Designs from './components/Designs'
import ProductDetails from './components/ProductDetails'
import Cart from './components/Cart'
import Wishlist from './components/Wishlist'
import About from './components/About'
import Contact from './components/Contact'
import CustomOrder from './components/CustomOrder'

function useStored(key) {
  const [v, set] = useState(() => { try { return JSON.parse(localStorage.getItem(key)) || [] } catch { return [] } })
  useEffect(() => localStorage.setItem(key, JSON.stringify(v)), [key, v])
  return [v, set]
}

export default function App() {
  const [hash, setHash] = useState(location.hash)
  const [cart, setCart] = useStored('cart')
  const [wish, setWish] = useStored('wish')
  useEffect(() => {
    const on = () => { setHash(location.hash); scrollTo(0, 0) }
    addEventListener('hashchange', on)
    return () => removeEventListener('hashchange', on)
  }, [])

  const shop = {
    cart, wish,
    add: (id) => setCart((c) => [...c, id]),
    remove: (id) => setCart((c) => c.filter((x) => x !== id)),
    toggle: (id) => setWish((w) => w.includes(id) ? w.filter((x) => x !== id) : [...w, id]),
  }
  const [page = '', param] = hash.slice(2).split('/')
  const pages = {
    '': <Hero shop={shop} />,
    designs: <Designs key={param} shop={shop} initial={param} />,
    product: <ProductDetails key={param} shop={shop} id={Number(param)} />,
    cart: <Cart shop={shop} />,
    wishlist: <Wishlist shop={shop} />,
    about: <About />,
    contact: <Contact />,
    custom: <CustomOrder />,
  }
  return (<><Navbar shop={shop} /><main className="min-h-[60vh]">{pages[page] ?? pages['']}</main><Footer /></>)
}
