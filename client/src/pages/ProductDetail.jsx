import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import api from '../services/api';
import { useCart } from '../contexts/CartContext';

const ProductDetail = () => {
  const { slug } = useParams();
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const { addToCart } = useCart();

  useEffect(() => {
    api.get(`/products/${slug}`).then((res) => setProduct(res.data)).catch(() => setProduct(null));
  }, [slug]);

  if (!product) {
    return <p className="py-12 text-center text-slate-500">Loading product...</p>;
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_0.8fr]">
      <img src={product.images?.[0] || product.image} alt={product.name} className="h-[420px] w-full rounded-3xl object-cover" />
      <div className="space-y-6">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-violet-600">{product.category}</p>
          <h1 className="mt-2 text-3xl font-semibold text-slate-900">{product.name}</h1>
          <p className="mt-4 text-slate-600">{product.description}</p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <p className="text-3xl font-semibold text-slate-900">${product.price}</p>
            <span className="rounded-full bg-emerald-50 px-3 py-1 text-sm font-medium text-emerald-700">{product.stock} in stock</span>
          </div>
          <div className="mt-5 flex gap-3">
            <div className="flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-3 py-2">
              <button
                type="button"
                onClick={() => setQuantity((prev) => Math.max(1, prev - 1))}
                className="text-xl font-semibold text-slate-700"
              >
                −
              </button>
              <input
                type="number"
                min="1"
                max={product.stock}
                value={quantity}
                onChange={(event) => setQuantity(Math.max(1, Math.min(product.stock, Number(event.target.value) || 1)))}
                className="w-16 rounded-full border border-slate-200 bg-white px-3 py-2 text-center"
              />
              <button
                type="button"
                onClick={() => setQuantity((prev) => Math.min(product.stock, prev + 1))}
                className="text-xl font-semibold text-slate-700"
              >
                +
              </button>
            </div>
            <button
              onClick={() => addToCart(product, quantity)}
              disabled={product.stock === 0}
              className="min-w-[180px] rounded-full bg-slate-900 px-4 py-3 font-medium text-white disabled:cursor-not-allowed disabled:bg-slate-400"
            >
              Add {quantity} to cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
