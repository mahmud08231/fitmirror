import type { Occasion } from '../types';
import businessCream from '../assets/business-cream.webp';
import eveningBlack from '../assets/evening-black.webp';
import eveningDuo from '../assets/evening-duo.webp';
import mensCityCasual from '../assets/mens-city-casual.webp';
import mensSherwaniEmbroidered from '../assets/mens-sherwani-embroidered.webp';
import mensSherwaniRed from '../assets/mens-sherwani-red.webp';
import mensStreetwear from '../assets/mens-streetwear.webp';
import mensSuitBlack from '../assets/mens-suit-black.webp';
import mensSuitBlue from '../assets/mens-suit-blue.webp';
import mensSuitGrey from '../assets/mens-suit-grey.webp';
import sariBlue from '../assets/sari-blue.webp';
import streetDenim from '../assets/street-denim.webp';
import suitModern from '../assets/suit-modern.webp';
import weddingParty from '../assets/wedding-party.webp';

export interface OccasionStory {
  title: Occasion;
  subtitle: string;
  image: string;
  maleImage?: string;
  productHint: string;
}

export const occasionStories: OccasionStory[] = [
  { title: 'Wedding', subtitle: 'A moment worth dressing for.', image: weddingParty, maleImage: mensSherwaniRed, productHint: 'Celebration looks for every style' },
  { title: 'Convocation', subtitle: 'The next chapter, in your own style.', image: businessCream, maleImage: mensSuitGrey, productHint: 'Considered tailoring' },
  { title: 'Birthday', subtitle: 'Make the whole day feel like yours.', image: eveningDuo, maleImage: mensStreetwear, productHint: 'A little something special' },
  { title: 'Job interview', subtitle: 'Show up feeling like yourself.', image: suitModern, maleImage: mensSuitBlue, productHint: 'Polished first impressions' },
  { title: 'Corporate event', subtitle: 'An evening look with a point of view.', image: eveningBlack, maleImage: mensSuitBlack, productHint: 'Sharp after-hours style' },
  { title: 'Casual outing', subtitle: 'Easy pieces for wherever the day goes.', image: streetDenim, maleImage: mensCityCasual, productHint: 'Everyday favourites' },
  { title: 'Date night', subtitle: 'A little intention for an evening out.', image: eveningDuo, maleImage: mensSuitBlack, productHint: 'After-dark favourites' },
  { title: 'Traditional event', subtitle: 'A story, a celebration, a beautiful drape.', image: sariBlue, maleImage: mensSherwaniEmbroidered, productHint: 'Heirloom-inspired pieces' },
];

export const howItWorks = [
  { number: '01', title: 'Add your photo', description: 'Upload a clear, full-length photo. It stays in your browser unless you choose to save it on this device.' },
  { number: '02', title: 'Choose your look', description: 'Browse a considered edit, then pick the outfit and occasion you have in mind.' },
  { number: '03', title: 'See the possibility', description: 'Get a sample styling preview now, with a secure AI try-on API ready to connect later.' },
];

export const testimonials = [
  { quote: 'I finally had a clearer idea of what I wanted before the parcel arrived. The occasion edit is such a thoughtful touch.', name: 'Maya L.', detail: 'FitMirror community member' },
  { quote: 'It feels like a calm little styling appointment, not another overwhelming shopping app.', name: 'Alina R.', detail: 'FitMirror community member' },
  { quote: 'The outfit notes make choosing feel personal. I found a look I wouldn’t have searched for on my own.', name: 'Noor A.', detail: 'FitMirror community member' },
];
