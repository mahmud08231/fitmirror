import { useCallback, useState } from 'react';
import { useDropzone, type FileRejection } from 'react-dropzone';
import { ImagePlus, RefreshCw, ShieldCheck, Trash2, Upload, UserRound, X } from 'lucide-react';
import toast from 'react-hot-toast';
import { Button } from '../common/Button';
import { compressImage } from '../../utils/image';

interface PhotoUploadStepProps {
  photo: string | null;
  onChange: (photo: string | null) => void;
}

export function PhotoUploadStep({ photo, onChange }: PhotoUploadStepProps) {
  const [error, setError] = useState('');
  const onDrop = useCallback((acceptedFiles: File[], rejectedFiles: FileRejection[]) => {
    setError('');
    const rejected = rejectedFiles[0];
    if (rejected) {
      const message = rejected.errors[0]?.message ?? 'Choose a JPG or PNG image under 12 MB.';
      setError(message);
      toast.error(message);
      return;
    }
    const file = acceptedFiles[0];
    if (!file) return;
    void compressImage(file).then((dataUrl) => {
      onChange(dataUrl);
      toast.success('Photo ready to use in this session.');
    }).catch((reason: unknown) => {
      const message = reason instanceof Error ? reason.message : 'This photo could not be opened.';
      setError(message);
      toast.error(message);
    });
  }, [onChange]);

  const { getRootProps, getInputProps, isDragActive, open } = useDropzone({
    onDrop,
    accept: { 'image/jpeg': ['.jpg', '.jpeg'], 'image/png': ['.png'] },
    maxSize: 12 * 1024 * 1024,
    maxFiles: 1,
    multiple: false,
    noClick: true,
  });

  return (
    <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
      <div>
        <div {...getRootProps({ role: 'button', tabIndex: 0, 'aria-label': 'Photo upload area. Drop a JPG or PNG here or choose a photo.' })} className={`relative flex min-h-[400px] items-center justify-center overflow-hidden rounded-3xl border border-dashed transition ${photo ? 'border-line bg-stone' : isDragActive ? 'border-bronze bg-bronze/10' : 'border-ink/20 bg-white hover:border-bronze hover:bg-stone/30'}`}>
          <input {...getInputProps()} aria-label="Upload a JPG or PNG photo" />
          {photo ? <>
            <img src={photo} alt="Your uploaded photo preview" className="absolute inset-0 h-full w-full object-contain" />
            <span className="absolute left-4 top-4 rounded-full bg-canvas/90 px-3 py-1.5 text-[9px] uppercase tracking-[0.15em] text-ink">Your photo · local preview</span>
            <button type="button" onClick={(event) => { event.stopPropagation(); onChange(null); setError(''); toast('Your uploaded photo was removed.'); }} aria-label="Remove uploaded photo" className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full bg-canvas/95 text-ink transition hover:bg-white"><X size={15} /></button>
            <button type="button" onClick={(event) => { event.stopPropagation(); open(); }} className="absolute bottom-4 left-1/2 -translate-x-1/2 inline-flex items-center gap-2 rounded-full bg-canvas/95 px-4 py-3 text-[10px] font-medium text-ink shadow-sm transition hover:bg-white"><RefreshCw size={13} /> Replace photo</button>
          </> : <div className="relative z-10 flex max-w-sm flex-col items-center px-6 text-center">
            <span className="grid h-14 w-14 place-items-center rounded-full bg-stone text-bronze">{isDragActive ? <ImagePlus size={22} /> : <Upload size={21} />}</span>
            <h3 className="mt-5 font-display text-3xl text-ink">{isDragActive ? 'Drop it right here.' : 'A photo to start.'}</h3>
            <p className="mt-2 text-xs leading-6 text-muted">Choose a clear, full-length photo with good light and a simple background.</p>
            <Button type="button" className="mt-5" onClick={(event) => { event.stopPropagation(); open(); }} icon={<ImagePlus size={14} />}>Choose photo</Button>
            <p className="mt-4 text-[9px] uppercase tracking-[0.16em] text-muted">JPG · JPEG · PNG · up to 12 MB</p>
          </div>}
        </div>
        {error && <p role="alert" className="mt-3 flex items-center gap-2 text-xs text-red-700"><X size={14} />{error}</p>}
      </div>
      <div className="flex flex-col justify-center">
        <p className="text-[10px] uppercase tracking-[0.2em] text-bronze">A few gentle guidelines</p>
        <h3 className="mt-3 font-display text-3xl leading-tight text-ink">The clearer the photo, the better the reference.</h3>
        <div className="mt-6 space-y-4">
          {[['Full length, if you can', 'Stand naturally and keep the full outfit in frame.'], ['Soft, even light', 'A simple background helps the details stay easy to see.'], ['One person per photo', 'Group try-on is not supported. You will choose the intended wearer in the next step; we do not infer age or gender from the photo.']].map(([title, copy]) => <div key={title} className="flex gap-3 border-t border-line pt-4"><span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-stone text-bronze"><UserRound size={14} /></span><div><p className="text-xs font-medium text-ink">{title}</p><p className="mt-1 text-[10px] leading-5 text-muted">{copy}</p></div></div>)}
        </div>
        <div className="mt-6 flex gap-3 rounded-2xl border border-line bg-white p-4"><span className="mt-0.5 text-bronze"><ShieldCheck size={17} /></span><div><p className="text-[10px] font-medium text-ink">Your photo stays yours.</p><p className="mt-1 text-[10px] leading-5 text-muted">It stays in this browser session unless you turn on “Remember my try-on photo” in Profile. A connected live service will receive it only when you generate a look.</p></div></div>
        {photo && <button type="button" onClick={() => { onChange(null); toast('Your uploaded photo was removed.'); }} className="mt-4 inline-flex items-center gap-2 self-start text-[10px] text-muted transition hover:text-ink"><Trash2 size={13} /> Remove this photo</button>}
      </div>
    </div>
  );
}
