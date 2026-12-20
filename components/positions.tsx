'use client';

import { ArrowDownRight, Clock3, Package } from 'lucide-react';
import { useState } from 'react';
import type { Position } from '../lib/order';

export type DisplayPosition = Position & { price: string; sum: string };

export function Positions({ items, matchedCount }: { items: DisplayPosition[]; matchedCount: number }) {
  const [pendingOnly, setPendingOnly] = useState(false);
  const pendingCount = items.length - matchedCount;
  const visibleItems = pendingOnly ? items.filter((item) => item.status === 'pending') : items;

  return (
    <section className="positions card" aria-labelledby="positions-title">
      <div className="positions-header">
        <div className="section-heading">
          <span className="tile-icon neutral"><Package size={22} aria-hidden="true" /></span>
          <div>
            <h2 id="positions-title">Товары в заявке</h2>
            <p>Подобрано {matchedCount} из {items.length}</p>
          </div>
        </div>
        <div className="filters" role="group" aria-label="Фильтр товаров">
          <button type="button" aria-pressed={!pendingOnly} onClick={() => setPendingOnly(false)}>Все <span>{items.length}</span></button>
          <button type="button" aria-pressed={pendingOnly} onClick={() => setPendingOnly(true)}>Ожидают подбора <span>{pendingCount}</span></button>
        </div>
      </div>
      <table className="positions-table" role="table" aria-labelledby="positions-title">
        <thead role="rowgroup">
          <tr role="row">
            <th scope="col" role="columnheader">Позиция</th>
            <th scope="col" role="columnheader">Количество</th>
            <th scope="col" role="columnheader">Цена за ед.</th>
            <th scope="col" role="columnheader">Сумма</th>
            <th scope="col" role="columnheader">Отгрузка</th>
          </tr>
        </thead>
        <tbody role="rowgroup">
          {visibleItems.map((item) => (
            <tr key={item.id} role="row" className={item.status === 'pending' ? 'pending-row' : undefined}>
              <td className="product-cell" role="cell">
                <div className="product-request"><span className="item-number">{String(item.id).padStart(2, '0')}</span><span><span className="sr-only">В заявке: </span>{item.clientName}</span></div>
                <div className="product-offer">
                  <ArrowDownRight size={16} aria-hidden="true" />
                  {item.supplierName ? <span><span className="supplier-label">Предложение поставщика</span>{item.supplierName}</span>
                    : <span className="pending-label"><Clock3 size={13} aria-hidden="true" /> Ожидает подбора</span>}
                </div>
              </td>
              <td role="cell"><span className="mobile-label" aria-hidden="true">Количество</span><span className="numeric">{item.quantity} {item.unit}</span></td>
              <td role="cell"><span className="mobile-label" aria-hidden="true">Цена за ед.</span><span className={item.unitPriceKopecks === null ? 'muted' : 'numeric'}>{item.price}</span></td>
              <td role="cell"><span className="mobile-label" aria-hidden="true">Сумма</span><span className={item.lineTotalKopecks === null ? 'muted' : 'numeric line-total'}>{item.sum}</span></td>
              <td className="shipping-cell" role="cell"><span className="mobile-label" aria-hidden="true">Отгрузка</span>{item.shippingEta?.replace(/(?<=\d)-(?=\d)/g, '–') ?? 'Срок уточняется'}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
