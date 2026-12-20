import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { order } from '../../../../../lib/order';

export async function GET(_request: Request, { params }: RouteContext<'/api/orders/[id]/invoice'>) {
  const { id } = await params;
  if (id !== order.number) {
    return Response.json({ error: 'Счёт не найден' }, { status: 404 });
  }

  const file = await readFile(path.join(process.cwd(), 'invoice-demo.pdf'));
  return new Response(new Uint8Array(file), {
    headers: {
      'Content-Type': 'application/pdf',
      'Content-Disposition': `attachment; filename="${order.invoice.number}.pdf"`,
      'Content-Length': String(file.byteLength),
    },
  });
}
