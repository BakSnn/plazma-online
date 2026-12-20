import { ArrowDownToLine, Building2, Check, ChevronDown, ClipboardList, Clock3, FileCheck2, FileText, Info, Layers3, Search } from 'lucide-react';
import { Positions } from '../components/positions';
import { StagePicker } from '../components/stage-picker';
import { formatMoney, getOrderView, order, stages } from '../lib/order';

const stageIcons = [ClipboardList, Search, FileText, FileCheck2];

export default async function OrderPage({ searchParams }: PageProps<'/'>) {
  const { stage: requestedStage } = await searchParams;
  const { stage, positions, subtotal, matchedCount } = getOrderView(requestedStage);
  const currentStep = stages.findIndex((step) => step.id === stage.id);
  const CurrentIcon = stageIcons[currentStep];
  const invoiceReady = stage.id === 'invoice-ready';
  const pendingCount = positions.length - matchedCount;
  const pendingMessage = pendingCount === 1
    ? 'Одна позиция ещё ожидает подбора.'
    : `Ожидают подбора: ${pendingCount} из ${positions.length}.`;

  return (
    <>
      <header className="site-header">
        <div className="page-width header-inner">
          <div className="brand"><span className="brand-mark"><Layers3 size={22} strokeWidth={2.2} aria-hidden="true" /></span> Кабинет покупателя</div>
          <StagePicker stage={stage.id} options={stages} />
        </div>
      </header>
      <main className="page-width">
        <div className="order-heading">
          <div>
            <h1>Заявка <span>№ {order.number}</span></h1>
            <p className="buyer-name"><Building2 size={17} aria-hidden="true" /> {order.payer.name}</p>
          </div>
          <details className="payer-details">
            <summary><Building2 size={16} aria-hidden="true" /> Реквизиты <ChevronDown size={16} className="details-chevron" aria-hidden="true" /></summary>
            <div className="payer-panel card">
              <h2>Плательщик</h2>
              <p>{order.payer.name}</p>
              <dl>
                <div><dt>ИНН</dt><dd>{order.payer.inn}</dd></div>
                <div><dt>КПП</dt><dd>{order.payer.kpp}</dd></div>
                <div><dt>Адрес</dt><dd>{order.payer.address}</dd></div>
                <div><dt>Почта</dt><dd>{order.payer.email}</dd></div>
              </dl>
              <p className="subtle">Учебные реквизиты</p>
            </div>
          </details>
        </div>

        <div className="overview">
          <section aria-labelledby="status-title" className="status-card card">
            <div className="status-body">
              <span className="tile-icon primary"><CurrentIcon size={24} strokeWidth={1.9} aria-hidden="true" /></span>
              <div className="status-copy">
                <div className="section-label">Ход обработки</div>
                <h2 id="status-title">{stage.label}</h2>
                <p>{stage.description} {stage.id === 'matching' && pendingMessage}</p>
              </div>
            </div>
            <div className="next-action">
              {invoiceReady ? <Info size={17} aria-hidden="true" /> : <Clock3 size={17} aria-hidden="true" />}
              <span>{invoiceReady ? 'Следующий шаг — скачать учебный счёт.' : 'Сейчас от вас ничего не требуется.'}</span>
            </div>
            <ol className="timeline" aria-label="Этапы обработки заявки">
              {stages.map((step, index) => {
                const Icon = stageIcons[index];
                const complete = index < currentStep;
                const active = index === currentStep;
                return (
                  <li key={step.id} className={complete ? 'complete' : active ? 'current' : 'upcoming'} aria-current={active ? 'step' : undefined}>
                    <span className="timeline-icon">{complete ? <Check size={17} aria-hidden="true" /> : <Icon size={16} aria-hidden="true" />}</span>
                    <span className="timeline-label">{step.label}</span>
                    <span className="sr-only">{complete ? ' — завершён' : active ? ' — текущий этап' : ' — предстоит'}</span>
                  </li>
                );
              })}
            </ol>
          </section>

          <aside className="summary-card card" aria-labelledby="summary-title">
            <div className="summary-main">
              <h2 id="summary-title">{invoiceReady ? 'Сумма по счёту' : 'Предварительный итог'}</h2>
              <div className={`total${subtotal === null ? ' total-empty' : ''}`}>{subtotal === null ? 'Уточняется' : formatMoney(subtotal)}</div>
              <p className="subtle">
                {subtotal === null ? 'Цены появятся после подбора товаров.' : invoiceReady
                  ? `В счёт вошли ${matchedCount} из ${positions.length} позиций. Остальные можно будет оценить после подбора.`
                  : `В итог вошли ${matchedCount} из ${positions.length} позиций. Сумма может измениться после подбора.`}
              </p>
            </div>
            <div className="invoice-block">
              <div className="invoice-heading">
                <span className="tile-icon neutral document-icon"><FileText size={20} aria-hidden="true" /></span>
                <div>
                  <h3>{invoiceReady ? `Счёт ${order.invoice.number}` : 'Счёт на оплату'}</h3>
                  <p>{invoiceReady && order.paymentStatus === 'unpaid' ? 'Оплата: не оплачен' : invoiceReady ? 'Оплата: оплачено' : 'PDF будет доступен после подготовки'}</p>
                </div>
              </div>
              {invoiceReady && (
                <>
                  <a className="download" href={`/api/orders/${order.number}/invoice`} download>
                    <ArrowDownToLine size={17} aria-hidden="true" /> Скачать счёт <span>PDF</span>
                  </a>
                  <p className="invoice-note"><Info size={15} aria-hidden="true" /> Учебный счёт. Оплачивать не нужно.</p>
                </>
              )}
            </div>
          </aside>
        </div>

        <Positions items={positions.map((item) => ({ ...item, price: formatMoney(item.unitPriceKopecks), sum: formatMoney(item.lineTotalKopecks) }))} matchedCount={matchedCount} />
      </main>
      <footer className="page-width footer"><span>Кабинет покупателя</span><span>Учебные данные</span></footer>
    </>
  );
}
