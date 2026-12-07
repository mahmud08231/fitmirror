import { useCallback, useState } from 'react';
import { useDropzone, type FileRejection } from 'react-dropzone';
import { ArrowRight, Camera, ShieldCheck, Trash2, UserRound, X } from 'lucide-react';
import type { FormEvent } from 'react';
import toast from 'react-hot-toast';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { compressImage } from '../utils/image';
import { Button } from '../components/common/Button';

export function ProfilePage() {
  const { profile, updateProfile, savedLooks, favorites, activePhoto, setActivePhoto, clearSavedData } = useApp();
  const [name, setName] = useState(profile.name);
  const [email, setEmail] = useState(profile.email);
  const [photoError, setPhotoError] = useState('');
  const [showClearConfirm, setShowClearConfirm] = useState(false);

  const onDrop = useCallback((accepted: File[], rejected: FileRejection[]) => {
    const file = accepted[0];
    if (!file) {
      const message = rejected[0]?.errors[0]?.message ?? 'Choose a JPG or PNG under 8 MB.';
      setPhotoError(message);
      toast.error(message);
      return;
    }
    setPhotoError('');
    void compressImage(file, 640, 0.72).then((photo) => {
      updateProfile({ photo });
      toast.success('Profile photo updated on this device.');
    }).catch((reason: unknown) => {
      const message = reason instanceof Error ? reason.message : 'The photo could not be opened.';
      setPhotoError(message);
      toast.error(message);
    });
  }, [updateProfile]);

  const { getRootProps, getInputProps, open } = useDropzone({
    onDrop,
    accept: { 'image/jpeg': ['.jpg', '.jpeg'], 'image/png': ['.png'] },
    maxSize: 8 * 1024 * 1024,
    maxFiles: 1,
    multiple: false,
    noClick: true,
  });

  const saveProfile = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    updateProfile({ name: name.trim() || 'Your style, your rules', email: email.trim() || 'hello@fitmirror.ai' });
    toast.success('Profile details saved on this device.');
  };

  const clearData = () => {
    clearSavedData();
    setName('Your style, your rules');
    setEmail('hello@fitmirror.ai');
    setShowClearConfirm(false);
    toast.success('FitMirror data was cleared from this browser.');
  };

  return (
    <>
      <section className="border-b border-line bg-stone/45"><div className="page-container py-16 sm:py-20"><p className="text-[10px] uppercase tracking-[0.22em] text-bronze">Your space</p><h1 className="mt-3 font-display text-6xl leading-[0.9] tracking-[-0.045em] text-ink sm:text-7xl">Your profile. <span className="text-bronze">Your pace.</span></h1><p className="mt-5 max-w-lg text-sm leading-7 text-muted">A few settings to make FitMirror feel like yours. Your profile lives in this browser, not on an account server.</p></div></section>
      <section className="page-container py-12 sm:py-16">
        <div className="grid gap-7 lg:grid-cols-[0.72fr_1.28fr]">
          <aside className="h-fit rounded-3xl bg-ink p-7 text-white sm:p-9"><div className="relative mx-auto h-28 w-28 overflow-hidden rounded-full border border-white/20 bg-white/10">{profile.photo ? <img src={profile.photo} alt="Your profile" className="h-full w-full object-cover" /> : <span className="grid h-full w-full place-items-center text-white/65"><UserRound size={35} strokeWidth={1.2} /></span>}<span className="absolute bottom-0 right-0 grid h-8 w-8 place-items-center rounded-full bg-bronze text-white"><Camera size={14} /></span></div><div {...getRootProps({ role: 'group' })}><input {...getInputProps()} aria-label="Upload profile photo" /><button type="button" onClick={(event) => { event.stopPropagation(); open(); }} className="mx-auto mt-4 block text-[10px] text-bronze underline underline-offset-4 hover:text-white">{profile.photo ? 'Change profile photo' : 'Add a profile photo'}</button></div>{photoError && <p role="alert" className="mt-2 text-center text-[9px] text-red-300">{photoError}</p>}<h2 className="mt-7 text-center font-display text-3xl">{profile.name}</h2><p className="mt-1 text-center text-[10px] text-white/55">{profile.email}</p><div className="mt-8 grid grid-cols-2 gap-3 border-t border-white/15 pt-6"><div className="rounded-xl bg-white/5 p-4"><p className="text-[9px] uppercase tracking-[0.12em] text-white/45">Saved looks</p><p className="mt-2 font-display text-3xl">{savedLooks.length}</p></div><div className="rounded-xl bg-white/5 p-4"><p className="text-[9px] uppercase tracking-[0.12em] text-white/45">Favourites</p><p className="mt-2 font-display text-3xl">{favorites.length}</p></div></div><Link to="/wardrobe" className="mt-6 flex items-center justify-between rounded-full border border-white/20 px-4 py-3 text-[10px] text-white/85 transition hover:border-bronze hover:text-white">View your wardrobe <ArrowRight size={13} /></Link></aside>
          <div className="space-y-6">
            <section className="rounded-3xl border border-line bg-white p-6 sm:p-8"><div className="flex items-start gap-3"><span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-stone text-bronze"><UserRound size={16} /></span><div><p className="text-[9px] uppercase tracking-[0.18em] text-bronze">Profile details</p><h2 className="mt-1 font-display text-3xl text-ink">The basics.</h2><p className="mt-1 text-[10px] leading-5 text-muted">These details are saved only in your browser.</p></div></div><form onSubmit={saveProfile} className="mt-6 grid gap-4 sm:grid-cols-2"><label className="text-[10px] text-muted">Display name<input className="field-control mt-2" value={name} onChange={(event) => setName(event.target.value)} maxLength={60} /></label><label className="text-[10px] text-muted">Email<input type="email" className="field-control mt-2" value={email} onChange={(event) => setEmail(event.target.value)} maxLength={120} /></label><div className="sm:col-span-2"><Button type="submit" size="sm">Save changes</Button></div></form></section>
            <section className="rounded-3xl border border-line bg-white p-6 sm:p-8"><div className="flex items-start gap-3"><span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-stone text-bronze"><ShieldCheck size={16} /></span><div><p className="text-[9px] uppercase tracking-[0.18em] text-bronze">Privacy settings</p><h2 className="mt-1 font-display text-3xl text-ink">Your photo, your choice.</h2><p className="mt-1 max-w-lg text-[10px] leading-5 text-muted">Photos are processed in your browser for the demo. A live try-on request sends the selected photo to the backend you configure.</p></div></div>
              <label className="mt-6 flex cursor-pointer items-start gap-3 rounded-2xl bg-stone/65 p-4"><input type="checkbox" checked={profile.rememberTryOnPhoto} onChange={(event) => { updateProfile({ rememberTryOnPhoto: event.target.checked }); toast(event.target.checked ? 'This browser will remember your compressed upload.' : 'Your try-on photo will not be remembered.'); }} className="mt-0.5 h-4 w-4 accent-[#B58B63]" /><span><span className="block text-xs font-medium text-ink">Remember my try-on photo on this device</span><span className="mt-1 block text-[10px] leading-5 text-muted">Off by default. When on, a compressed copy is kept in this browser's LocalStorage so it stays available after a refresh.</span></span></label>
              {activePhoto && <div className="mt-4 flex items-center justify-between gap-4 rounded-xl border border-line p-4"><div className="flex items-center gap-3"><img src={activePhoto} alt="Currently uploaded try-on photo" className="h-14 w-12 rounded-lg bg-stone object-cover" /><div><p className="text-[10px] font-medium text-ink">Active try-on photo</p><p className="mt-1 text-[9px] text-muted">Available in this browser session.</p></div></div><button type="button" onClick={() => { setActivePhoto(null); toast('Active try-on photo removed.'); }} className="inline-flex items-center gap-1.5 text-[9px] text-muted hover:text-red-700"><Trash2 size={13} /> Remove</button></div>}
              {profile.photo && <button type="button" onClick={() => { updateProfile({ photo: null }); toast('Profile photo removed.'); }} className="mt-4 inline-flex items-center gap-2 text-[9px] text-muted hover:text-red-700"><Trash2 size={12} /> Remove profile photo</button>}
            </section>
            <section className="rounded-3xl border border-red-100 bg-red-50/55 p-6 sm:p-8"><div className="flex items-start gap-3"><span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-white text-red-700"><Trash2 size={15} /></span><div className="flex-1"><p className="text-[9px] uppercase tracking-[0.18em] text-red-700">Clear this device</p><h2 className="mt-1 font-display text-3xl text-ink">Start fresh.</h2><p className="mt-1 max-w-lg text-[10px] leading-5 text-muted">This removes your saved looks, favourites, profile details, profile photo and any remembered try-on photo from this browser.</p>{showClearConfirm ? <div className="mt-5 flex flex-wrap gap-2"><Button size="sm" variant="dark" onClick={clearData} icon={<Trash2 size={12} />}>Yes, clear FitMirror data</Button><Button size="sm" variant="outline" onClick={() => setShowClearConfirm(false)} icon={<X size={12} />}>Cancel</Button></div> : <Button size="sm" variant="outline" className="mt-5 border-red-200 text-red-800 hover:border-red-400 hover:text-red-800" onClick={() => setShowClearConfirm(true)}>Clear my saved data</Button>}</div></div></section>
          </div>
        </div>
      </section>
    </>
  );
}
