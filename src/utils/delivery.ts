import { AddressInfo, DeliveryInfo } from '../types';
import { storeConfig } from '../data';

// Fetch address info from ViaCEP API
export async function fetchAddressByCep(cep: string): Promise<AddressInfo | null> {
  const cleanCep = cep.replace(/\D/g, '');
  if (cleanCep.length !== 8) return null;

  try {
    const response = await fetch(`https://viacep.com.br/ws/${cleanCep}/json/`);
    const data = await response.json();
    if (data.erro) return null;
    return {
      cep: data.cep,
      logradouro: data.logradouro,
      bairro: data.bairro,
      localidade: data.localidade,
      uf: data.uf,
    };
  } catch {
    return null;
  }
}

// Simple distance calculation based on CEP difference
// This simulates a distance calculation like iFood does
// In a real app, you'd use Google Maps API or similar
function estimateDistance(storeCep: string, clientCep: string): number {
  const storeNum = parseInt(storeCep.replace(/\D/g, ''));
  const clientNum = parseInt(clientCep.replace(/\D/g, ''));
  
  // Get the first 5 digits (main region)
  const storeRegion = Math.floor(storeNum / 1000);
  const clientRegion = Math.floor(clientNum / 1000);
  
  // Same region (first 5 digits) = close proximity
  const regionDiff = Math.abs(storeRegion - clientRegion);
  
  // Simulate distance in km based on region difference
  if (regionDiff === 0) return 1; // Same sub-region: ~1km
  if (regionDiff <= 5) return 2 + regionDiff * 0.5;
  if (regionDiff <= 20) return 4 + regionDiff * 0.3;
  if (regionDiff <= 100) return 8 + regionDiff * 0.15;
  if (regionDiff <= 500) return 15 + regionDiff * 0.05;
  return 30 + regionDiff * 0.01; // Very far
}

// Calculate delivery fee based on distance (iFood style)
export function calculateDeliveryFee(storeCep: string, clientCep: string): DeliveryInfo {
  const distance = estimateDistance(storeCep, clientCep);
  
  let fee: number;
  let estimatedTime: string;
  
  if (distance <= 2) {
    fee = storeConfig.baseDeliveryFee;
    estimatedTime = '20-30 min';
  } else if (distance <= 5) {
    fee = storeConfig.baseDeliveryFee + (distance - 2) * storeConfig.pricePerKm;
    estimatedTime = '30-45 min';
  } else if (distance <= 10) {
    fee = storeConfig.baseDeliveryFee + (distance - 2) * storeConfig.pricePerKm * 1.2;
    estimatedTime = '40-55 min';
  } else if (distance <= 20) {
    fee = storeConfig.baseDeliveryFee + (distance - 2) * storeConfig.pricePerKm * 1.5;
    estimatedTime = '50-70 min';
  } else {
    fee = storeConfig.baseDeliveryFee + distance * storeConfig.pricePerKm * 2;
    estimatedTime = '60-90 min';
  }
  
  // Round to 2 decimal places
  fee = Math.round(fee * 100) / 100;
  
  return {
    address: null,
    fee,
    distance: Math.round(distance * 10) / 10,
    estimatedTime,
    houseNumber: '',
  };
}

// Format CEP as 00000-000
export function formatCep(value: string): string {
  const nums = value.replace(/\D/g, '').slice(0, 8);
  if (nums.length > 5) {
    return `${nums.slice(0, 5)}-${nums.slice(5)}`;
  }
  return nums;
}

// Format price to BRL
export function formatPrice(value: number): string {
  return value.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  });
}
