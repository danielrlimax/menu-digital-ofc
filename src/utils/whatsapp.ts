import { CartItem, DeliveryInfo } from '../types';
import { storeConfig } from '../data';
import { formatPrice } from './delivery';

function calcItemTotal(item: CartItem): number {
  const addonsTotal = item.selectedAddons.reduce((acc, a) => acc + a.price * a.quantity, 0);
  return (item.menuItem.price + addonsTotal) * item.quantity;
}

export function generateWhatsAppMessage(
  items: CartItem[],
  subtotal: number,
  deliveryInfo: DeliveryInfo | null,
  total: number,
  customerName: string,
  paymentMethod: string
): string {
  let message = `*PEDIDO - ${storeConfig.name}*\n`;
  message += `--------------------------------------------\n\n`;

  message += `*Cliente:* ${customerName}\n\n`;

  message += `*ITENS DO PEDIDO:*\n`;
  message += `--------------------------------------------\n`;

  items.forEach((item, index) => {
    message += `${index + 1}. *${item.menuItem.name}*\n`;
    message += `   ${item.quantity}x ${formatPrice(item.menuItem.price)} = ${formatPrice(item.menuItem.price * item.quantity)}\n`;
    if (item.selectedAddons.length > 0) {
      message += `   Adicionais:\n`;
      item.selectedAddons.forEach((addon) => {
        message += `   + ${addon.quantity}x ${addon.name} (${formatPrice(addon.price)})\n`;
      });
    }
    if (item.observation) {
      message += `   _Obs: ${item.observation}_\n`;
    }
    message += `   *Subtotal item: ${formatPrice(calcItemTotal(item))}*\n`;
    message += `\n`;
  });

  message += `--------------------------------------------\n`;
  message += `*Subtotal:* ${formatPrice(subtotal)}\n`;

  if (deliveryInfo) {
    if (deliveryInfo.fee === 0) {
      message += `*Entrega:* GRATIS\n`;
    } else {
      message += `*Entrega:* ${formatPrice(deliveryInfo.fee)}\n`;
    }
    message += `*Distancia:* ~${deliveryInfo.distance}km\n`;
    message += `*Tempo estimado:* ${deliveryInfo.estimatedTime}\n`;

    if (deliveryInfo.address) {
      message += `\n*Endereco de entrega:*\n`;
      message += `${deliveryInfo.address.logradouro}, ${deliveryInfo.houseNumber}\n`;
      message += `${deliveryInfo.address.bairro}\n`;
      message += `${deliveryInfo.address.localidade} - ${deliveryInfo.address.uf}\n`;
      message += `CEP: ${deliveryInfo.address.cep}\n`;
    }
  }

  message += `\n--------------------------------------------\n`;
  message += `*TOTAL: ${formatPrice(total)}*\n`;
  message += `--------------------------------------------\n\n`;

  message += `*Pagamento:* ${paymentMethod}\n\n`;
  message += `_Pedido enviado pelo cardapio digital_`;

  return message;
}

export function sendToWhatsApp(message: string): void {
  const encoded = encodeURIComponent(message);
  const url = `https://wa.me/${storeConfig.phone}?text=${encoded}`;
  window.open(url, '_blank');
}
