import React from 'react';
import { useEffect, useMemo, useState } from 'react';
import ProductCard from '../components/ProductCard';

export default function Home() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all');
  const [sort, setSort] = useState('default');

  useEffect(() => {
    const controller = new AbortController();
    async function loadStore() {
      try {
        setLoading(true); setError('');
        const [productResponse, categoryResponse] = await Promise.all([
          fetch('https://fakestoreapi.com/products', { signal: controller.signal }),
          fetch('https://fakestoreapi.com/products/categories', { signal: controller.signal })
        ]);
        if (!productResponse.ok || !categoryResponse.ok) throw new Error('The store could not be loaded. Please try again.');
        const productData = await productResponse.json();
        const categoryData = await categoryResponse.json();
        setProducts(productData); setCategories(categoryData);
      } catch (err) {
        if (err.name !== 'AbortError') setError(err.message || 'Something went wrong.');
      } finally { if (!controller.signal.aborted) setLoading(false); }
    }
    loadStore();
    return () => controller.abort();
  }, []);

  const visibleProducts = useMemo(() => {
    let result = products.filter(product =>
      product.title.toLowerCase().includes(search.toLowerCase()) &&
      (category === 'all' || product.category === category)
    );
    if (sort === 'low') result = [...result].sort((a, b) => a.price - b.price);
    if (sort === 'high') result = [...result].sort((a, b) => b.price - a.price);
    return result;
  }, [products, search, category, sort]);

  return <section className="shop-page">
    <div className="hero"><div><p className="eyebrow">THE EVERYDAY EDIT</p><h1>Good things.<br/><em>Great finds.</em></h1><p className="hero-copy">A little something for every part of your day.</p><a href="#products" className="hero-button">Explore collection <span>→</span></a></div><div className="hero-art"><div className="hero-circle"></div><div className="hero-note">CURATED<br/>FOR YOU</div><div className="hero-spark">✳</div></div></div>
    <div id="products" className="section-heading"><div><p className="eyebrow">FIND YOUR FAVORITES</p><h2>Shop the collection</h2></div><span className="result-count">{products.length} products</span></div>
    <div className="toolbar">
      <label className="search-box"><span>⌕</span><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search products..." /></label>
      <select aria-label="Filter by category" value={category} onChange={e => setCategory(e.target.value)}><option value="all">All categories</option>{categories.map(item => <option key={item} value={item}>{item}</option>)}</select>
      <select aria-label="Sort products" value={sort} onChange={e => setSort(e.target.value)}><option value="default">Featured</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option></select>
    </div>
    {loading ? <div className="state-message"><div className="loader"></div><p>Finding good things for you...</p></div> :
      error ? <div className="state-message error-state"><h3>Oops! Something went wrong.</h3><p>{error}</p><button onClick={() => window.location.reload()} className="primary-button">Try again</button></div> :
      visibleProducts.length ? <div className="product-grid">{visibleProducts.map(product => <ProductCard key={product.id} product={product} />)}</div> :
      <div className="state-message"><h3>No products found</h3><p>Try another search or category.</p><button className="text-button" onClick={() => {setSearch(''); setCategory('all');}}>Clear filters</button></div>}
  </section>;
}