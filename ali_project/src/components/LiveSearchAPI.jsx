import { useState, useEffect } from 'react';

function LiveSearchAPI() {
  const [searchTerm, setSearchTerm] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [totalResults, setTotalResults] = useState(0);

  /* =====================
     DEBOUNCE EFFECT
  ====================== */
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchTerm);
    }, 600);

    return () => clearTimeout(timer);
  }, [searchTerm]);

  /* =====================
     API SEARCH EFFECT
  ====================== */
  useEffect(() => {
    if (!debouncedSearch.trim() || debouncedSearch.length < 2) {
      setProducts([]);
      setTotalResults(0);
      return;
    }

    const abortController = new AbortController();

    const searchProducts = async () => {
      try {
        setLoading(true);
        setError(null);

        console.log(`🔍 Making API call to search for: "${debouncedSearch}"`);

        const response = await fetch(
          `https://dummyjson.com/products/search?q=${encodeURIComponent(
            debouncedSearch
          )}&limit=20`,
          { signal: abortController.signal }
        );

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();

        console.log(
          `✅ Found ${data.total} products matching "${debouncedSearch}"`
        );

        setProducts(data.products);
        setTotalResults(data.total);
      } catch (err) {
        if (err.name !== 'AbortError') {
          setError(err.message);
        }
      } finally {
        setLoading(false);
      }
    };

    searchProducts();

    return () => abortController.abort();
  }, [debouncedSearch]);

  const handleSearchChange = (e) => setSearchTerm(e.target.value);

  const handleClearSearch = () => {
    setSearchTerm('');
    setDebouncedSearch('');
    setProducts([]);
    setTotalResults(0);
  };

  return (
    <div className="component-container">
      <h2>🌐 Live API Search (Debounced)</h2>

      <div className="search-container">
        <input
          type="text"
          placeholder="Search products..."
          value={searchTerm}
          onChange={handleSearchChange}
        />

        {searchTerm && <button onClick={handleClearSearch}>✕ Clear</button>}
      </div>

      <div
        style={{
          padding: '10px',
          background: loading ? '#fff3cd' : '#d4edda',
          border: `1px solid ${loading ? '#ffc107' : '#28a745'}`,
        }}
      >
        {loading && <p>⏳ Searching for "{debouncedSearch}"...</p>}
        {!loading && debouncedSearch && (
          <p>
            ✅ Found {totalResults} product
            {totalResults !== 1 ? 's' : ''}
          </p>
        )}
      </div>

      {error && <p style={{ color: 'red' }}>❌ Error: {error}</p>}

      {!loading && products.length > 0 && (
        <div className="grid">
          {products.map((product) => (
            <div key={product.id}>
              <img src={product.thumbnail} alt={product.title} />
              <h3>{highlightText(product.title, debouncedSearch)}</h3>
              <p>{product.description}</p>
              <strong>${product.price}</strong>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

/* =====================
   HIGHLIGHT HELPER
===================== */
function highlightText(text, highlight) {
  if (!highlight.trim()) return text;

  try {
    const regex = new RegExp(`(${highlight})`, 'gi');
    const parts = text.split(regex);

    return (
      <span>
        {parts.map((part, index) =>
          regex.test(part) ? (
            <span key={index} className="highlight">
              {part}
            </span>
          ) : (
            <span key={index}>{part}</span>
          )
        )}
      </span>
    );
  } catch {
    return text;
  }
}

export default LiveSearchAPI;
