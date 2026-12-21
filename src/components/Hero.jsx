import { products, px } from '../data/products'
import { ProductCard } from './Designs'

const Tile = ({ title, img, to, className = '' }) => (
  <a href={`#/${to}`} style={{ backgroundImage: `linear-gradient(transparent 40%, #2e0b0dcc), url(${px(img)})` }}
    className={`flex min-h-52 flex-col items-center justify-end gap-2 rounded-xl bg-maroon bg-cover bg-center p-5 text-ivory ${className}`}>
    <h3 className="text-center text-2xl">{title}</h3><span className="btn">View collection</span>
  </a>
)

export default function Hero({ shop }) {
  return (
    <>
      <section className="relative flex min-h-screen flex-col bg-deep text-ivory md:block">
        <div className="relative min-h-80 flex-1 md:absolute md:inset-y-0 md:right-0 md:h-auto md:w-3/5">
          <img src="/hero.jpg" alt="Bride wearing traditional gold jewellery" className="absolute inset-0 h-full w-full object-cover " />
          <div className="absolute inset-0 hidden bg-linear-to-r from-deep to-transparent to-40% md:block" />
        </div>
        <div className="wrap relative py-10 md:flex md:min-h-screen md:items-center">
          <div className="max-w-md">
            <h1 className="text-5xl leading-tight">Heritage Gold For Generations</h1>
            <p className="mt-3 text-xl text-gold">Handcrafted 22-Karat BIS Hallmarked Indian Gold Jewellery</p>
            <p className="my-4 text-sm">Heirloom necklaces, bridal sets and timeless ornaments made by master craftsmen.</p>
            <a href="#/designs" className="btn">Explore all designs</a>
          </div>
        </div>
      </section>
      <section className="wrap mt-10 grid gap-4 md:grid-cols-3">
        <Tile title="Gold Necklaces" img={18016517} to="designs/Gold Jewellery" className="rounded-t-full md:row-span-2" />
        <Tile title="Signature Rings" img={39634721} to="designs" />
        <Tile title="Heritage Earrings" img={8751528} to="designs/Earrings" />
        <Tile title="Bespoke Bridal Sets and Custom Orders" img={12708653} to="custom" className="md:col-span-2" />
      </section>
      <section className="wrap mt-14 text-center">
        <h2 className="text-3xl">Popular Designs</h2>
        <p className="mb-6">Our most-loved traditional 22K gold creations</p>
        <div className="grid gap-4 text-left sm:grid-cols-2 lg:grid-cols-4">
          {[4, 6, 1, 3].map((id) => <ProductCard key={id} item={products[id - 1]} shop={shop} />)}
        </div>
      </section>
      <section className="wrap mt-14">
        <div className="grid overflow-hidden rounded-xl bg-maroon text-ivory md:grid-cols-2">
          <img src={px(31094159)} alt="Goldsmith inspecting an ornament" className="h-full min-h-60 w-full object-cover" />
          <div className="p-8">
            <h2 className="text-3xl">Made with Care &amp; Purity</h2>
            <p className="my-4">Every ornament is handcrafted by generations-old master artisans using BIS Hallmarked 22-Karat gold.</p>
            <a href="#/about" className="btn">Our story</a>
          </div>
        </div>
      </section>
    </>
  )
}
