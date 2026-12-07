import { ArrowRight, Sparkles } from 'lucide-react';
import type { TryOnResult } from '../../types';

interface ComparePreviewProps {
  photo: string;
  result: TryOnResult;
  outfitName: string;
}

export function ComparePreview({ photo, result, outfitName }: ComparePreviewProps) {
  const isDemo = result.mode === 'demo';
  return (
    <div>
      <div className="mb-4 flex items-center justify-between gap-4">
        <div>
          <p className="text-[9px] uppercase tracking-[0.2em] text-bronze">Your preview</p>
          <h3 className="mt-1 font-display text-3xl text-ink">A look for this moment.</h3>
        </div>
        <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-[9px] uppercase tracking-[0.12em] ${isDemo ? 'bg-bronze/10 text-copy' : 'bg-emerald-50 text-emerald-800'}`}>
          <Sparkles size={12} />{isDemo ? 'Demo mode' : 'Service response'}
        </span>
      </div>
      <div className="grid gap-3 md:grid-cols-2">
        <figure className="overflow-hidden rounded-2xl border border-line bg-stone">
          <div className="relative aspect-[0.85] max-h-[520px]">
            <img src={photo} alt="Your original uploaded photo" className="h-full w-full object-contain" />
            <span className="absolute left-3 top-3 rounded-full bg-canvas/90 px-3 py-1.5 text-[9px] font-medium uppercase tracking-[0.14em] text-ink">Before · your photo</span>
          </div>
          <figcaption className="border-t border-line bg-white px-4 py-3 text-[10px] text-muted">Your original image, unchanged.</figcaption>
        </figure>
        <figure className="overflow-hidden rounded-2xl border border-line bg-stone">
          <div className="relative aspect-[0.85] max-h-[520px]">
            <img src={result.imageUrl} alt={isDemo ? `Sample reference image for ${outfitName}` : `Image returned by the try-on service for ${outfitName}`} className="h-full w-full object-cover" />
            <span className="absolute left-3 top-3 rounded-full bg-canvas/90 px-3 py-1.5 text-[9px] font-medium uppercase tracking-[0.14em] text-ink">{isDemo ? 'Demo sample · reference model' : 'Service image · verify'}</span>
          </div>
          <figcaption className="border-t border-line bg-white px-4 py-3 text-[10px] leading-5 text-muted">
            {isDemo ? 'This is a sample styling reference—not an AI transformation of your photo.' : result.message}
          </figcaption>
        </figure>
      </div>
      <div className="mt-4 flex flex-wrap items-start gap-2 rounded-xl bg-stone/70 px-4 py-3 text-[10px] leading-5 text-copy">
        <ArrowRight size={13} className="mt-0.5 shrink-0 text-bronze" />
        <span><strong className="font-medium">{outfitName}</strong> is selected for your occasion. {isDemo ? result.message : 'FitMirror cannot independently verify the service image; confirm it shows the person in your upload wearing this selected outfit.'}</span>
      </div>
    </div>
  );
}
