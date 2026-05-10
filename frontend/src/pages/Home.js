import React, { useEffect, useState, useCallback } from 'react';
import { getProducts } from '../api/api';
import ProductCard from '../components/ProductCard';

// ── Skeleton loader for a single card ───────────────────────────────────────
const SkeletonCard = () => (
  <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden animate-pulse">
    <div className="aspect-square bg-gray-200" />
    <div className="p-4 space-y-3">
      <div className="h-4 bg-gray-200 rounded-full w-3/4" />
      <div className="h-3 bg-gray-100 rounded-full w-full" />
      <div className="h-3 bg-gray-100 rounded-full w-5/6" />
      <div className="pt-3 border-t border-gray-50 flex justify-between items-center">
        <div className="h-6 bg-gray-200 rounded-full w-20" />
        <div className="h-9 bg-gray-200 rounded-xl w-24" />
      </div>
    </div>
  </div>
);

const SORT_OPTIONS = [
  { value: '',           label: '✦ Latest' },
  { value: 'price_asc',  label: '↑ Price: Low → High' },
  { value: 'price_desc', label: '↓ Price: High → Low' },
];

const Home = () => {
  const [products, setProducts]   = useState([]);
  const [loading, setLoading]     = useState(true);
  const [error, setError]         = useState('');
  const [search, setSearch]       = useState('');
  const [sort, setSort]           = useState('');
  const [page, setPage]           = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalCount, setTotalCount] = useState(0);

  const LIMIT = 12;

  const fetchProducts = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const params = { limit: LIMIT, page, ...(sort ? { sort } : {}) };
      const { data } = await getProducts(params);
      setProducts(data.products || []);
      setTotalPages(data.pages || 1);
      setTotalCount(data.total || 0);
    } catch (err) {
      setError('Failed to load products. Please check if the backend is running.');
    } finally {
      setLoading(false);
    }
  }, [page, sort]);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  // Client-side search filter
  const filtered = search.trim()
    ? products.filter((p) =>
        p.name.toLowerCase().includes(search.toLowerCase()) ||
        (p.description || '').toLowerCase().includes(search.toLowerCase()) ||
        (p.category || '').toLowerCase().includes(search.toLowerCase())
      )
    : products;

  const handleSortChange = (val) => {
    setSort(val);
    setPage(1);
  };

  return (
    <div className="min-h-screen bg-gray-50">

      {/* ── Hero Banner ──────────────────────────────────────────────── */}
      <section className="bg-gradient-to-br from-indigo-600 via-violet-600 to-purple-700 text-white py-16 px-6 text-center">
        <h1 className="text-4xl sm:text-5xl font-extrabold mb-3 tracking-tight drop-shadow-sm">
          🛍️ ShopWave Store
        </h1>
        <p className="text-indigo-200 text-base sm:text-lg max-w-xl mx-auto mb-8">
          Premium products, lightning-fast checkout powered by Stripe.
        </p>

        {/* Search bar */}
        <div className="max-w-lg mx-auto relative">
          <span className="absolute inset-y-0 left-4 flex items-center text-gray-400 pointer-events-none">
            🔍
          </span>
          <input
            id="product-search"
            type="text"
            placeholder="Search products…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-white/10 backdrop-blur-md border border-white/30 text-white placeholder-indigo-300 rounded-2xl pl-11 pr-4 py-3.5 text-sm focus:outline-none focus:ring-2 focus:ring-white/50 transition"
          />
        </div>
      </section>

      {/* ── Toolbar ──────────────────────────────────────────────────── */}
      <div className="max-w-7xl mx-auto px-6 py-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <p className="text-sm text-gray-500">
          {loading ? 'Loading…' : `Showing ${filtered.length} of ${totalCount} product${totalCount !== 1 ? 's' : ''}`}
        </p>

        <div className="flex items-center gap-2">
          <span className="text-sm text-gray-500 font-medium whitespace-nowrap">Sort by:</span>
          <select
            id="sort-select"
            value={sort}
            onChange={(e) => handleSortChange(e.target.value)}
            className="bg-white border border-gray-200 text-sm text-gray-700 rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-400 shadow-sm cursor-pointer"
          >
            {SORT_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>{o.label}</option>
            ))}
          </select>
        </div>
      </div>

      {/* ── Content ──────────────────────────────────────────────────── */}
      <main className="max-w-7xl mx-auto px-6 pb-16">

        {/* Error state */}
        {error && (
          <div className="flex flex-col items-center justify-center py-24 text-center">
            <div className="text-6xl mb-4">⚠️</div>
            <h2 className="text-xl font-bold text-gray-800 mb-2">Something went wrong</h2>
            <p className="text-gray-500 text-sm mb-6 max-w-sm">{error}</p>
            <button
              onClick={fetchProducts}
              className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-6 py-2.5 rounded-xl transition-colors"
            >
              Retry
            </button>
          </div>
        )}

        {/* Skeleton grid */}
        {loading && !error && (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {Array.from({ length: LIMIT }).map((_, i) => <SkeletonCard key={i} />)}
          </div>
        )}

        {/* Empty state */}
        {!loading && !error && filtered.length === 0 && (
          <div className="flex flex-col items-center justify-center py-24 text-center">
            <div className="text-7xl mb-4">🛒</div>
            <h2 className="text-xl font-bold text-gray-800 mb-2">
              {search ? 'No products found' : 'No products yet'}
            </h2>
            <p className="text-gray-400 text-sm">
              {search
                ? `No results for "${search}". Try a different keyword.`
                : 'Products added via the admin API will appear here.'}
            </p>
            {search && (
              <button
                onClick={() => setSearch('')}
                className="mt-5 text-indigo-600 hover:underline text-sm font-medium"
              >
                Clear search
              </button>
            )}
          </div>
        )}

        {/* Product grid */}
        {!loading && !error && filtered.length > 0 && (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {filtered.map((product) => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>

            {/* Pagination */}
            {totalPages > 1 && !search && (
              <div className="flex items-center justify-center gap-3 mt-12">
                <button
                  id="prev-page-btn"
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  disabled={page === 1}
                  className="px-4 py-2 text-sm font-medium bg-white border border-gray-200 rounded-xl hover:bg-indigo-50 hover:border-indigo-300 disabled:opacity-40 disabled:cursor-not-allowed transition-all"
                >
                  ← Prev
                </button>

                <div className="flex items-center gap-1">
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                    <button
                      key={p}
                      onClick={() => setPage(p)}
                      className={`w-9 h-9 text-sm font-semibold rounded-xl transition-all ${
                        p === page
                          ? 'bg-indigo-600 text-white shadow-md'
                          : 'bg-white border border-gray-200 text-gray-600 hover:bg-indigo-50 hover:border-indigo-300'
                      }`}
                    >
                      {p}
                    </button>
                  ))}
                </div>

                <button
                  id="next-page-btn"
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  disabled={page === totalPages}
                  className="px-4 py-2 text-sm font-medium bg-white border border-gray-200 rounded-xl hover:bg-indigo-50 hover:border-indigo-300 disabled:opacity-40 disabled:cursor-not-allowed transition-all"
                >
                  Next →
                </button>
              </div>
            )}
          </>
        )}
      </main>
    </div>
  );
};

export default Home;
