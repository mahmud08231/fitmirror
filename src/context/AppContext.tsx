import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import type { Product, SavedLook, UserProfile, Occasion } from '../types';

const KEYS = { savedLooks: 'fitmirror_saved_looks', favorites: 'fitmirror_favorites', profile: 'fitmirror_profile', uploadedPhoto: 'fitmirror_tryon_photo' };
function readStorage<T>(key: string, fallback: T): T {
  try { const raw = window.localStorage.getItem(key); return raw ? JSON.parse(raw) as T : fallback; } catch { return fallback; }
}
const defaultProfile: UserProfile = { name: 'Your style, your rules', email: 'hello@fitmirror.ai', photo: null, rememberTryOnPhoto: false };
interface AppContextValue {
  savedLooks: SavedLook[]; favorites: string[]; profile: UserProfile; activePhoto: string | null;
  selectedProductId: string | null; selectedOccasion: string | null;
  setActivePhoto: (photo: string | null) => void; setSelectedProductId: (id: string | null) => void;
  setSelectedOccasion: (occasion: string | null) => void; toggleFavorite: (productId: string) => void;
  saveLook: (product: Product, occasion: string, previewImage: string, isDemo: boolean) => void;
  deleteSavedLook: (lookId: string) => void; updateProfile: (updates: Partial<UserProfile>) => void; clearSavedData: () => void;
}
const AppContext = createContext<AppContextValue | undefined>(undefined);
export function AppProvider({ children }: { children: ReactNode }) {
  const [savedLooks, setSavedLooks] = useState<SavedLook[]>(() => readStorage(KEYS.savedLooks, []));
  const [favorites, setFavorites] = useState<string[]>(() => readStorage(KEYS.favorites, []));
  const [profile, setProfile] = useState<UserProfile>(() => readStorage(KEYS.profile, defaultProfile));
  const [activePhoto, setActivePhotoState] = useState<string | null>(() => {
    const savedProfile = readStorage<UserProfile>(KEYS.profile, defaultProfile);
    return savedProfile.rememberTryOnPhoto ? readStorage<string | null>(KEYS.uploadedPhoto, null) : null;
  });
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);
  const [selectedOccasion, setSelectedOccasion] = useState<string | null>(null);
  useEffect(() => { try { window.localStorage.setItem(KEYS.savedLooks, JSON.stringify(savedLooks)); } catch { /* storage is optional */ } }, [savedLooks]);
  useEffect(() => { try { window.localStorage.setItem(KEYS.favorites, JSON.stringify(favorites)); } catch { /* storage is optional */ } }, [favorites]);
  useEffect(() => { try { window.localStorage.setItem(KEYS.profile, JSON.stringify(profile)); } catch { /* storage is optional */ } }, [profile]);
  useEffect(() => {
    try { if (profile.rememberTryOnPhoto && activePhoto) window.localStorage.setItem(KEYS.uploadedPhoto, JSON.stringify(activePhoto)); else window.localStorage.removeItem(KEYS.uploadedPhoto); } catch { /* storage is optional */ }
  }, [activePhoto, profile.rememberTryOnPhoto]);
  const setActivePhoto = useCallback((photo: string | null) => setActivePhotoState(photo), []);
  const toggleFavorite = useCallback((id: string) => setFavorites((items) => items.includes(id) ? items.filter((item) => item !== id) : [...items, id]), []);
  const saveLook = useCallback((product: Product, occasion: string, previewImage: string, isDemo: boolean) => {
    const look: SavedLook = { id: `${product.id}-${Date.now()}`, productId: product.id, productName: product.name, productImage: product.image, price: product.price, occasion: occasion as Occasion, previewImage, isDemo, createdAt: new Date().toISOString() };
    setSavedLooks((items) => [look, ...items]);
  }, []);
  const deleteSavedLook = useCallback((id: string) => setSavedLooks((items) => items.filter((item) => item.id !== id)), []);
  const updateProfile = useCallback((updates: Partial<UserProfile>) => setProfile((current) => ({ ...current, ...updates })), []);
  const clearSavedData = useCallback(() => {
    setSavedLooks([]); setFavorites([]); setActivePhotoState(null); setProfile(defaultProfile); setSelectedProductId(null); setSelectedOccasion(null);
    Object.values(KEYS).forEach((key) => window.localStorage.removeItem(key));
  }, []);
  const value = useMemo(() => ({ savedLooks, favorites, profile, activePhoto, selectedProductId, selectedOccasion, setActivePhoto, setSelectedProductId, setSelectedOccasion, toggleFavorite, saveLook, deleteSavedLook, updateProfile, clearSavedData }), [savedLooks, favorites, profile, activePhoto, selectedProductId, selectedOccasion, setActivePhoto, toggleFavorite, saveLook, deleteSavedLook, updateProfile, clearSavedData]);
  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}
export function useApp() { const value = useContext(AppContext); if (!value) throw new Error('useApp must be used inside AppProvider.'); return value; }
