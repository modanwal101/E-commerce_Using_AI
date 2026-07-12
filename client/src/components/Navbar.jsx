import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Search, ShoppingBag, UserCircle2, Menu, Loader2, ArrowRight } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useCart } from '../contexts/CartContext';
import api from '../services/api';

const RECENT_SEARCH_KEY = 'luxeSearchHistory';

const Navbar = () => {
  const { user, logout } = useAuth();
  const { cart } = useCart();
  const navigate = useNavigate();

  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const [trending, setTrending] = useState([]);
  const [recent, setRecent] = useState([]);
  const [loading, setLoading] = useState(false);
  const [open, setOpen] = useState(false);
  const [highlighted, setHighlighted] = useState(0);
  const searchRef = useRef(null);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const stored = window.localStorage.getItem(RECENT_SEARCH_KEY);
    if (stored) {
      setRecent(JSON.parse(stored));
    }
  }, []);

  useEffect(() => {
    const fetchSuggestions = async () => {
      if (!open) return;
      setLoading(true);
      try {
        const params = query ? { query } : {};
        const { data } = await api.get('/products/suggestions', { params });
        setSuggestions(data.suggestions || []);
        setTrending(data.trending || []);
      } catch {
        setSuggestions([]);
        setTrending([]);
      } finally {
        setLoading(false);
      }
    };

    const timer = setTimeout(fetchSuggestions, 180);
    return () => clearTimeout(timer);
  }, [query, open]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target) &&
        searchRef.current &&
        !searchRef.current.contains(event.target)
      ) {
        setOpen(false);
      }
    };

    window.addEventListener('mousedown', handleClickOutside);
    return () => window.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const allOptions = useMemo(() => {
    const items = [];
    if (query && suggestions.length) {
      items.push(...suggestions.map((label) => ({ type: 'suggestion', label })));
    }
    if (recent.length) {
      items.push(...recent.map((label) => ({ type: 'recent', label })));
    }
    if (!query && trending.length) {
      items.push(...trending.map((label) => ({ type: 'trending', label })));
    }
    return items;
  }, [query, suggestions, recent, trending]);

  const saveRecentSearch = (value) => {
    const normalized = value.trim();
    if (!normalized) return;
    const next = [normalized, ...recent.filter((item) => item.toLowerCase() !== normalized.toLowerCase())].slice(0, 5);
    setRecent(next);
    window.localStorage.setItem(RECENT_SEARCH_KEY, JSON.stringify(next));
  };

  const goToSearch = (searchValue) => {
    const finalValue = searchValue.trim();
    if (!finalValue) return;
    saveRecent(finalValue);
    setOpen(false);
    setHighlighted(0);
    navigate(`/shop?search=${encodeURIComponent(finalValue)}`);
  };

  const handleKeyDown = (event) => {
    const count = allOptions.length;
    if (!count) return;
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setHighlighted((current) => (current + 1) % count);
      setOpen(true);
    }
    if (event.key === 'ArrowUp') {
      event.preventDefault();
      setHighlighted((current) => (current - 1 + count) % count);
      setOpen(true);
    }
    if (event.key === 'Enter') {
      event.preventDefault();
      const option = allOptions[highlighted];
      goToSearch(option?.label || query);
    }
    if (event.key === 'Escape') {
      setOpen(false);
    }
  };

  const highlightMatch = (text) => {
    if (!query.trim()) return text;
    const escaped = query.replace(/[-/\\^$*+?.()|[\]{}]/g, '\\$&');
    const regex = new RegExp(`(${escaped})`, 'i');
    return text.split(regex).map((part, index) => (
      regex.test(part) ? (
        <span key={index} className="font-semibold text-violet-600 dark:text-violet-300">
          {part}
        </span>
      ) : (
        <span key={index}>{part}</span>
      )
    ));
  };

  return (
    <header className="border-b border-slate-200 bg-white/95 backdrop-blur dark:border-slate-800 dark:bg-slate-950/95">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-4 sm:px-6 lg:px-8 xl:flex-row xl:items-center xl:justify-between">
        <div className="flex items-center gap-4">
          <Link to="/" className="text-xl font-semibold tracking-tight text-slate-900 dark:text-white">
            LuxeMarket
          </Link>
          <nav className="hidden items-center gap-6 text-sm font-medium text-slate-600 dark:text-slate-300 md:flex">
            <NavLink to="/" className={({ isActive }) => (isActive ? 'text-violet-600 dark:text-violet-300' : '')}>Home</NavLink>
            <NavLink to="/shop" className={({ isActive }) => (isActive ? 'text-violet-600 dark:text-violet-300' : '')}>Shop</NavLink>
            <NavLink to="/about" className={({ isActive }) => (isActive ? 'text-violet-600 dark:text-violet-300' : '')}>About</NavLink>
          </nav>
        </div>

        <div className="relative flex-1" ref={searchRef}>
          <form
            onSubmit={(event) => {
              event.preventDefault();
              goToSearch(query);
            }}
            className="relative w-full"
          >
            <div className="flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-2 shadow-sm transition-all duration-200 focus-within:border-violet-500 dark:border-slate-700 dark:bg-slate-900 md:px-4">
              <input
                value={query}
                onChange={(event) => {
                  setQuery(event.target.value);
                  setOpen(true);
                  setHighlighted(0);
                }}
                onFocus={() => setOpen(true)}
                onKeyDown={handleKeyDown}
                placeholder="Search for products, brands, and more"
                className="flex-1 bg-transparent text-sm text-slate-900 outline-none placeholder:text-slate-400 dark:text-white dark:placeholder:text-slate-500"
              />
              <button
                type="submit"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-slate-900 text-white transition hover:bg-slate-800 dark:bg-violet-500 dark:hover:bg-violet-400"
                aria-label="Search"
              >
                {loading ? <Loader2 size={18} className="animate-spin" /> : <Search size={18} />}
              </button>
            </div>
          </form>

          {open && (
            <div
              ref={dropdownRef}
              className="absolute left-0 right-0 z-50 mt-2 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl ring-1 ring-slate-200 dark:border-slate-800 dark:bg-slate-950"
            >
              <div className="grid gap-4 p-4 sm:grid-cols-3">
                <div className="space-y-3 sm:col-span-2">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-semibold text-slate-900 dark:text-white">Search suggestions</p>
                    <span className="text-xs uppercase tracking-[0.2em] text-slate-400">Live</span>
                  </div>
                  {loading && (
                    <div className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
                      <Loader2 size={16} className="animate-spin" /> Searching...
                    </div>
                  )}
                  {!loading && query && suggestions.length === 0 && (
                    <p className="text-sm text-slate-500 dark:text-slate-400">No suggestions found for “{query}”.</p>
                  )}
                  {!loading && suggestions.length > 0 && (
                    <ul className="space-y-2">
                      {suggestions.map((item, index) => (
                        <li key={item}>
                          <button
                            type="button"
                            onClick={() => goToSearch(item)}
                            className={`w-full rounded-2xl px-3 py-3 text-left transition ${highlighted === index ? 'bg-violet-50 text-slate-900 dark:bg-slate-800 dark:text-white' : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-900'}`}
                          >
                            {highlightMatch(item)}
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                <div className="space-y-3 border-t border-slate-200 pt-4 dark:border-slate-800 sm:border-t-0 sm:pt-0">
                  <div>
                    <p className="text-sm font-semibold text-slate-900 dark:text-white">Recent searches</p>
                    {recent.length === 0 ? (
                      <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">No recent searches yet.</p>
                    ) : (
                      <div className="mt-3 flex flex-wrap gap-2">
                        {recent.map((item, index) => (
                          <button
                            key={`${item}-${index}`}
                            onClick={() => goToSearch(item)}
                            className="rounded-full border border-slate-200 px-3 py-2 text-xs text-slate-600 transition hover:border-violet-300 hover:text-violet-600 dark:border-slate-800 dark:text-slate-300 dark:hover:text-violet-300"
                          >
                            {item}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>

                  <div>
                    <div className="flex items-center justify-between">
                      <p className="text-sm font-semibold text-slate-900 dark:text-white">Trending searches</p>
                      <span className="text-xs uppercase tracking-[0.2em] text-slate-400">Hot</span>
                    </div>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {trending.slice(0, 6).map((item) => (
                        <button
                          key={item}
                          onClick={() => goToSearch(item)}
                          className="rounded-full bg-slate-100 px-3 py-2 text-xs font-medium text-slate-700 transition hover:bg-violet-50 hover:text-violet-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700 dark:hover:text-white"
                        >
                          {item}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="flex items-center gap-3">
          <Link to="/cart" className="relative rounded-full p-2 text-slate-700 dark:text-slate-200">
            <ShoppingBag size={20} />
            <span className="absolute -right-1 -top-1 rounded-full bg-violet-600 px-2 py-0.5 text-[10px] font-semibold text-white">
              {cart.length}
            </span>
          </Link>
          {user ? (
            <button onClick={logout} className="hidden rounded-full border border-slate-200 px-3 py-2 text-sm font-medium dark:border-slate-700 md:block">
              Sign out
            </button>
          ) : (
            <Link to="/login" className="hidden items-center gap-2 rounded-full border border-slate-200 px-3 py-2 text-sm font-medium dark:border-slate-700 md:flex">
              <UserCircle2 size={18} />
              Login
            </Link>
          )}
          <button className="rounded-full border border-slate-200 p-2 text-slate-700 dark:border-slate-700 dark:text-slate-200 md:hidden">
            <Menu size={18} />
          </button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
