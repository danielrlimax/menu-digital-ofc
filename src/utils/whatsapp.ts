import { CartItem, DeliveryInfo } from '../types';
import { storeConfig } from '../data';
import { formatPrice } from './delivery';

function calcItemTotal(item: CartItem): number {
  const addonsTotal = item.selectedAddons.reduce((acc, a) => acc + a.price * a.quantity, 0);
  return (item.menuItem.price + addonsTotal) * item.quantity;
}

export function generateWhatsAppMessage(
  items: CartItem[],
  _subtotal: number,
  deliveryInfo: DeliveryInfo | null,
  total: number,
  customerName: string,
  paymentMethod: string
): string {
  const lines: string[] = [];

  lines.push(`NOVO PEDIDO - ${storeConfig.name}`);
  lines.push(`----------------------------------------------`);
  lines.push(`Cliente: ${customerName}`);
  lines.push(`----------------------------------------------`);

  items.forEach((item) => {
    let line = `${item.quantity}x ${item.menuItem.name}`;
    if (item.selectedAddons.length > 0) {
      const extras = item.selectedAddons.map((a) =>
        a.quantity > 1 ? `${a.quantity}x ${a.name}` : a.name
      );
      line += ` (${extras.join(', ')})`;
    }
    if (item.observation) {
      line += ` - Obs: ${item.observation}`;
    }
    line += `\nSubtotal item: ${formatPrice(calcItemTotal(item))}`;
    lines.push(line);
  });

  lines.push(`----------------------------------------------`);

  const frete = deliveryInfo
    ? deliveryInfo.fee === 0
      ? 'GRATIS'
      : formatPrice(deliveryInfo.fee)
    : 'A combinar';

  lines.push(`Frete: ${frete}`);
  lines.push(`Valor total: ${formatPrice(total)}`);
  lines.push(`Forma de pagamento: ${paymentMethod}`);
  lines.push(`----------------------------------------------`);

  if (deliveryInfo?.address) {
    const rua = deliveryInfo.address.logradouro || 'Rua nao informada';
    lines.push(`Endereco: ${rua}, ${deliveryInfo.houseNumber}, ${deliveryInfo.address.bairro}`);
  }

  return lines.join('\n');
}

export function sendToWhatsApp(message: string): void {
  const encoded = encodeURIComponent(message);
  const url = `https://wa.me/${storeConfig.phone}?text=${encoded}`;
  window.open(url, '_blank');
}
