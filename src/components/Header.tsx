import { Clock, MapPin, Star } from 'lucide-react';
import { storeConfig } from '../data';
import { FlameIcon } from './Icons';
import { formatPrice } from '../utils/delivery';

export function Header() {
  return (
    <header className="relative">
      <div className="relative h-52 md:h-64 overflow-hidden">
        <img
          src={storeConfig.bannerImage}
          alt={storeConfig.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
      </div>

      <div className="relative -mt-20 px-4 pb-4 max-w-3xl mx-auto">
        <div className="bg-white rounded-2xl shadow-xl p-5">
          <div className="flex items-start gap-4">
            <div className="w-16 h-16 md:w-20 md:h-20 rounded-2xl bg-gradient-to-br from-orange-500 to-red-600 flex items-center justify-center shadow-lg flex-shrink-0">
              <FlameIcon className="w-9 h-9 md:w-11 md:h-11 text-white" />
            </div>

            <div className="flex-1 min-w-0">
              <h1 className="text-xl md:text-2xl font-bold text-gray-900 truncate">
                {storeConfig.name}
              </h1>
              <p className="text-sm text-gray-500 mt-0.5">{storeConfig.description}</p>

              <div className="flex flex-wrap items-center gap-3 mt-2 text-xs text-gray-600">
                <span className="flex items-center gap-1">
                  <Star className="w-3.5 h-3.5 text-yellow-500 fill-yellow-500" />
                  <span className="font-semibold text-gray-900">4.8</span>
                  <span>(324)</span>
                </span>
                <span className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-green-600" />
                  <span className="text-green-700 font-medium">Aberto</span>
                </span>
                <span className="flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-gray-400" />
                  <span className="truncate">{storeConfig.address}</span>
                </span>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-2 mt-4">
            <span className="inline-flex items-center gap-1.5 bg-green-50 text-green-700 text-xs font-medium px-2.5 py-1 rounded-full border border-green-200">
              <Clock className="w-3 h-3" />
              {storeConfig.openingHours}
            </span>
            <span className="inline-flex items-center gap-1.5 bg-orange-50 text-orange-700 text-xs font-medium px-2.5 py-1 rounded-full border border-orange-200">
              <MapPin className="w-3 h-3" />
              Pedido min. {formatPrice(storeConfig.minOrder)}
            </span>
            <span className="inline-flex items-center gap-1.5 bg-blue-50 text-blue-700 text-xs font-medium px-2.5 py-1 rounded-full border border-blue-200">
              <Star className="w-3 h-3" />
              Frete gratis acima de {formatPrice(storeConfig.freeDeliveryAbove)}
            </span>
          </div>
        </div>
      </div>
    </header>
  );
}
