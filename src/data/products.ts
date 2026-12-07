import type { Audience, AudienceFilter, Category, Occasion, Product } from '../types';
import businessCream from '../assets/business-cream.webp';
import eveningBlack from '../assets/evening-black.webp';
import eveningDuo from '../assets/evening-duo.webp';
import fashionPair from '../assets/fashion-pair.webp';
import heroEditorial from '../assets/hero-editorial.webp';
import mensCityCasual from '../assets/mens-city-casual.webp';
import mensSherwaniEmbroidered from '../assets/mens-sherwani-embroidered.webp';
import mensSherwaniRed from '../assets/mens-sherwani-red.webp';
import mensSmartCasual from '../assets/mens-smart-casual.webp';
import mensStreetwear from '../assets/mens-streetwear.webp';
import mensSuitBlack from '../assets/mens-suit-black.webp';
import mensSuitBlue from '../assets/mens-suit-blue.webp';
import mensSuitGrey from '../assets/mens-suit-grey.webp';
import officeMinimal from '../assets/office-minimal.webp';
import sariBlue from '../assets/sari-blue.webp';
import sariRose from '../assets/sari-rose.webp';
import streetDenim from '../assets/street-denim.webp';
import suitEditorial from '../assets/suit-editorial.webp';
import suitModern from '../assets/suit-modern.webp';
import weddingParty from '../assets/wedding-party.webp';
import womenStreetEdit from '../assets/women-street-edit.webp';
import womenCityTailoring from '../assets/women-city-tailoring.webp';
import womenEveningColor from '../assets/women-evening-color.webp';
import womenCasualLayering from '../assets/women-casual-layering.webp';
import menCheckedStreetwear from '../assets/men-checked-streetwear.webp';
import menBlackTailoring from '../assets/men-black-tailoring.webp';
import menNavySuiting from '../assets/men-navy-suiting.webp';
import menRelaxedEditorial from '../assets/men-relaxed-editorial.webp';

export const categories: Array<'All' | Category> = [
  'All',
  'Dresses',
  'Suits',
  'Traditional wear',
  'Corporate wear',
  'Casual outfits',
  'Streetwear',
];

export const occasions: Occasion[] = [
  'Wedding',
  'Convocation',
  'Birthday',
  'Job interview',
  'Corporate event',
  'Casual outing',
  'Date night',
  'Traditional event',
];

export const products: Product[] = [
  {
    id: 'silk-afterglow',
    name: 'The Afterglow Gown',
    price: 248,
    oldPrice: 310,
    category: 'Dresses',
    occasions: ['Wedding', 'Birthday', 'Date night'],
    image: eveningDuo,
    description: 'A fluid evening silhouette with a soft sheen, designed for the moments that deserve a little more light.',
    color: 'Rosewood',
    fabric: 'Silk-blend satin',
    fit: 'Bias cut, floor length',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    featured: true,
    badge: 'New season',
  },
  {
    id: 'noir-column',
    name: 'Noir Column Dress',
    price: 185,
    category: 'Dresses',
    occasions: ['Date night', 'Corporate event', 'Wedding'],
    image: eveningBlack,
    description: 'A modern black column dress with a clean neckline and quiet, confident movement.',
    color: 'Midnight',
    fabric: 'Crepe',
    fit: 'Tailored column',
    sizes: ['XS', 'S', 'M', 'L'],
    featured: true,
  },
  {
    id: 'garden-hour',
    name: 'Garden Hour Maxi',
    price: 164,
    category: 'Dresses',
    occasions: ['Wedding', 'Birthday', 'Casual outing'],
    image: weddingParty,
    description: 'An airy occasion dress made for outdoor celebrations and long golden-hour dinners.',
    color: 'Champagne',
    fabric: 'Recycled chiffon',
    fit: 'Relaxed, full length',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    badge: 'Bestseller',
  },
  {
    id: 'atelier-suit',
    name: 'Atelier Soft Suit',
    price: 295,
    category: 'Suits',
    occasions: ['Job interview', 'Corporate event', 'Convocation'],
    image: suitModern,
    description: 'A considered two-piece with a softly structured shoulder and an easy, modern drape.',
    color: 'Warm taupe',
    fabric: 'Lightweight wool blend',
    fit: 'Relaxed tailoring',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    featured: true,
  },
  {
    id: 'city-blazer',
    name: 'City Edit Blazer',
    price: 218,
    category: 'Suits',
    occasions: ['Job interview', 'Corporate event', 'Date night'],
    image: suitEditorial,
    description: 'Sharp lines meet a more relaxed point of view in this single-button blazer.',
    color: 'Espresso',
    fabric: 'Textured cotton blend',
    fit: 'Single-breasted, easy fit',
    sizes: ['XS', 'S', 'M', 'L'],
  },
  {
    id: 'ivory-set',
    name: 'Ivory Occasion Set',
    price: 238,
    category: 'Traditional wear',
    occasions: ['Traditional event', 'Wedding', 'Convocation'],
    image: sariBlue,
    description: 'A graceful heirloom-inspired look with delicate detailing and a softly luminous finish.',
    color: 'Ivory blue',
    fabric: 'Silk and organza',
    fit: 'Traditional drape',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    featured: true,
    badge: 'Craft story',
  },
  {
    id: 'rose-saree',
    name: 'Rose Courtyard Saree',
    price: 276,
    category: 'Traditional wear',
    occasions: ['Traditional event', 'Wedding'],
    image: sariRose,
    description: 'A richly woven rose saree with a timeless drape for the celebrations you keep close.',
    color: 'Antique rose',
    fabric: 'Silk blend',
    fit: 'Classic six-yard drape',
    sizes: ['One size'],
    badge: 'Artisan made',
  },
  {
    id: 'studio-suit',
    name: 'Studio Meeting Suit',
    price: 265,
    category: 'Corporate wear',
    occasions: ['Job interview', 'Corporate event', 'Convocation'],
    image: businessCream,
    description: 'A streamlined, versatile suit with a polished profile for first impressions and every meeting after.',
    color: 'Soft stone',
    fabric: 'Stretch suiting',
    fit: 'Straight leg, tailored jacket',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    featured: true,
  },
  {
    id: 'weekday-edit',
    name: 'Weekday Edit Set',
    price: 142,
    category: 'Corporate wear',
    occasions: ['Job interview', 'Corporate event', 'Casual outing'],
    image: officeMinimal,
    description: 'An effortless pairing of crisp shirt and fluid trouser for an uncomplicated workday wardrobe.',
    color: 'Oat and charcoal',
    fabric: 'Cotton poplin and twill',
    fit: 'Easy tailored',
    sizes: ['XS', 'S', 'M', 'L'],
  },
  {
    id: 'soft-focus',
    name: 'Soft Focus Layers',
    price: 128,
    category: 'Casual outfits',
    occasions: ['Casual outing', 'Birthday', 'Date night'],
    image: heroEditorial,
    description: 'Light layers, clean proportions and a palette that makes getting dressed feel like second nature.',
    color: 'Sand',
    fabric: 'Cotton and linen blend',
    fit: 'Relaxed layers',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    featured: true,
  },
  {
    id: 'off-duty-pair',
    name: 'Off-Duty Two Piece',
    price: 116,
    category: 'Casual outfits',
    occasions: ['Casual outing', 'Birthday'],
    image: fashionPair,
    description: 'A comfortable, coordinated look made for coffee walks, gallery days and easy weekends.',
    color: 'Cloud',
    fabric: 'Organic cotton jersey',
    fit: 'Relaxed fit',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
  },
  {
    id: 'weekend-denim',
    name: 'Weekend Denim Story',
    price: 104,
    category: 'Streetwear',
    occasions: ['Casual outing', 'Birthday'],
    image: streetDenim,
    description: 'A laid-back denim-led look with a little attitude and all-day ease.',
    color: 'Washed blue',
    fabric: 'Recycled denim',
    fit: 'Loose and easy',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    badge: 'Everyday icon',
  },
  {
    id: 'mens-noir-evening-suit',
    name: 'Noir Evening Suit',
    price: 328,
    category: 'Suits',
    audience: 'Men',
    occasions: ['Wedding', 'Corporate event', 'Date night'],
    image: mensSuitBlack,
    description: 'A clean black suit with understated structure for evening celebrations and after-hours plans.',
    color: 'Black',
    fabric: 'Wool blend',
    fit: 'Single-breasted, tailored',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    featured: true,
    badge: 'Evening edit',
  },
  {
    id: 'mens-windowpane-suit',
    name: 'Grey Windowpane Suit',
    price: 298,
    category: 'Suits',
    audience: 'Men',
    occasions: ['Convocation', 'Job interview', 'Corporate event'],
    image: mensSuitGrey,
    description: 'A light checked suit that brings a little texture to interviews, ceremonies and the workweek.',
    color: 'Grey check',
    fabric: 'Textured suiting',
    fit: 'Structured, straight leg',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
  },
  {
    id: 'mens-blue-hour-suit',
    name: 'Blue Hour Suit',
    price: 315,
    category: 'Corporate wear',
    audience: 'Men',
    occasions: ['Convocation', 'Job interview', 'Corporate event'],
    image: mensSuitBlue,
    description: 'A polished navy look with a crisp shirt and warm leather details for confident first impressions.',
    color: 'Navy',
    fabric: 'Lightweight suiting',
    fit: 'Tailored, single-breasted',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    featured: true,
    badge: 'Modern classic',
  },
  {
    id: 'mens-red-sherwani',
    name: 'Red Celebration Sherwani',
    price: 368,
    category: 'Traditional wear',
    audience: 'Men',
    occasions: ['Wedding', 'Traditional event'],
    image: mensSherwaniRed,
    description: 'An embroidered sherwani with a rich red finish, styled for wedding celebrations and traditional gatherings.',
    color: 'Deep red',
    fabric: 'Embroidered jacquard',
    fit: 'Classic longline',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    featured: true,
    badge: 'Ceremony edit',
  },
  {
    id: 'mens-embroidered-sherwani',
    name: 'Heirloom Embroidered Sherwani',
    price: 342,
    category: 'Traditional wear',
    audience: 'Men',
    occasions: ['Wedding', 'Traditional event'],
    image: mensSherwaniEmbroidered,
    description: 'A detailed ceremonial look with intricate embroidery and a softly contrasting stole.',
    color: 'Burgundy and ivory',
    fabric: 'Embroidered brocade',
    fit: 'Longline, tailored',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
  },
  {
    id: 'mens-off-duty-streetwear',
    name: 'Off-Duty Streetwear',
    price: 112,
    category: 'Streetwear',
    audience: 'Men',
    occasions: ['Casual outing', 'Birthday', 'Date night'],
    image: mensStreetwear,
    description: 'An easy graphic-tee-and-cap combination for relaxed days and casual plans.',
    color: 'Black and white',
    fabric: 'Cotton jersey',
    fit: 'Relaxed, oversized',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
  },
  {
    id: 'mens-smart-casual',
    name: 'Checked Shirt Smart Casual',
    price: 138,
    category: 'Casual outfits',
    audience: 'Men',
    occasions: ['Casual outing', 'Birthday', 'Job interview'],
    image: mensSmartCasual,
    description: 'A neat checked shirt and dark trouser pairing for off-duty afternoons and relaxed first meetings.',
    color: 'Navy and burgundy check',
    fabric: 'Cotton blend',
    fit: 'Easy tailored',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    featured: true,
  },
  {
    id: 'mens-city-weekend',
    name: 'City Weekend Layers',
    price: 126,
    category: 'Casual outfits',
    audience: 'Men',
    occasions: ['Casual outing', 'Birthday', 'Date night'],
    image: mensCityCasual,
    description: 'A crisp white shirt, relaxed denim and clean sneakers make an easy city-ready weekend look.',
    color: 'White and washed denim',
    fabric: 'Cotton and denim',
    fit: 'Relaxed layers',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
  },

  {
    id: 'women-market-street-edit', name: 'Market Street Layers', price: 132, category: 'Streetwear',
    occasions: ['Casual outing', 'Birthday'], image: womenStreetEdit,
    description: 'A colorful layered street look with easy trousers and expressive print.', color: 'Multicolor', fabric: 'Cotton blend', fit: 'Relaxed layers', sizes: ['XS', 'S', 'M', 'L', 'XL'], badge: 'Street edit',
  },
  {
    id: 'women-city-tailoring', name: 'City Tailored Set', price: 224, category: 'Corporate wear',
    occasions: ['Job interview', 'Corporate event', 'Date night'], image: womenCityTailoring,
    description: 'A dark tailored city look with polished lines for workdays and evenings.', color: 'Black', fabric: 'Tailored blend', fit: 'Relaxed tailoring', sizes: ['XS', 'S', 'M', 'L', 'XL'],
  },
  {
    id: 'women-evening-pop', name: 'Color Pop Evening Dress', price: 198, category: 'Dresses',
    occasions: ['Wedding', 'Birthday', 'Date night'], image: womenEveningColor,
    description: 'A bright satin statement dress with sculptural sleeves for celebratory plans.', color: 'Lime and fuchsia', fabric: 'Satin blend', fit: 'Statement evening fit', sizes: ['XS', 'S', 'M', 'L', 'XL'], featured: true,
  },
  {
    id: 'women-weekend-layers', name: 'Weekend Layered Look', price: 118, category: 'Casual outfits',
    occasions: ['Casual outing', 'Birthday'], image: womenCasualLayering,
    description: 'An easy layered outfit built for relaxed weekends and city walks.', color: 'Neutral mix', fabric: 'Cotton and knit', fit: 'Easy relaxed', sizes: ['XS', 'S', 'M', 'L', 'XL'],
  },
  {
    id: 'men-check-street-look', name: 'Check Street Set', price: 148, category: 'Streetwear', audience: 'Men',
    occasions: ['Casual outing', 'Birthday', 'Date night'], image: menCheckedStreetwear,
    description: 'A checked streetwear look with a modern oversized shape.', color: 'Black and white', fabric: 'Cotton blend', fit: 'Relaxed oversized', sizes: ['S', 'M', 'L', 'XL', 'XXL'], featured: true,
  },
  {
    id: 'men-black-city-suit', name: 'Black City Suit', price: 288, category: 'Suits', audience: 'Men',
    occasions: ['Wedding', 'Corporate event', 'Date night'], image: menBlackTailoring,
    description: 'A sharp black city suit with a clean silhouette for evenings and celebrations.', color: 'Black', fabric: 'Wool blend', fit: 'Tailored', sizes: ['S', 'M', 'L', 'XL', 'XXL'],
  },
  {
    id: 'men-navy-work-suit', name: 'Navy Workday Suit', price: 278, category: 'Corporate wear', audience: 'Men',
    occasions: ['Job interview', 'Convocation', 'Corporate event'], image: menNavySuiting,
    description: 'A polished navy suit with crisp tailoring for interviews and important days.', color: 'Navy', fabric: 'Lightweight suiting', fit: 'Tailored, single-breasted', sizes: ['S', 'M', 'L', 'XL', 'XXL'], featured: true,
  },
  {
    id: 'men-relaxed-editorial', name: 'Relaxed Editorial Layers', price: 154, category: 'Casual outfits', audience: 'Men',
    occasions: ['Casual outing', 'Birthday'], image: menRelaxedEditorial,
    description: 'A relaxed fashion-forward outfit with soft layers and a clean profile.', color: 'Stone and slate', fabric: 'Cotton blend', fit: 'Relaxed layers', sizes: ['S', 'M', 'L', 'XL', 'XXL'],
  },
];

export const getProductAudience = (product: Product): Audience => product.audience ?? 'Women';

export const matchesAudience = (product: Product, audience: AudienceFilter): boolean =>
  audience === 'All' || getProductAudience(product) === audience;

export const getTryOnProducts = (occasion: Occasion, audience: Audience): Product[] =>
  products.filter((product) => product.occasions.includes(occasion) && getProductAudience(product) === audience);

export const interleaveAudiences = (items: Product[]): Product[] => {
  const women = items.filter((product) => getProductAudience(product) === 'Women');
  const men = items.filter((product) => getProductAudience(product) === 'Men');
  const mixed: Product[] = [];
  for (let index = 0; index < Math.max(women.length, men.length); index += 1) {
    if (women[index]) mixed.push(women[index]);
    if (men[index]) mixed.push(men[index]);
  }
  return mixed;
};

export const getFeaturedProducts = (audience: AudienceFilter = 'All'): Product[] => {
  const featured = products.filter((product) => product.featured && matchesAudience(product, audience));
  return (audience === 'All' ? interleaveAudiences(featured) : featured).slice(0, 4);
};

export const getProduct = (id?: string | null): Product | undefined =>
  products.find((product) => product.id === id);
