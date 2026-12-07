import { getFeaturedProducts, getProductAudience, getTryOnProducts, matchesAudience, products } from './products';

describe('audience-aware outfit catalogue', () => {
  it('includes men’s and women’s looks and defaults existing products to Women', () => {
    expect(new Set(products.map(getProductAudience))).toEqual(new Set(['Men', 'Women']));
    expect(products.filter((product) => product.audience === undefined).every((product) => getProductAudience(product) === 'Women')).toBe(true);
  });

  it('filters looks by audience while All keeps both groups', () => {
    expect(products.filter((product) => matchesAudience(product, 'Men'))).toHaveLength(12);
    expect(products.filter((product) => matchesAudience(product, 'Women'))).toHaveLength(16);
    expect(products.filter((product) => matchesAudience(product, 'All'))).toHaveLength(products.length);
  });

  it('filters Try-On products by both occasion and intended adult wearer', () => {
    const mensBirthdayLooks = getTryOnProducts('Birthday', 'Men');
    expect(mensBirthdayLooks.length).toBeGreaterThan(0);
    expect(mensBirthdayLooks.every((product) => product.occasions.includes('Birthday') && getProductAudience(product) === 'Men')).toBe(true);

    const womensInterviewLooks = getTryOnProducts('Job interview', 'Women');
    expect(womensInterviewLooks.length).toBeGreaterThan(0);
    expect(womensInterviewLooks.every((product) => product.occasions.includes('Job interview') && getProductAudience(product) === 'Women')).toBe(true);
  });

  it('returns a mixed featured selection by default and audience-specific selections on request', () => {
    expect(getFeaturedProducts().map(getProductAudience)).toEqual(['Women', 'Men', 'Women', 'Men']);
    expect(getFeaturedProducts('Men').every((product) => getProductAudience(product) === 'Men')).toBe(true);
    expect(getFeaturedProducts('Women').every((product) => getProductAudience(product) === 'Women')).toBe(true);
  });
});
