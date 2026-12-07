import { useState } from 'react';
import { ArrowRight, ArrowUpRight, CalendarDays, Sparkles } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { occasionStories } from '../data/content';
import { getFeaturedProducts, matchesAudience, products } from '../data/products';
import type { AudienceFilter, Product } from '../types';
import { useApp } from '../context/AppContext';
import { ProductCard } from '../components/outfits/ProductCard';
import { ProductDetailModal } from '../components/outfits/ProductDetailModal';
import { SectionHeading } from '../components/common/SectionHeading';

export function InspirationPage() {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [audience, setAudience] = useState<AudienceFilter>('All');
  const navigate = useNavigate();
  const { setSelectedOccasion } = useApp();

  const startTryOn = (occasion: string) => {
    setSelectedOccasion(occasion);
    navigate('/try-on');
  };
  const exploreOccasion = (occasion: string) => navigate('/outfits', { state: { occasion, audience } });

  return (
    <>
      <section className="relative overflow-hidden bg-ink text-white">
        <div className="page-container relative grid min-h-[360px] items-center gap-8 py-16 lg:grid-cols-[1fr_0.8fr] lg:py-20">
          <div className="relative z-10 max-w-2xl"><p className="mb-4 text-[10px] uppercase tracking-[0.22em] text-bronze">Occasion inspiration</p><h1 className="font-display text-6xl leading-[0.9] tracking-[-0.045em] sm:text-7xl">The moment has a mood. <span className="text-bronze">Find its look.</span></h1><p className="mt-6 max-w-lg text-sm leading-7 text-white/65">A little inspiration for the big days, the first impressions, and all the good plans in between.</p></div>
          <div className="hidden justify-end lg:flex"><div className="relative h-[300px] w-[300px] rounded-full border border-white/15 p-5"><div className="h-full w-full overflow-hidden rounded-full"><img src={occasionStories[0].image} alt="Occasion styling inspiration" className="h-full w-full object-cover" /></div><span className="absolute -bottom-2 left-4 grid h-12 w-12 place-items-center rounded-full bg-bronze text-white"><CalendarDays size={19} /></span></div></div>
        </div>
        <div className="absolute -right-20 -top-32 h-[420px] w-[420px] rounded-full border border-white/5" />
      </section>
      <section className="page-container section-space">
        <div className="mb-7 flex flex-col justify-between gap-6 sm:flex-row sm:items-end"><SectionHeading eyebrow="Made for the calendar" title="Dress for the feeling." description="Start with an occasion and discover the pieces that fit the mood. Every edit is a starting point, not a rulebook." /><span className="hidden text-[10px] uppercase tracking-[0.18em] text-muted sm:block">01 — 08 / occasion edits</span></div>
        <div className="mb-8 flex flex-wrap items-center gap-3" role="group" aria-label="Filter occasion inspiration by audience"><span className="mr-1 text-[9px] font-medium uppercase tracking-[0.17em] text-muted">Show looks for</span>{(['All', 'Women', 'Men'] as AudienceFilter[]).map((item) => <button key={item} type="button" aria-pressed={audience === item} onClick={() => setAudience(item)} className={`rounded-full border px-4 py-2 text-[10px] font-medium transition ${audience === item ? 'border-ink bg-ink text-white' : 'border-line bg-white text-muted hover:border-bronze hover:text-ink'}`}>{item === 'All' ? 'Everyone' : item}</button>)}</div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {occasionStories.map((story, index) => {
            const picks = products.filter((product) => product.occasions.includes(story.title) && matchesAudience(product, audience));
            const storyImage = audience === 'Men' ? story.maleImage ?? story.image : audience === 'All' && index % 2 === 1 ? story.maleImage ?? story.image : story.image;
            return (
              <article key={story.title} className={`group overflow-hidden rounded-2xl border border-line bg-white ${index % 4 === 1 ? 'lg:mt-8' : ''}`}>
                <button type="button" onClick={() => exploreOccasion(story.title)} className="relative block aspect-[0.88] w-full overflow-hidden bg-stone text-left"><img src={storyImage} alt={`${story.title} outfit inspiration`} className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-[1.04]" /><div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent" /><span className="absolute bottom-4 left-4 rounded-full bg-canvas/90 px-3 py-1.5 text-[9px] uppercase tracking-[0.15em] text-ink">{picks.length} inspired looks</span></button>
                <div className="p-5"><p className="text-[9px] uppercase tracking-[0.18em] text-bronze">{story.productHint}</p><h2 className="mt-2 font-display text-[27px] leading-tight text-ink">{story.title}</h2><p className="mt-2 min-h-[40px] text-[11px] leading-5 text-muted">{story.subtitle}</p><div className="mt-4 flex items-center justify-between border-t border-line pt-4"><button type="button" onClick={() => exploreOccasion(story.title)} className="inline-flex items-center gap-1 text-[10px] font-medium text-ink transition hover:text-bronze">Explore edit <ArrowRight size={13} /></button><button type="button" onClick={() => startTryOn(story.title)} aria-label={`Try a ${story.title} look`} className="grid h-9 w-9 place-items-center rounded-full bg-stone text-ink transition hover:bg-bronze hover:text-white"><Sparkles size={14} /></button></div></div>
              </article>
            );
          })}
        </div>
      </section>
      <section className="page-container pb-12">
        <div className="mb-9 flex flex-col justify-between gap-6 sm:flex-row sm:items-end"><SectionHeading eyebrow="A few ways in" title="A little inspiration to begin." description="A small set of pieces that can move with you from the first idea to the final look." /><button type="button" onClick={() => navigate('/outfits')} className="inline-flex items-center gap-2 self-start text-xs text-ink transition hover:text-bronze sm:self-end">See all outfits <ArrowUpRight size={14} /></button></div>
        <div className="grid gap-x-5 gap-y-9 sm:grid-cols-2 lg:grid-cols-4">{getFeaturedProducts(audience).map((product, index) => <ProductCard key={product.id} product={product} index={index} onOpen={setSelectedProduct} />)}</div>
      </section>
      <section className="page-container pb-20 pt-12"><div className="flex flex-col gap-6 rounded-3xl bg-stone p-7 sm:flex-row sm:items-center sm:justify-between sm:p-10"><div><p className="text-[9px] uppercase tracking-[0.2em] text-bronze">Make it your own</p><p className="mt-2 font-display text-3xl text-ink">Found a mood? Take it to the studio.</p><p className="mt-2 max-w-lg text-xs leading-6 text-muted">Choose your photo, outfit and occasion. The current preview is a clearly labelled sample until a real try-on service is connected.</p></div><button type="button" onClick={() => navigate('/try-on')} className="inline-flex shrink-0 items-center gap-2 rounded-full bg-ink px-5 py-3 text-xs text-white transition hover:bg-bronze">Start a try-on <ArrowRight size={14} /></button></div></section>
      <ProductDetailModal product={selectedProduct} onClose={() => setSelectedProduct(null)} />
    </>
  );
}
