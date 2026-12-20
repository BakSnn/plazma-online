import source from '../order.json';

export const order = source;
export type Order = typeof order;
export type Position = Order['items'][number];

const currency = new Intl.NumberFormat('ru-RU', {
  style: 'currency',
  currency: order.currency,
  minimumFractionDigits: 0,
  maximumFractionDigits: 2,
});

export function formatMoney(kopecks: number | null) {
  return kopecks === null ? '—' : currency.format(kopecks / 100);
}

export const stages = [
  { id: 'received', label: 'Заявка получена', description: 'Мы получили список товаров. Следующий шаг — подбор предложений.' },
  { id: 'matching', label: 'Подбираем товары', description: 'Мы уточняем наличие и цены у поставщиков.' },
  { id: 'preparing', label: 'Готовим счёт', description: 'Готовим документ на подобранные товары. По оставшейся позиции продолжим подбор.' },
  { id: 'invoice-ready', label: 'Счёт готов', description: 'Мы сформировали документ по подобранным товарам.' },
] as const;

export function getOrderView(stageId: string | string[] | undefined) {
  const stage = stages.find((stage) => stage.id === stageId)
    ?? stages[1];
  const positions = stage.id === 'received'
    ? order.items.map((item) => ({
        ...item,
        status: 'pending',
        supplierName: null,
        supplierSku: null,
        unitPriceKopecks: null,
        lineTotalKopecks: null,
        shippingEta: null,
      }))
    : order.items;
  const pricedPositions = positions.filter((item) => item.lineTotalKopecks !== null);
  const subtotal = pricedPositions.length
    ? pricedPositions.reduce((sum, item) => sum + (item.lineTotalKopecks ?? 0), 0)
    : null;

  return { stage, positions, subtotal, matchedCount: pricedPositions.length };
}
