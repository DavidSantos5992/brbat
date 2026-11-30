import products from "./products.json" with { type: "json" };

export { products };
export const brands = [...new Set(products.map(product => product.brand))].sort();
export const normalize = (text: string) => text.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();

export const categories = [...new Set(products.map(product => product.category))].sort();
export const amperages = [...new Set(products.map(product => product.amperage).filter(Boolean))].sort((a, b) => parseFloat(a) - parseFloat(b));
export const ccaValues = [...new Set(products.map(product => product.cca).filter(Boolean))].sort((a, b) => parseFloat(a) - parseFloat(b));

export function filterProducts(filters: { brand: string; query: string; category: string; polarity: string; amperages: string[]; ccaValues: string[] }) {
  const query = normalize(filters.query);
  return products.filter(product =>
    (!filters.brand || product.brand === filters.brand) &&
    (!filters.category || product.category === filters.category) &&
    (!filters.polarity || product.polarity === filters.polarity) &&
    (!filters.amperages.length || filters.amperages.includes(product.amperage)) &&
    (!filters.ccaValues.length || filters.ccaValues.includes(product.cca)) &&
    normalize([product.name, product.sku, product.detail].join(" ")).includes(query)
  );
}
