import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, ShieldCheck, Truck } from 'lucide-react';
import api from '../services/api';
import { useCart } from '../contexts/CartContext';

const Home = () => {
  const [products, setProducts] = useState([]);
  const { addToCart } = useCart();

  useEffect(() => {
    api.get('/products').then((res) => setProducts(res.data)).catch(() => setProducts([]));
  }, []);

  return (
    <div className="space-y-16">
      <section className="grid gap-8 rounded-3xl bg-slate-950 px-6 py-16 text-white md:grid-cols-[1.2fr_0.8fr] md:px-10 lg:px-14">
        <div className="space-y-6">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-sm">
            <Sparkles size={16} /> New season essentials
          </span>
          <h1 className="text-4xl font-semibold leading-tight sm:text-5xl">
            Elevate your everyday with premium essentials.
          </h1>
          <p className="max-w-xl text-lg text-slate-300">
            Discover high-performance tech, travel gear, and refined accessories designed for modern life.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link to="/shop" className="rounded-full bg-violet-500 px-5 py-3 font-medium text-white">Shop collection</Link>
            <Link to="/about" className="rounded-full border border-white/20 px-5 py-3 font-medium text-white">Why LuxeMarket</Link>
          </div>
        </div>
        <div className="rounded-3xl bg-gradient-to-br from-violet-500 to-fuchsia-500 p-6 shadow-2xl">
          <div className="rounded-2xl bg-white/10 p-6 backdrop-blur">
            <h2 className="text-2xl font-semibold">Limited drop</h2>
            <p className="mt-2 text-sm text-white/80">Save up to 25% on premium audio and travel gear this week.</p>
          </div>
        </div>
      </section>

      <section className="grid gap-4 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm md:grid-cols-3">
        <div className="flex items-center gap-3">
          <Truck className="text-violet-600" />
          <div>
            <p className="font-semibold">Fast shipping</p>
            <p className="text-sm text-slate-500">Free delivery on orders above $100</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <ShieldCheck className="text-violet-600" />
          <div>
            <p className="font-semibold">Secure checkout</p>
            <p className="text-sm text-slate-500">Protected payments and order tracking</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <Sparkles className="text-violet-600" />
          <div>
            <p className="font-semibold">Curated finds</p>
            <p className="text-sm text-slate-500">Expertly selected favorites and essentials</p>
          </div>
        </div>
      </section>

      <section>
        <div className="mb-6 flex items-end justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-violet-600">Featured picks</p>
            <h2 className="text-2xl font-semibold text-slate-900">Products loved by modern customers</h2>
          </div>
          <Link to="/shop" className="text-sm font-semibold text-violet-600">View all</Link>
        </div>
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {products.slice(0, 4).map((product) => (
            <article key={product._id || product.slug} className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
              <img src={product.images?.[0] || product.image} alt={product.name} className="h-48 w-full object-cover" />
              <div className="space-y-3 p-5">
                <div className="flex items-center justify-between">
                  <p className="text-sm text-slate-500">{product.category}</p>
                  <span className="rounded-full bg-violet-50 px-2 py-1 text-xs font-medium text-violet-700">{product.bestseller ? 'Bestseller' : 'New'}</span>
                </div>
                <h3 className="text-lg font-semibold text-slate-900">{product.name}</h3>
                <p className="text-sm text-slate-600">{product.description}</p>
                <div className="flex items-center justify-between">
                  <p className="text-lg font-semibold text-slate-900">${product.price}</p>
                  <button onClick={() => addToCart(product)} className="rounded-full bg-slate-900 px-4 py-2 text-sm font-medium text-white">Add to cart</button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
