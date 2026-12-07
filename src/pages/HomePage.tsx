import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowRight, ArrowUpRight, Check, ChevronRight, Sparkles, Star } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { getFeaturedProducts } from '../data/products';
import { howItWorks, occasionStories, testimonials } from '../data/content';
import type { Product } from '../types';
import { ProductCard } from '../components/outfits/ProductCard';
import { ProductDetailModal } from '../components/outfits/ProductDetailModal';
import { SectionHeading } from '../components/common/SectionHeading';
import { Button } from '../components/common/Button';
import hero from '../assets/hero-editorial.webp';
import sariBlue from '../assets/sari-blue.webp';

export function HomePage() {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const navigate = useNavigate();
  const featured = getFeaturedProducts();

  const enterTryOn = () => navigate('/try-on');
  const selectOccasion = (occasion: string) => navigate('/outfits', { state: { occasion } });

  return (
    <>
      <section className="relative overflow-hidden">
        <div className="page-container grid min-h-[640px] items-center gap-10 py-12 sm:py-16 lg:min-h-[720px] lg:grid-cols-[0.95fr_1.05fr] lg:gap-16 lg:py-16">
          <motion.div className="relative z-10 max-w-[610px]" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: 'easeOut' }}>
            <p className="mb-6 inline-flex items-center gap-2 text-[10px] font-medium uppercase tracking-[0.23em] text-bronze"><span className="h-px w-7 bg-bronze" /> Your personal fitting room, reimagined</p>
            <h1 className="max-w-[650px] font-display text-[58px] leading-[0.9] tracking-[-0.055em] text-ink sm:text-[76px] lg:text-[94px]">Try Before You Buy. <span className="text-bronze">See Your Style</span> Before You Spend.</h1>
            <p className="mt-7 max-w-[450px] text-sm leading-7 text-muted sm:text-base">A considered way to find a look for the moments that matter. Start with what you love, then see what feels right.</p>
            <p className="mt-3 text-[10px] uppercase tracking-[0.17em] text-copy/60">See it. Try it. Love it. Before you buy it.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button size="lg" onClick={enterTryOn} icon={<Sparkles size={15} />}>Start virtual try-on</Button>
              <Link to="/outfits" className="inline-flex items-center gap-2 rounded-full border border-ink/15 px-6 py-4 text-xs font-medium text-ink transition hover:border-bronze hover:text-bronze">Explore outfits <ArrowRight size={15} /></Link>
            </div>
            <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-[10px] text-muted"><span className="uppercase tracking-[0.14em]">Browse by audience</span><Link to="/outfits?audience=Women" className="font-medium text-ink underline decoration-line underline-offset-4 transition hover:text-bronze">Women’s looks</Link><Link to="/outfits?audience=Men" className="font-medium text-ink underline decoration-line underline-offset-4 transition hover:text-bronze">Men’s looks</Link></div>
            <div className="mt-11 flex items-center gap-4 border-t border-line pt-6">
              <div className="flex -space-x-2">{[hero, sariBlue, featured[1]?.image ?? hero].map((image, index) => <img key={index} src={image} alt="FitMirror community styling" className="h-9 w-9 rounded-full border-2 border-canvas object-cover" />)}</div>
              <div><div className="flex items-center gap-1 text-bronze"><Star size={12} fill="currentColor" /><Star size={12} fill="currentColor" /><Star size={12} fill="currentColor" /><Star size={12} fill="currentColor" /><Star size={12} fill="currentColor" /></div><p className="mt-1 text-[9px] uppercase tracking-[0.13em] text-muted">A little more confidence in every choice</p></div>
            </div>
          </motion.div>
          <motion.div className="relative mx-auto w-full max-w-[600px] lg:max-w-none" initial={{ opacity: 0, scale: 0.98, x: 18 }} animate={{ opacity: 1, scale: 1, x: 0 }} transition={{ duration: 0.85, ease: 'easeOut', delay: 0.1 }}>
            <div className="absolute -left-5 top-10 z-10 h-36 w-36 rounded-full border border-bronze/30 sm:-left-8 sm:top-16 sm:h-48 sm:w-48" />
            <div className="relative ml-auto h-[440px] w-[88%] overflow-hidden rounded-t-[44%] rounded-b-[1.6rem] bg-stone sm:h-[565px] lg:h-[610px]">
              <img src={hero} alt="Model in a softly tailored neutral look" className="h-full w-full object-cover object-center" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/30 via-transparent to-transparent" />
              <div className="absolute bottom-7 left-7 text-white"><p className="text-[9px] uppercase tracking-[0.22em] text-white/75">The occasion edit</p><p className="mt-1 font-display text-3xl">A look that feels like you.</p></div>
            </div>
            <div className="absolute -bottom-5 left-0 z-10 flex max-w-[250px] items-center gap-3 rounded-2xl border border-line bg-canvas p-4 shadow-soft sm:-left-4 sm:bottom-10">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-stone text-bronze"><Sparkles size={16} /></span>
              <div><p className="text-[10px] font-medium text-ink">Your next favorite look</p><p className="mt-1 text-[9px] leading-4 text-muted">A thoughtful preview, one choice at a time.</p></div>
            </div>
            <a href="#how-it-works" className="absolute -right-2 bottom-12 hidden h-14 w-14 items-center justify-center rounded-full border border-bronze bg-canvas text-ink transition hover:bg-bronze hover:text-white lg:flex" aria-label="Scroll to how it works"><ArrowDown size={18} /></a>
          </motion.div>
        </div>
        <div className="pointer-events-none absolute -right-48 top-10 h-[520px] w-[520px] rounded-full bg-stone/60 blur-3xl" />
      </section>

      <section id="how-it-works" className="section-space border-y border-line bg-white">
        <div className="page-container grid gap-12 lg:grid-cols-[0.75fr_1.25fr] lg:gap-24">
          <div className="max-w-md"><SectionHeading eyebrow="A more thoughtful fitting room" title="Find your fit for the moment." description="A little inspiration, a few considered choices, and space to decide what feels like you." /><Link to="/try-on" className="mt-7 inline-flex items-center gap-2 text-xs font-medium text-ink transition hover:text-bronze">Step into the studio <ArrowUpRight size={15} /></Link></div>
          <div className="grid gap-7 sm:grid-cols-3">
            {howItWorks.map((item, index) => <motion.article key={item.number} className="border-t border-line pt-5" initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.35 }} transition={{ delay: index * 0.08 }}><span className="font-display text-4xl text-bronze/80">{item.number}</span><h3 className="mt-5 font-display text-2xl text-ink">{item.title}</h3><p className="mt-2 text-xs leading-6 text-muted">{item.description}</p></motion.article>)}
          </div>
        </div>
      </section>

      <section className="section-space">
        <div className="page-container">
          <div className="mb-10 flex flex-col justify-between gap-6 sm:flex-row sm:items-end"><SectionHeading eyebrow="The pieces we keep coming back to" title="A considered edit." description="A few favourites for wherever the calendar takes you." /><Link to="/outfits" className="inline-flex items-center gap-2 self-start pb-1 text-xs font-medium text-ink transition hover:text-bronze sm:self-end">Explore all outfits <ArrowRight size={14} /></Link></div>
          <div className="grid gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">{featured.map((product, index) => <ProductCard key={product.id} product={product} index={index} onOpen={setSelectedProduct} />)}</div>
        </div>
      </section>

      <section className="pb-10">
        <div className="page-container">
          <div className="mb-10 flex flex-col justify-between gap-6 sm:flex-row sm:items-end"><SectionHeading eyebrow="A look for every calendar" title="What are you dressing for?" description="Start with the moment. We'll help you find a look that feels right for it." /><Link to="/inspiration" className="inline-flex items-center gap-2 self-start pb-1 text-xs font-medium text-ink transition hover:text-bronze sm:self-end">All occasions <ArrowRight size={14} /></Link></div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{occasionStories.slice(0, 6).map((story, index) => <button key={story.title} type="button" onClick={() => selectOccasion(story.title)} className={`group relative min-h-[260px] overflow-hidden rounded-2xl text-left ${index === 1 || index === 4 ? 'lg:translate-y-5' : ''}`}><img src={index % 2 === 1 ? story.maleImage ?? story.image : story.image} alt={`${story.title} styling inspiration`} className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-[1.04]" /><div className="absolute inset-0 bg-gradient-to-t from-ink/75 via-ink/10 to-transparent" /><div className="absolute inset-x-0 bottom-0 p-6 text-white"><p className="text-[9px] uppercase tracking-[0.19em] text-white/70">{story.productHint}</p><div className="mt-1 flex items-end justify-between"><div><h3 className="font-display text-3xl">{story.title}</h3><p className="mt-1 text-[10px] text-white/75">{story.subtitle}</p></div><span className="grid h-9 w-9 place-items-center rounded-full border border-white/60 transition group-hover:border-bronze group-hover:bg-bronze"><ChevronRight size={15} /></span></div></div></button>)}</div>
        </div>
      </section>

      <section className="section-space">
        <div className="page-container grid overflow-hidden rounded-[2rem] bg-stone lg:grid-cols-[1fr_0.82fr]">
          <div className="flex flex-col justify-center px-7 py-12 sm:px-12 sm:py-16 lg:px-16">
            <SectionHeading eyebrow="Made for your point of view" title="More than a look. A little more certainty." description="Less second-guessing, more room to play. FitMirror makes getting dressed for the big things—and the beautifully ordinary ones—feel more considered." />
            <div className="mt-8 grid gap-3 text-xs text-copy sm:grid-cols-2">{['A calmer way to shop', 'Occasion-led inspiration', 'Your favourites in one place', 'Privacy-first by design'].map((benefit) => <p key={benefit} className="flex items-center gap-2"><span className="grid h-5 w-5 place-items-center rounded-full bg-canvas text-bronze"><Check size={12} /></span>{benefit}</p>)}</div>
            <Button className="mt-9 self-start" onClick={enterTryOn} icon={<ArrowRight size={14} />}>Find your next look</Button>
          </div>
          <div className="relative min-h-[360px] lg:min-h-[530px]"><img src={sariBlue} alt="A detailed traditional silk look" className="absolute inset-0 h-full w-full object-cover" /><div className="absolute bottom-6 right-6 rounded-xl bg-canvas/90 px-4 py-3 backdrop-blur"><p className="text-[9px] uppercase tracking-[0.16em] text-bronze">Your style, your story</p><p className="mt-1 font-display text-xl text-ink">A moment to remember</p></div></div>
        </div>
      </section>

      <section className="section-space border-y border-line bg-white">
        <div className="page-container"><div className="mb-10 flex items-end justify-between gap-6"><SectionHeading eyebrow="Kind words, considered choices" title="A fitting-room feeling." /><div className="hidden gap-1 text-bronze sm:flex"><Star size={13} fill="currentColor" /><Star size={13} fill="currentColor" /><Star size={13} fill="currentColor" /><Star size={13} fill="currentColor" /><Star size={13} fill="currentColor" /></div></div>
          <div className="grid gap-5 md:grid-cols-3">{testimonials.map((item, index) => <motion.figure key={item.name} className="flex min-h-[228px] flex-col justify-between rounded-2xl bg-canvas p-6 sm:p-7" initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.07 }}><blockquote className="font-display text-[25px] leading-[1.15] text-ink">“{item.quote}”</blockquote><figcaption className="mt-7 border-t border-line pt-4"><p className="text-xs font-medium text-ink">{item.name}</p><p className="mt-1 text-[9px] uppercase tracking-[0.14em] text-muted">{item.detail}</p></figcaption></motion.figure>)}</div>
        </div>
      </section>

      <section className="page-container py-16 sm:py-20">
        <div className="flex flex-col justify-between gap-8 rounded-3xl bg-ink px-7 py-10 text-white sm:flex-row sm:items-center sm:px-12 sm:py-12"><div><p className="text-[9px] uppercase tracking-[0.2em] text-bronze">The FitMirror edit</p><h2 className="mt-3 max-w-xl font-display text-4xl leading-tight sm:text-5xl">Your next favorite outfit is closer than you think.</h2></div><Link to="/outfits" className="inline-flex shrink-0 items-center gap-2 rounded-full bg-canvas px-6 py-4 text-xs font-medium text-ink transition hover:bg-bronze hover:text-white">Find your look <ArrowUpRight size={14} /></Link></div>
      </section>
      <ProductDetailModal product={selectedProduct} onClose={() => setSelectedProduct(null)} />
    </>
  );
}
