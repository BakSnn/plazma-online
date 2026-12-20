import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import '@fontsource/manrope/latin-400.css';
import '@fontsource/manrope/latin-600.css';
import '@fontsource/manrope/latin-700.css';
import '@fontsource/manrope/latin-800.css';
import '@fontsource/manrope/cyrillic-400.css';
import '@fontsource/manrope/cyrillic-600.css';
import '@fontsource/manrope/cyrillic-700.css';
import '@fontsource/manrope/cyrillic-800.css';
import './globals.css';
import { order } from '../lib/order';

export const metadata: Metadata = {
  title: `Заявка №${order.number} · Кабинет покупателя`,
  description: 'Ход обработки заявки, подобранные товары и учебный счёт.',
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="ru">
      <body>{children}</body>
    </html>
  );
}
