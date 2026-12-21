function catalogQuery(query) {
  const { category, farmerId, search, minPrice, maxPrice, page = '1', limit = '24' } = query;
  if (![category, farmerId, search, minPrice, maxPrice, page, limit].every(
    value => value === undefined || (typeof value === 'string' && value.length <= 100)
  )) throw new Error('Invalid filter');
  if (!/^[1-9]\d{0,3}$/.test(page) || !/^[1-9]\d?$/.test(limit) || Number(limit) > 60) {
    throw new Error('Invalid page or page size');
  }
  const filter = { inStock: true, quantity: { $gt: 0 } };
  if (category) filter.category = category;
  if (farmerId) {
    if (!/^[a-f0-9]{24}$/i.test(farmerId)) throw new Error('Invalid farmer');
    filter.farmerId = farmerId;
  }
  if (search?.trim()) {
    filter.name = { $regex: search.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), $options: 'i' };
  }
  for (const [operator, value] of [['$gte', minPrice], ['$lte', maxPrice]]) {
    if (!value) continue;
    if (!value.trim() || !Number.isFinite(Number(value)) || Number(value) < 0) {
      throw new Error('Invalid price');
    }
    filter.pricePerUnit = { ...filter.pricePerUnit, [operator]: Number(value) };
  }
  if (minPrice && maxPrice && Number(minPrice) > Number(maxPrice)) throw new Error('Invalid price range');
  return { filter, page: Number(page), limit: Number(limit) };
}

module.exports = catalogQuery;
