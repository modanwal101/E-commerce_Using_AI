import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import api from '../services/api';
import { useCart } from '../contexts/CartContext';

const Shop = () => {
  const location = useLocation();
  const initialSearch = new URLSearchParams(location.search).get('search') || '';
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState(initialSearch);
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState({ page: 1, limit: 9, total: 0 });
  const [loading, setLoading] = useState(false);
  const { addToCart } = useCart();

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const query = params.get('search') || '';
    setSearch(query);
    setPage(1);
  }, [location.search]);

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        const params = { page, limit: 9 };
        if (search.trim()) params.search = search.trim();

        const { data } = await api.get('/products', { params });

        setProducts(data.products || []);
        setPagination(data.pagination || { page: 1, limit: 9, total: 0 });
      } catch {
        setProducts([]);
        setPagination((current) => ({ ...current, total: 0 }));
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [page, search]);

  const totalPages = Math.max(1, Math.ceil(pagination.total / pagination.limit));

  return (
    <div className="space-y-8">
      <div className="rounded-3xl bg-slate-950 p-8 text-white">
        <h1 className="text-3xl font-semibold">Shop the collection</h1>
        <p className="mt-2 text-slate-300">Browse our full product catalog.</p>
      </div>

      {loading ? (
        <p className="text-sm text-slate-500">Loading products...</p>
      ) : products.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-slate-300 bg-white p-10 text-center text-slate-500">
          No products are available right now.
        </div>
      ) : (
        <>
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {products.map((product) => (
              <article key={product._id || product.slug} className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
                <img src={product.images?.[0] || product.image} alt={product.name} className="h-48 w-full object-cover" />
                <div className="space-y-3 p-5">
                  <div className="flex items-center justify-between">
                    <p className="text-sm text-slate-500">{product.category}</p>
                    <span className="rounded-full bg-emerald-50 px-2 py-1 text-xs font-medium text-emerald-700">In stock</span>
                  </div>
                  <h3 className="text-lg font-semibold text-slate-900">{product.name}</h3>
                  <p className="text-sm text-slate-600">{product.description}</p>
                  <div className="flex items-center justify-between">
                    <p className="text-lg font-semibold text-slate-900">${product.price}</p>
                    <div className="flex gap-2">
                      <Link to={`/product/${product.slug}`} className="rounded-full border border-slate-200 px-4 py-2 text-sm font-medium">View</Link>
                      <button onClick={() => addToCart(product)} className="rounded-full bg-violet-600 px-4 py-2 text-sm font-medium text-white">Add</button>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="flex items-center justify-between rounded-3xl border border-slate-200 bg-white p-4 shadow-sm">
            <p className="text-sm text-slate-500">Page {pagination.page} of {totalPages}</p>
            <div className="flex items-center gap-2">
              <button disabled={page <= 1} onClick={() => setPage((current) => Math.max(1, current - 1))} className="rounded-full border border-slate-200 px-4 py-2 text-sm enabled:hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-50">
                Previous
              </button>
              <button disabled={page >= totalPages} onClick={() => setPage((current) => Math.min(totalPages, current + 1))} className="rounded-full border border-slate-200 px-4 py-2 text-sm enabled:hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-50">
                Next
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default Shop;
