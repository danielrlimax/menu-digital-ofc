export interface Addon {
  id: string;
  name: string;
  price: number;
}

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  popular?: boolean;
  addons?: Addon[];
}

export interface Category {
  id: string;
  name: string;
  iconId: string;
}

export interface SelectedAddon extends Addon {
  quantity: number;
}

export interface CartItem {
  cartItemId: string;
  menuItem: MenuItem;
  quantity: number;
  observation: string;
  selectedAddons: SelectedAddon[];
}

export interface StoreConfig {
  name: string;
  description: string;
  phone: string;
  cep: string;
  address: string;
  openingHours: string;
  bannerImage: string;
  minOrder: number;
  freeDeliveryAbove: number;
  baseDeliveryFee: number;
  pricePerKm: number;
}

export interface AddressInfo {
  cep: string;
  logradouro: string;
  bairro: string;
  localidade: string;
  uf: string;
}

export interface DeliveryInfo {
  address: AddressInfo | null;
  fee: number;
  distance: number;
  estimatedTime: string;
  houseNumber: string;
}
