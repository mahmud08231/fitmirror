import { useNavigate } from 'react-router-dom';
import { ArrowUpRight, Heart, Sparkles } from 'lucide-react';
import { getProductAudience } from '../../data/products';
import type { Product } from '../../types';
import { useApp } from '../../context/AppContext';
import { Button } from '../common/Button';
import { Modal } from '../common/Modal';

interface ProductDetailModalProps {
  product: Product | null;
  onClose: () => void;
}

export function ProductDetailModal({ product, onClose }: ProductDetailModalProps) {
  const navigate = useNavigate();
  const { favorites, toggleFavorite, setSelectedProductId } = useApp();
  const isFavorite = product ? favorites.includes(product.id) : false;

  const tryThis = () => {
    if (!product) return;
    setSelectedProductId(product.id);
    onClose();
    navigate('/try-on');
  };

  return (
    <Modal open={Boolean(product)} onClose={onClose} label={product ? `${product.name} details` : 'Product details'}>
      {product && (
        <div className="grid md:grid-cols-[0.9fr_1.1fr]">
          <div className="relative min-h-[340px] bg-stone md:min-h-[590px]"><img src={product.image} alt={product.name} className="absolute inset-0 h-full w-full object-cover" /></div>
          <div className="flex flex-col justify-center p-7 sm:p-10 lg:p-12">
            <p className="text-[10px] uppercase tracking-[0.22em] text-bronze">{getProductAudience(product)} <span className="mx-2 text-line">/</span> {product.category} <span className="mx-2 text-line">/</span> {product.color}</p>
            <h2 className="mt-4 font-display text-5xl leading-[0.95] tracking-tight text-ink sm:text-6xl">{product.name}</h2>
            <p className="mt-4 text-sm leading-7 text-muted">{product.description}</p>
            <div className="mt-7 flex items-center gap-3"><span className="text-xl text-ink">${product.price}</span>{product.oldPrice && <span className="text-sm text-muted line-through">${product.oldPrice}</span>}<span className="ml-1 rounded-full bg-stone px-3 py-1 text-[9px] uppercase tracking-[0.12em] text-copy">Sample item</span></div>
            <div className="my-7 grid grid-cols-2 gap-4 border-y border-line py-5 text-xs"><div><p className="text-muted">Fabric</p><p className="mt-1 text-ink">{product.fabric}</p></div><div><p className="text-muted">Silhouette</p><p className="mt-1 text-ink">{product.fit}</p></div></div>
            <div><p className="text-[10px] uppercase tracking-[0.17em] text-muted">Available sample sizes</p><div className="mt-3 flex flex-wrap gap-2">{product.sizes.map((size) => <span key={size} className="rounded-full border border-line px-3 py-2 text-[10px] text-ink">{size}</span>)}</div></div>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button onClick={tryThis} icon={<Sparkles size={15} />}>Try this outfit</Button>
              <Button variant="outline" onClick={() => toggleFavorite(product.id)} icon={<Heart size={15} fill={isFavorite ? 'currentColor' : 'none'} />}>{isFavorite ? 'Saved to favourites' : 'Add to favourites'}</Button>
            </div>
            <p className="mt-5 text-[10px] leading-5 text-muted">Sample catalogue item for this frontend demo. No purchase is processed.</p>
            <button type="button" onClick={onClose} className="mt-4 inline-flex items-center gap-1 self-start text-[10px] text-muted transition hover:text-ink">Continue exploring <ArrowUpRight size={12} /></button>
          </div>
        </div>
      )}
    </Modal>
  );
}
