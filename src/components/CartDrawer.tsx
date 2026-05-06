import { useState } from 'react';
import {
  X,
  Minus,
  Plus,
  Trash2,
  MapPin,
  Clock,
  Loader2,
  AlertCircle,
  CheckCircle2,
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import { storeConfig } from '../data';
import {
  formatPrice,
  formatCep,
  fetchAddressByCep,
  calculateDeliveryFee,
} from '../utils/delivery';
import { generateWhatsAppMessage, sendToWhatsApp } from '../utils/whatsapp';
import { cn } from '../utils/cn';
import { DeliveryIcon, WhatsAppIcon, PixIcon, CreditCardIcon, CashIcon, CartIcon } from './Icons';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

const paymentMethods = [
  { id: 'pix', label: 'PIX', Icon: PixIcon },
  { id: 'credit', label: 'Credito', Icon: CreditCardIcon },
  { id: 'debit', label: 'Debito', Icon: CreditCardIcon },
  { id: 'cash', label: 'Dinheiro', Icon: CashIcon },
];

export function CartDrawer({ isOpen, onClose }: CartDrawerProps) {
  const {
    items,
    deliveryInfo,
    updateQuantity,
    removeItem,
    clearCart,
    setDeliveryInfo,
    subtotal,
    total,
    getItemTotal,
  } = useCart();

  const [cep, setCep] = useState('');
  const [loadingCep, setLoadingCep] = useState(false);
  const [cepError, setCepError] = useState('');
  const [houseNumber, setHouseNumber] = useState('');
  const [customerName, setCustomerName] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('');
  const [step, setStep] = useState<'cart' | 'delivery' | 'checkout'>('cart');

  const handleCepSearch = async () => {
    const cleanCep = cep.replace(/\D/g, '');
    if (cleanCep.length !== 8) {
      setCepError('CEP deve ter 8 digitos');
      return;
    }

    setLoadingCep(true);
    setCepError('');

    try {
      const address = await fetchAddressByCep(cleanCep);
      if (!address) {
        setCepError('CEP nao encontrado. Verifique e tente novamente.');
        setDeliveryInfo(null);
        setLoadingCep(false);
        return;
      }

      const delivery = calculateDeliveryFee(storeConfig.cep, cleanCep);
      const fee = subtotal >= storeConfig.freeDeliveryAbove ? 0 : delivery.fee;

      setDeliveryInfo({
        ...delivery,
        fee,
        address,
      });
      setCepError('');
    } catch {
      setCepError('Erro ao buscar CEP. Tente novamente.');
    } finally {
      setLoadingCep(false);
    }
  };

  const handleFinishOrder = () => {
    if (!customerName.trim()) return;
    if (!paymentMethod) return;

    const message = generateWhatsAppMessage(
      items,
      subtotal,
      deliveryInfo,
      total,
      customerName.trim(),
      paymentMethods.find((p) => p.id === paymentMethod)?.label ?? paymentMethod
    );
    sendToWhatsApp(message);
  };

  const canProceedToDelivery = items.length > 0 && subtotal >= storeConfig.minOrder;
  const canProceedToCheckout = deliveryInfo !== null && houseNumber.trim().length > 0;
  const canFinish = customerName.trim().length > 0 && paymentMethod !== '';

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />

      <div className="absolute right-0 top-0 bottom-0 w-full max-w-md bg-white shadow-2xl flex flex-col animate-slide-in">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-gray-100">
          <div className="flex items-center gap-3">
            <button
              onClick={onClose}
              className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors"
            >
              <X className="w-5 h-5 text-gray-500" />
            </button>
            <h2 className="text-lg font-bold text-gray-900">
              {step === 'cart' && 'Seu Pedido'}
              {step === 'delivery' && 'Entrega'}
              {step === 'checkout' && 'Finalizar'}
            </h2>
          </div>

          <div className="flex items-center gap-1.5">
            {(['cart', 'delivery', 'checkout'] as const).map((s, i) => (
              <div
                key={s}
                className={cn(
                  'h-1.5 rounded-full transition-all duration-300',
                  s === step ? 'w-6 bg-orange-500' : 'w-1.5',
                  ['cart', 'delivery', 'checkout'].indexOf(step) > i
                    ? 'bg-orange-400'
                    : 'bg-gray-200'
                )}
              />
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto">
          {/* Step 1: Cart */}
          {step === 'cart' && (
            <div className="p-4">
              {items.length === 0 ? (
                <div className="text-center py-16">
                  <CartIcon className="w-14 h-14 mx-auto text-gray-300 mb-4" />
                  <p className="text-gray-500 font-medium">Seu carrinho esta vazio</p>
                  <p className="text-gray-400 text-sm mt-1">
                    Adicione itens do cardapio para comecar
                  </p>
                  <button
                    onClick={onClose}
                    className="mt-4 text-orange-500 font-semibold text-sm hover:text-orange-600"
                  >
                    Ver cardapio
                  </button>
                </div>
              ) : (
                <>
                  <div className="space-y-3">
                    {items.map((item) => (
                      <div
                        key={item.cartItemId}
                        className="bg-gray-50 rounded-xl p-3 border border-gray-100"
                      >
                        <div className="flex gap-3">
                          <img
                            src={item.menuItem.image}
                            alt={item.menuItem.name}
                            className="w-16 h-16 rounded-lg object-cover flex-shrink-0"
                          />
                          <div className="flex-1 min-w-0">
                            <div className="flex items-start justify-between gap-2">
                              <h4 className="font-semibold text-sm text-gray-900 truncate">
                                {item.menuItem.name}
                              </h4>
                              <button
                                onClick={() => removeItem(item.cartItemId)}
                                className="text-gray-400 hover:text-red-500 transition-colors flex-shrink-0"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>

                            {/* Addons */}
                            {item.selectedAddons.length > 0 && (
                              <div className="mt-1 space-y-0.5">
                                {item.selectedAddons.map((addon) => (
                                  <p key={addon.id} className="text-[11px] text-gray-500">
                                    + {addon.quantity}x {addon.name}
                                    {addon.price > 0 && ` (${formatPrice(addon.price)})`}
                                  </p>
                                ))}
                              </div>
                            )}

                            {/* Observation */}
                            {item.observation && (
                              <p className="text-[11px] text-gray-400 italic mt-0.5 truncate">
                                Obs: {item.observation}
                              </p>
                            )}

                            <p className="text-orange-600 font-bold text-sm mt-1">
                              {formatPrice(getItemTotal(item))}
                            </p>

                            <div className="flex items-center mt-2 gap-1">
                              <button
                                onClick={() => updateQuantity(item.cartItemId, item.quantity - 1)}
                                className="w-7 h-7 flex items-center justify-center bg-white border border-gray-200 rounded-lg hover:bg-gray-100 transition-colors"
                              >
                                <Minus className="w-3 h-3" />
                              </button>
                              <span className="w-6 text-center text-sm font-bold">{item.quantity}</span>
                              <button
                                onClick={() => updateQuantity(item.cartItemId, item.quantity + 1)}
                                className="w-7 h-7 flex items-center justify-center bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors"
                              >
                                <Plus className="w-3 h-3" />
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  <button
                    onClick={clearCart}
                    className="mt-4 text-xs text-red-400 hover:text-red-500 font-medium flex items-center gap-1 mx-auto"
                  >
                    <Trash2 className="w-3 h-3" />
                    Limpar carrinho
                  </button>
                </>
              )}
            </div>
          )}

          {/* Step 2: Delivery */}
          {step === 'delivery' && (
            <div className="p-4 space-y-4">
              <div className="bg-orange-50 border border-orange-200 rounded-xl p-4">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-orange-500 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-sm font-semibold text-orange-800">Endereco do restaurante</p>
                    <p className="text-xs text-orange-600 mt-0.5">{storeConfig.address}</p>
                    <p className="text-xs text-orange-500 mt-0.5">
                      CEP: {storeConfig.cep.replace(/(\d{5})(\d{3})/, '$1-$2')}
                    </p>
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Informe o CEP de entrega
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={cep}
                    onChange={(e) => {
                      setCep(formatCep(e.target.value));
                      setCepError('');
                    }}
                    placeholder="00000-000"
                    maxLength={9}
                    className="flex-1 px-4 py-3 bg-gray-100 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-orange-500 focus:bg-white transition-all"
                  />
                  <button
                    onClick={handleCepSearch}
                    disabled={loadingCep}
                    className="px-5 py-3 bg-orange-500 hover:bg-orange-600 disabled:bg-orange-300 text-white text-sm font-semibold rounded-xl transition-colors flex items-center gap-2"
                  >
                    {loadingCep ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Buscar'}
                  </button>
                </div>

                {cepError && (
                  <div className="flex items-center gap-1.5 mt-2 text-red-500 text-xs">
                    <AlertCircle className="w-3.5 h-3.5" />
                    {cepError}
                  </div>
                )}
              </div>

              {deliveryInfo && deliveryInfo.address && (
                <div className="bg-green-50 border border-green-200 rounded-xl p-4 space-y-3">
                  <div className="flex items-center gap-2 text-green-700">
                    <CheckCircle2 className="w-5 h-5" />
                    <span className="text-sm font-semibold">Endereco encontrado!</span>
                  </div>

                  <div className="text-sm text-gray-700 space-y-0.5">
                    <p className="font-medium">{deliveryInfo.address.logradouro || 'Logradouro nao informado'}</p>
                    <p>{deliveryInfo.address.bairro}</p>
                    <p>{deliveryInfo.address.localidade} - {deliveryInfo.address.uf}</p>
                  </div>

                  <div className="grid grid-cols-3 gap-2">
                    <div className="bg-white rounded-lg p-2.5 text-center">
                      <DeliveryIcon className="w-4 h-4 mx-auto text-green-600 mb-1" />
                      <p className="text-xs text-gray-500">Frete</p>
                      <p className="text-sm font-bold text-gray-900">
                        {deliveryInfo.fee === 0 ? (
                          <span className="text-green-600">Gratis</span>
                        ) : (
                          formatPrice(deliveryInfo.fee)
                        )}
                      </p>
                    </div>
                    <div className="bg-white rounded-lg p-2.5 text-center">
                      <MapPin className="w-4 h-4 mx-auto text-blue-600 mb-1" />
                      <p className="text-xs text-gray-500">Distancia</p>
                      <p className="text-sm font-bold text-gray-900">~{deliveryInfo.distance}km</p>
                    </div>
                    <div className="bg-white rounded-lg p-2.5 text-center">
                      <Clock className="w-4 h-4 mx-auto text-orange-600 mb-1" />
                      <p className="text-xs text-gray-500">Tempo</p>
                      <p className="text-sm font-bold text-gray-900">{deliveryInfo.estimatedTime}</p>
                    </div>
                  </div>

                  {deliveryInfo.fee === 0 && (
                    <div className="bg-green-100 text-green-700 text-xs font-medium rounded-lg p-2 text-center flex items-center justify-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      Frete gratis! Pedido acima de {formatPrice(storeConfig.freeDeliveryAbove)}
                    </div>
                  )}

                  {/* House number input */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                      Numero da casa / apto
                    </label>
                    <input
                      type="text"
                      value={houseNumber}
                      onChange={(e) => {
                        setHouseNumber(e.target.value);
                        if (deliveryInfo) {
                          setDeliveryInfo({ ...deliveryInfo, houseNumber: e.target.value });
                        }
                      }}
                      placeholder="Ex: 123, Apto 4B, Bloco C"
                      className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all"
                    />
                    {!houseNumber.trim() && (
                      <p className="text-xs text-amber-600 mt-1.5 flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" />
                        Informe o numero para continuar
                      </p>
                    )}
                  </div>
                </div>
              )}

              <div className="border-t border-gray-100 pt-4 space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Subtotal</span>
                  <span className="font-medium">{formatPrice(subtotal)}</span>
                </div>
                {deliveryInfo && (
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Taxa de entrega</span>
                    <span className={cn('font-medium', deliveryInfo.fee === 0 && 'text-green-600')}>
                      {deliveryInfo.fee === 0 ? 'Gratis' : formatPrice(deliveryInfo.fee)}
                    </span>
                  </div>
                )}
                <div className="flex justify-between text-base font-bold pt-2 border-t border-gray-100">
                  <span>Total</span>
                  <span className="text-orange-600">{formatPrice(total)}</span>
                </div>
              </div>
            </div>
          )}

          {/* Step 3: Checkout */}
          {step === 'checkout' && (
            <div className="p-4 space-y-5">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Seu nome</label>
                <input
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Como podemos te chamar?"
                  className="w-full px-4 py-3 bg-gray-100 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-orange-500 focus:bg-white transition-all"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Forma de pagamento</label>
                <div className="grid grid-cols-2 gap-2">
                  {paymentMethods.map((method) => (
                    <button
                      key={method.id}
                      onClick={() => setPaymentMethod(method.id)}
                      className={cn(
                        'flex items-center gap-2.5 p-3 rounded-xl border text-sm font-medium transition-all',
                        paymentMethod === method.id
                          ? 'border-orange-500 bg-orange-50 text-orange-700 ring-1 ring-orange-500'
                          : 'border-gray-200 bg-white text-gray-600 hover:border-gray-300'
                      )}
                    >
                      <method.Icon className="w-5 h-5 flex-shrink-0" />
                      {method.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="bg-gray-50 rounded-xl p-4 space-y-2">
                <h4 className="font-semibold text-sm text-gray-900 mb-2">Resumo do pedido</h4>
                {items.map((item) => (
                  <div key={item.cartItemId} className="text-xs text-gray-600">
                    <div className="flex justify-between">
                      <span>{item.quantity}x {item.menuItem.name}</span>
                      <span className="font-medium">{formatPrice(getItemTotal(item))}</span>
                    </div>
                    {item.selectedAddons.length > 0 && (
                      <div className="ml-3 text-gray-400">
                        {item.selectedAddons.map((a) => (
                          <p key={a.id}>+ {a.quantity}x {a.name}</p>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
                <div className="border-t border-gray-200 pt-2 mt-2">
                  <div className="flex justify-between text-xs">
                    <span className="text-gray-500">Subtotal</span>
                    <span>{formatPrice(subtotal)}</span>
                  </div>
                  {deliveryInfo && (
                    <div className="flex justify-between text-xs">
                      <span className="text-gray-500">Entrega</span>
                      <span className={deliveryInfo.fee === 0 ? 'text-green-600 font-medium' : ''}>
                        {deliveryInfo.fee === 0 ? 'Gratis' : formatPrice(deliveryInfo.fee)}
                      </span>
                    </div>
                  )}
                  <div className="flex justify-between text-sm font-bold mt-1 pt-1 border-t border-gray-200">
                    <span>Total</span>
                    <span className="text-orange-600">{formatPrice(total)}</span>
                  </div>
                </div>
              </div>

              {deliveryInfo?.address && (
                <div className="bg-blue-50 rounded-xl p-3 text-xs text-blue-700">
                  <div className="flex items-start gap-2">
                    <MapPin className="w-3.5 h-3.5 mt-0.5 flex-shrink-0" />
                    <div>
                      <span className="font-semibold">Entregar em:</span>{' '}
                      {deliveryInfo.address.logradouro}, {deliveryInfo.houseNumber} - {deliveryInfo.address.bairro} -{' '}
                      {deliveryInfo.address.localidade}/{deliveryInfo.address.uf}
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Footer actions */}
        <div className="p-4 border-t border-gray-100 bg-white space-y-2">
          {step === 'cart' && items.length > 0 && (
            <>
              {!canProceedToDelivery && (
                <p className="text-xs text-center text-red-500 mb-1">
                  Pedido minimo de {formatPrice(storeConfig.minOrder)} (faltam{' '}
                  {formatPrice(storeConfig.minOrder - subtotal)})
                </p>
              )}
              <button
                onClick={() => setStep('delivery')}
                disabled={!canProceedToDelivery}
                className="w-full py-3.5 bg-orange-500 hover:bg-orange-600 disabled:bg-gray-300 disabled:cursor-not-allowed text-white font-semibold rounded-xl transition-colors flex items-center justify-center gap-2"
              >
                <DeliveryIcon className="w-5 h-5" />
                Calcular entrega
              </button>
            </>
          )}

          {step === 'delivery' && (
            <div className="flex gap-2">
              <button
                onClick={() => setStep('cart')}
                className="flex-1 py-3.5 bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold rounded-xl transition-colors text-sm"
              >
                Voltar
              </button>
              <button
                onClick={() => setStep('checkout')}
                disabled={!canProceedToCheckout}
                className="flex-[2] py-3.5 bg-orange-500 hover:bg-orange-600 disabled:bg-gray-300 disabled:cursor-not-allowed text-white font-semibold rounded-xl transition-colors flex items-center justify-center gap-2 text-sm"
              >
                Continuar
              </button>
            </div>
          )}

          {step === 'checkout' && (
            <div className="flex gap-2">
              <button
                onClick={() => setStep('delivery')}
                className="flex-1 py-3.5 bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold rounded-xl transition-colors text-sm"
              >
                Voltar
              </button>
              <button
                onClick={handleFinishOrder}
                disabled={!canFinish}
                className="flex-[2] py-3.5 bg-green-600 hover:bg-green-700 disabled:bg-gray-300 disabled:cursor-not-allowed text-white font-semibold rounded-xl transition-colors flex items-center justify-center gap-2 text-sm"
              >
                <WhatsAppIcon className="w-5 h-5" />
                Enviar pelo WhatsApp
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
