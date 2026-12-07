export type Category = 'Dresses' | 'Suits' | 'Traditional wear' | 'Corporate wear' | 'Casual outfits' | 'Streetwear';
export type Occasion = 'Wedding' | 'Convocation' | 'Birthday' | 'Job interview' | 'Corporate event' | 'Casual outing' | 'Date night' | 'Traditional event';
export type Audience = 'Men' | 'Women';
export type AudienceFilter = 'All' | Audience;
export type TryOnWearer = 'Adult woman' | 'Adult man' | 'Girl' | 'Boy' | 'Group photo';

export interface Product {
  id: string; name: string; price: number; oldPrice?: number; category: Category; audience?: Audience;
  occasions: Occasion[]; image: string; description: string; color: string; fabric: string; fit: string;
  sizes: string[]; featured?: boolean; badge?: string;
}
export type TryOnOutfit = Product;
export interface SavedLook {
  id: string; productId: string; productName: string; productImage: string; price: number;
  occasion: Occasion; previewImage: string; isDemo: boolean; createdAt: string;
}
export interface UserProfile { name: string; email: string; photo: string | null; rememberTryOnPhoto: boolean; }
export interface TryOnResult { imageUrl: string; mode: 'demo' | 'live'; message: string; }
