// Функции обработки каталога (практика 15: расчёты и вывод в консоль)

export function getCatalogSummary(products) {
  if (!Array.isArray(products) || products.length === 0) {
    return { total: 0, available: 0, averagePrice: 0 };
  }
  const available = products.filter((item) => item.isAvailable).length;
  const totalSum = products.reduce((acc, item) => acc + item.price, 0);
  const averagePrice = Math.round(totalSum / products.length);
  return {
    total: products.length,
    available,
    averagePrice,
  };
}

export function findProductsByCategory(products, category) {
  if (!Array.isArray(products)) return [];
  return products
    .filter((item) => item.category === category && item.isAvailable)
    .map((item) => `${item.title} — ${item.price} ₽`);
}
