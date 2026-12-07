import { useMemo, useState } from 'react';
import { ArrowDownUp, ArrowRight, Search, SlidersHorizontal, X } from 'lucide-react';
import { useLocation } from 'react-router-dom';
import { categories, interleaveAudiences, matchesAudience, occasions, products } from '../data/products';
import type { AudienceFilter, Category, Product } from '../types';
import { ProductCard } from '../components/outfits/ProductCard';
import { ProductDetailModal } from '../components/outfits/ProductDetailModal';
import { SectionHeading } from '../components/common/SectionHeading';
import { Button } from '../components/common/Button';

interface ExploreLocationState { occasion?: string; audience?: AudienceFilter }

export function ExplorePage() {
  const location = useLocation();
  const locationState = location.state as ExploreLocationState | null;
  const requestedAudience = locationState?.audience ?? new URLSearchParams(location.search).get('audience');
  const initialAudience: AudienceFilter = requestedAudience === 'Men' || requestedAudience === 'Women' ? requestedAudience : 'All';
  const initialOccasion = locationState?.occasion;
  const [query, setQuery] = useState('');
  const [audience, setAudience] = useState<AudienceFilter>(initialAudience);
  const [category, setCategory] = useState<'All' | Category>('All');
  const [occasion, setOccasion] = useState(initialOccasion && occasions.includes(initialOccasion as never) ? initialOccasion : 'All occasions');
  const [sort, setSort] = useState('featured');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const filteredProducts = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    const filtered = products.filter((product) => {
      const matchesCategory = category === 'All' || product.category === category;
      const matchesOccasion = occasion === 'All occasions' || product.occasions.includes(occasion as never);
      const matchesSelectedAudience = matchesAudience(product, audience);
      const searchable = `${product.name} ${product.category} ${product.description} ${product.color} ${product.fabric}`.toLowerCase();
      return matchesSelectedAudience && matchesCategory && matchesOccasion && (!normalizedQuery || searchable.includes(normalizedQuery));
    });
    const sorted = [...filtered].sort((a, b) => {
      if (sort === 'price-low') return a.price - b.price;
      if (sort === 'price-high') return b.price - a.price;
      if (sort === 'name') return a.name.localeCompare(b.name);
      return Number(Boolean(b.featured)) - Number(Boolean(a.featured));
    });
    return audience === 'All' && sort === 'featured' ? interleaveAudiences(sorted) : sorted;
  }, [audience, category, occasion, query, sort]);

  const resetFilters = () => { setQuery(''); setAudience('All'); setCategory('All'); setOccasion('All occasions'); setSort('featured'); };
  const hasFilters = Boolean(query || audience !== 'All' || category !== 'All' || occasion !== 'All occasions');

  return (
    <>
      <section className="relative overflow-hidden border-b border-line bg-stone/55">
        <div className="page-container grid gap-8 py-16 sm:py-20 lg:grid-cols-[1fr_auto] lg:items-end lg:py-24">
          <div><p className="mb-4 text-[10px] font-medium uppercase tracking-[0.22em] text-bronze">The FitMirror catalogue</p><h1 className="max-w-3xl font-display text-6xl leading-[0.92] tracking-[-0.045em] text-ink sm:text-7xl">Pieces for <span className="text-bronze">your kind</span> of moment.</h1><p className="mt-6 max-w-xl text-sm leading-7 text-muted">An edited wardrobe for men and women, with a little room to discover. Browse by audience, style or occasion.</p></div>
          <div className="flex items-center gap-3 lg:pb-2"><span className="grid h-11 w-11 place-items-center rounded-full border border-bronze/40 text-bronze"><SlidersHorizontal size={17} /></span><div><p className="text-xs text-ink">The whole collection</p><p className="mt-1 text-[10px] text-muted">{products.length} sample looks to explore</p></div></div>
        </div>
      </section>
      <section className="page-container py-12 sm:py-16">
        <div className="flex flex-col gap-5 border-b border-line pb-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative w-full max-w-md"><Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted" /><input value={query} onChange={(event) => setQuery(event.target.value)} className="field-control pl-11 pr-10" placeholder="Try ‘soft tailoring’ or ‘evening’" aria-label="Search outfits" />{query && <button type="button" onClick={() => setQuery('')} aria-label="Clear search" className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-muted hover:text-ink"><X size={14} /></button>}</div>
          <div className="flex flex-wrap items-center gap-3">
            <label className="flex items-center gap-2 rounded-xl border border-line bg-white px-3 py-2.5 text-[10px] text-muted"><span className="hidden sm:inline">Occasion</span><select aria-label="Filter by occasion" value={occasion} onChange={(event) => setOccasion(event.target.value)} className="max-w-[155px] bg-transparent text-xs text-ink outline-none"><option>All occasions</option>{occasions.map((item) => <option key={item}>{item}</option>)}</select></label>
            <label className="flex items-center gap-2 rounded-xl border border-line bg-white px-3 py-2.5 text-[10px] text-muted"><ArrowDownUp size={14} /><select aria-label="Sort outfits" value={sort} onChange={(event) => setSort(event.target.value)} className="max-w-[135px] bg-transparent text-xs text-ink outline-none"><option value="featured">Featured</option><option value="price-low">Price: low to high</option><option value="price-high">Price: high to low</option><option value="name">Name</option></select></label>
          </div>
        </div>
        <div className="mt-6 flex flex-wrap items-center gap-3" role="group" aria-label="Filter by audience"><span className="mr-1 text-[9px] font-medium uppercase tracking-[0.17em] text-muted">Audience</span>{(['All', 'Women', 'Men'] as AudienceFilter[]).map((item) => <button key={item} type="button" aria-pressed={audience === item} onClick={() => setAudience(item)} className={`rounded-full border px-4 py-2 text-[10px] font-medium transition ${audience === item ? 'border-ink bg-ink text-white' : 'border-line bg-white text-muted hover:border-bronze hover:text-ink'}`}>{item === 'All' ? 'All looks' : `${item}’s looks`}</button>)}</div>
        <div className="mt-6 flex gap-2 overflow-x-auto pb-3" role="group" aria-label="Filter by clothing category">{categories.map((item) => <button key={item} type="button" onClick={() => setCategory(item)} aria-pressed={category === item} className={`shrink-0 rounded-full border px-4 py-2.5 text-[10px] font-medium transition ${category === item ? 'border-ink bg-ink text-white' : 'border-line bg-white text-muted hover:border-bronze hover:text-ink'}`}>{item}</button>)}</div>
        <div className="mt-6 flex items-center justify-between"><p className="text-xs text-muted"><span className="font-medium text-ink">{filteredProducts.length}</span> looks <span className="mx-1">·</span> selected with care</p>{hasFilters && <button type="button" onClick={resetFilters} className="text-[10px] text-muted underline underline-offset-4 transition hover:text-ink">Clear filters</button>}</div>
        {filteredProducts.length > 0 ? <div className="mt-7 grid gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">{filteredProducts.map((product, index) => <ProductCard key={product.id} product={product} index={index} onOpen={setSelectedProduct} />)}</div> : <div className="my-14 rounded-3xl border border-dashed border-line bg-white px-6 py-16 text-center"><span className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-stone text-bronze"><Search size={19} /></span><h2 className="mt-5 font-display text-3xl text-ink">No looks found yet.</h2><p className="mx-auto mt-2 max-w-sm text-xs leading-6 text-muted">Try another phrase or clear a filter to see more of the collection.</p><Button className="mt-6" variant="outline" onClick={resetFilters} icon={<ArrowRight size={14} />}>Clear all filters</Button></div>}
      </section>
      <section className="page-container pb-20"><div className="rounded-3xl bg-stone px-7 py-8 sm:flex sm:items-center sm:justify-between sm:px-10"><div><p className="text-[9px] uppercase tracking-[0.2em] text-bronze">Not sure where to start?</p><p className="mt-2 font-display text-3xl text-ink">Choose the occasion. We'll start there.</p></div><a href="/inspiration" className="mt-5 inline-flex items-center gap-2 text-xs font-medium text-ink transition hover:text-bronze sm:mt-0">Browse occasion inspiration <ArrowRight size={14} /></a></div></section>
      <ProductDetailModal product={selectedProduct} onClose={() => setSelectedProduct(null)} />
    </>
  );
}
