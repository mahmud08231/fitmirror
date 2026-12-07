import { motion } from 'framer-motion';
import { ArrowUpRight, Heart } from 'lucide-react';
import { getProductAudience } from '../../data/products';
import type { Product } from '../../types';
import { useApp } from '../../context/AppContext';

interface ProductCardProps {
  product: Product;
  index?: number;
  onOpen: (product: Product) => void;
}

export function ProductCard({ product, index = 0, onOpen }: ProductCardProps) {
  const { favorites, toggleFavorite } = useApp();
  const isFavorite = favorites.includes(product.id);

  return (
    <motion.article
      className="group min-w-0 cursor-pointer"
      initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.38, delay: Math.min(index * 0.045, 0.26) }}
      whileHover={{ y: -4 }}
      onClick={() => onOpen(product)}
    >
      <div className="relative aspect-[0.78] overflow-hidden rounded-2xl bg-stone">
        <img src={product.image} alt={`${product.name} — ${product.category}`} className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.04]" loading={index > 5 ? 'lazy' : 'eager'} />
        <div className="absolute left-3 top-3 flex flex-wrap gap-2">
          {product.badge && <span className="rounded-full bg-canvas/95 px-3 py-1.5 text-[9px] font-medium uppercase tracking-[0.14em] text-ink">{product.badge}</span>}
        </div>
        <button type="button" onClick={(event) => { event.stopPropagation(); toggleFavorite(product.id); }} aria-label={isFavorite ? `Remove ${product.name} from favourites` : `Add ${product.name} to favourites`} className={`absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full backdrop-blur transition ${isFavorite ? 'bg-ink text-white' : 'bg-canvas/90 text-ink hover:bg-white'}`}>
          <Heart size={15} fill={isFavorite ? 'currentColor' : 'none'} strokeWidth={1.6} />
        </button>
        <button type="button" onClick={(event) => { event.stopPropagation(); onOpen(product); }} className="absolute inset-x-3 bottom-3 flex translate-y-2 items-center justify-between rounded-xl bg-canvas/95 px-4 py-3 text-[11px] font-medium opacity-0 backdrop-blur transition duration-300 group-hover:translate-y-0 group-hover:opacity-100 focus:translate-y-0 focus:opacity-100">
          Quick view <ArrowUpRight size={14} />
        </button>
      </div>
      <div className="flex items-start justify-between gap-3 px-0.5 pt-4">
        <div className="min-w-0"><p className="text-[9px] font-medium uppercase tracking-[0.18em] text-muted">{getProductAudience(product)} <span className="mx-1 text-bronze">·</span> {product.category}</p><h3 className="mt-1 truncate font-display text-[22px] leading-tight text-ink">{product.name}</h3></div>
        <div className="pt-4 text-right text-xs text-ink">{product.oldPrice && <span className="mr-1.5 text-muted line-through">${product.oldPrice}</span>}<span>${product.price}</span></div>
      </div>
      <p className="mt-1.5 text-[10px] tracking-wide text-muted">{product.color} <span className="mx-1.5 text-bronze">·</span> {product.fabric}</p>
    </motion.article>
  );
}
