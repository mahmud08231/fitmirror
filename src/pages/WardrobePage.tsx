import { useMemo, useState } from 'react';
import { ArrowRight, Heart, Bookmark, Clock3, Trash2 } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { products } from '../data/products';
import type { Product, SavedLook } from '../types';
import { useApp } from '../context/AppContext';
import { ProductCard } from '../components/outfits/ProductCard';
import { ProductDetailModal } from '../components/outfits/ProductDetailModal';

export function WardrobePage() {
  const [tab, setTab] = useState<'saved' | 'favourites'>('saved');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const {
    savedLooks,
    favorites,
    deleteSavedLook,
    setSelectedProductId,
    setSelectedOccasion,
  } = useApp();
  const navigate = useNavigate();
  const favoriteProducts = useMemo(() => products.filter((product) => favorites.includes(product.id)), [favorites]);

  const removeLook = (id: string, name: string) => {
    deleteSavedLook(id);
    toast.success(`${name} was removed from your wardrobe.`);
  };

  const trySaved = (look: SavedLook) => {
    setSelectedOccasion(look.occasion);
    setSelectedProductId(look.productId);
    navigate('/try-on');
    navigate('/try-on');
  };

  return (
    <>
      <section className="border-b border-line bg-stone/45"><div className="page-container py-16 sm:py-20"><p className="text-[10px] uppercase tracking-[0.22em] text-bronze">Your personal edit</p><h1 className="mt-3 font-display text-6xl leading-[0.9] tracking-[-0.045em] text-ink sm:text-7xl">A wardrobe of <span className="text-bronze">possibilities.</span></h1><p className="mt-5 max-w-lg text-sm leading-7 text-muted">Keep the pieces that caught your eye, revisit your previews, and make the edit yours.</p></div></section>
      <section className="page-container py-12 sm:py-16">
        <div className="flex flex-wrap items-center justify-between gap-5 border-b border-line pb-6"><div className="flex gap-2" role="tablist" aria-label="Wardrobe categories"><button type="button" role="tab" aria-selected={tab === 'saved'} onClick={() => setTab('saved')} className={`inline-flex items-center gap-2 rounded-full px-5 py-3 text-[10px] transition ${tab === 'saved' ? 'bg-ink text-white' : 'border border-line bg-white text-muted hover:text-ink'}`}><Bookmark size={13} />Saved looks <span className="opacity-60">{savedLooks.length}</span></button><button type="button" role="tab" aria-selected={tab === 'favourites'} onClick={() => setTab('favourites')} className={`inline-flex items-center gap-2 rounded-full px-5 py-3 text-[10px] transition ${tab === 'favourites' ? 'bg-ink text-white' : 'border border-line bg-white text-muted hover:text-ink'}`}><Heart size={13} />Favourites <span className="opacity-60">{favoriteProducts.length}</span></button></div><p className="text-[9px] uppercase tracking-[0.14em] text-muted">Saved on this device</p></div>
        {tab === 'saved' ? savedLooks.length > 0 ? <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{savedLooks.map((look) => {
          const savedProduct = products.find((item) => item.id === look.productId) ?? null;
          return <article key={look.id} className="overflow-hidden rounded-2xl border border-line bg-white"><div className="relative grid aspect-[1.15] grid-cols-2 bg-stone"><img src={look.previewImage} alt={`${look.productName} saved preview sample`} className="h-full w-full object-cover" /><img src={look.productImage} alt={`${look.productName} styling reference`} className="h-full w-full object-cover" /><span className="absolute left-3 top-3 rounded-full bg-canvas/90 px-3 py-1.5 text-[8px] uppercase tracking-[0.14em] text-ink">{look.isDemo ? 'Demo sample' : 'Live preview'}</span><button type="button" onClick={() => removeLook(look.id, look.productName)} className="absolute right-3 top-3 grid h-8 w-8 place-items-center rounded-full bg-canvas/90 text-ink transition hover:bg-red-50 hover:text-red-700" aria-label={`Delete saved look ${look.productName}`}><Trash2 size={14} /></button></div><div className="p-5"><div className="flex items-start justify-between gap-3"><div><p className="text-[9px] uppercase tracking-[0.15em] text-bronze">{look.occasion}</p><h2 className="mt-1 font-display text-2xl text-ink">{look.productName}</h2></div>{look.price !== null && look.price !== undefined && <span className="pt-1 text-xs text-ink">${look.price}</span>}</div><p className="mt-3 flex items-center gap-1.5 text-[9px] text-muted"><Clock3 size={12} />Saved {new Date(look.createdAt).toLocaleDateString()}</p><div className="mt-4 flex gap-2 border-t border-line pt-4"><button type="button" disabled={!savedProduct} onClick={() => setSelectedProduct(savedProduct)} className="flex-1 rounded-full border border-line px-3 py-2.5 text-[10px] text-ink transition hover:border-bronze disabled:opacity-40">View details</button><button type="button" onClick={() => trySaved(look)} className="flex-1 inline-flex items-center justify-center gap-1 rounded-full bg-ink px-3 py-2.5 text-[10px] text-white transition hover:bg-bronze">Try again <ArrowRight size={12} /></button></div></div></article>;
        })}</div> : <EmptyState title="Your saved edit starts here." description="Save a look from the studio to keep your outfit ideas, occasion and preview in one place." link="/try-on" action="Start a try-on" /> : favoriteProducts.length > 0 ? <div className="mt-8 grid gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">{favoriteProducts.map((product, index) => <ProductCard key={product.id} product={product} index={index} onOpen={setSelectedProduct} />)}</div> : <EmptyState title="No favourites just yet." description="Tap the heart on a piece that feels like you. We'll keep it right here." link="/outfits" action="Explore outfits" />}
      </section>
      <section className="page-container pb-20"><div className="rounded-3xl bg-stone p-7 sm:flex sm:items-center sm:justify-between sm:p-9"><div><p className="text-[9px] uppercase tracking-[0.18em] text-bronze">Everything stays with you</p><p className="mt-2 font-display text-3xl text-ink">Your saved edit lives in this browser.</p><p className="mt-2 text-[10px] text-muted">Saved outfits and favourites use LocalStorage. Clear browsing data to remove them from this device.</p></div><Link to="/profile" className="mt-5 inline-flex items-center gap-2 text-[10px] text-ink transition hover:text-bronze sm:mt-0">Privacy settings <ArrowRight size={13} /></Link></div></section>
      <ProductDetailModal product={selectedProduct} onClose={() => setSelectedProduct(null)} />
    </>
  );
}

function EmptyState({ title, description, link, action }: { title: string; description: string; link: string; action: string }) {
  return <div className="my-10 rounded-3xl border border-dashed border-line bg-white px-6 py-16 text-center"><span className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-stone text-bronze"><Heart size={18} /></span><h2 className="mt-5 font-display text-3xl text-ink">{title}</h2><p className="mx-auto mt-2 max-w-sm text-xs leading-6 text-muted">{description}</p><Link to={link} className="mt-6 inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3 text-[10px] text-white transition hover:bg-bronze">{action}<ArrowRight size={13} /></Link></div>;
}
