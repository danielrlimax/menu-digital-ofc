import { MenuItem, Category, StoreConfig, Addon } from './types';

export const storeConfig: StoreConfig = {
  name: 'Sabor & Brasa',
  description: 'Hamburgueres artesanais, pizzas e muito mais!',
  phone: '5519997103303',
  cep: '13484489',
  address: 'Praca da Se, 100 - Se, Sao Paulo - SP',
  openingHours: 'Seg-Dom: 11:00 - 23:00',
  bannerImage: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=1200&h=400&fit=crop',
  minOrder: 20,
  freeDeliveryAbove: 80,
  baseDeliveryFee: 5.0,
  pricePerKm: 1.5,
};

export const categories: Category[] = [
  { id: 'burgers', name: 'Hamburgueres', iconId: 'burger' },
  { id: 'pizzas', name: 'Pizzas', iconId: 'pizza' },
  { id: 'acompanhamentos', name: 'Acompanhamentos', iconId: 'fries' },
  { id: 'bebidas', name: 'Bebidas', iconId: 'drink' },
  { id: 'sobremesas', name: 'Sobremesas', iconId: 'dessert' },
  { id: 'combos', name: 'Combos', iconId: 'combo' },
];

// Reusable addon sets
const burgerAddons: Addon[] = [
  { id: 'extra-burger', name: 'Hamburguer extra', price: 10.00 },
  { id: 'extra-cheese', name: 'Queijo extra', price: 4.00 },
  { id: 'extra-bacon', name: 'Bacon extra', price: 6.00 },
  { id: 'egg', name: 'Ovo frito', price: 3.50 },
  { id: 'cheddar-sauce', name: 'Molho cheddar', price: 3.00 },
  { id: 'onion-rings-add', name: 'Onion rings (4 un)', price: 7.00 },
  { id: 'jalapeño', name: 'Jalapeno', price: 3.00 },
];

const pizzaAddons: Addon[] = [
  { id: 'extra-mozzarella', name: 'Mucarela extra', price: 6.00 },
  { id: 'extra-border', name: 'Borda recheada (catupiry)', price: 8.00 },
  { id: 'extra-border-cheddar', name: 'Borda recheada (cheddar)', price: 8.00 },
  { id: 'extra-pepperoni', name: 'Pepperoni extra', price: 7.00 },
  { id: 'extra-olive', name: 'Azeitona extra', price: 3.00 },
];

const sideAddons: Addon[] = [
  { id: 'cheddar-dip', name: 'Molho cheddar', price: 3.00 },
  { id: 'bbq-dip', name: 'Molho barbecue', price: 2.50 },
  { id: 'ranch-dip', name: 'Molho ranch', price: 2.50 },
  { id: 'garlic-dip', name: 'Molho de alho', price: 2.50 },
  { id: 'upgrade-large', name: 'Porcao grande (+50%)', price: 8.00 },
];

const drinkAddons: Addon[] = [
  { id: 'extra-ice', name: 'Gelo extra', price: 0 },
  { id: 'no-ice', name: 'Sem gelo', price: 0 },
];

const dessertAddons: Addon[] = [
  { id: 'extra-icecream', name: 'Bola de sorvete extra', price: 5.00 },
  { id: 'extra-choco', name: 'Calda de chocolate', price: 3.00 },
  { id: 'extra-doce-leite', name: 'Calda doce de leite', price: 3.00 },
  { id: 'whipped-cream', name: 'Chantilly', price: 2.50 },
];

export const menuItems: MenuItem[] = [
  // Hamburgueres
  {
    id: 'burger-1',
    name: 'Smash Burger Classico',
    description: 'Dois smash de blend bovino 90g, queijo cheddar, cebola caramelizada, picles e molho da casa no pao brioche. Nosso campeao de vendas, com carne prensada na chapa para maximo sabor e crocancia.',
    price: 32.90,
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&h=300&fit=crop',
    category: 'burgers',
    popular: true,
    addons: burgerAddons,
  },
  {
    id: 'burger-2',
    name: 'Burger Bacon Supreme',
    description: 'Blend bovino 180g, bacon crocante, queijo prato, alface, tomate, cebola roxa e maionese artesanal. Um classico irresistivel com camadas generosas de bacon defumado.',
    price: 36.90,
    image: 'https://images.unsplash.com/photo-1553979459-d2229ba7433b?w=400&h=300&fit=crop',
    category: 'burgers',
    popular: true,
    addons: burgerAddons,
  },
  {
    id: 'burger-3',
    name: 'Burger Trufado',
    description: 'Blend bovino 200g, cogumelos salteados, queijo brie derretido, rucula e maionese trufada no pao australiano. Uma experiencia gourmet em cada mordida.',
    price: 42.90,
    image: 'https://images.unsplash.com/photo-1586190848861-99aa4a171e90?w=400&h=300&fit=crop',
    category: 'burgers',
    addons: burgerAddons,
  },
  {
    id: 'burger-4',
    name: 'Chicken Burger',
    description: 'File de frango empanado crocante, queijo mucarela, salada e molho ranch no pao com gergelim. Leve, saboroso e com uma textura incrivel.',
    price: 29.90,
    image: 'https://images.unsplash.com/photo-1606755962773-d324e0a13086?w=400&h=300&fit=crop',
    category: 'burgers',
    addons: burgerAddons,
  },
  {
    id: 'burger-5',
    name: 'Veggie Burger',
    description: 'Hamburguer de grao-de-bico e quinoa, queijo mucarela vegetal, tomate seco, rucula e pesto. Opcao vegetariana cheia de sabor e nutrientes.',
    price: 31.90,
    image: 'https://images.unsplash.com/photo-1520072959219-c595e6cdc07a?w=400&h=300&fit=crop',
    category: 'burgers',
    addons: burgerAddons,
  },

  // Pizzas
  {
    id: 'pizza-1',
    name: 'Pizza Margherita',
    description: 'Molho de tomate San Marzano, mucarela de bufala, manjericao fresco e azeite extra virgem. A autenticidade italiana em cada fatia.',
    price: 45.90,
    image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400&h=300&fit=crop',
    category: 'pizzas',
    popular: true,
    addons: pizzaAddons,
  },
  {
    id: 'pizza-2',
    name: 'Pizza Pepperoni',
    description: 'Molho de tomate, mucarela, pepperoni artesanal e oregano. Sabor intenso com pepperoni levemente apimentado.',
    price: 48.90,
    image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?w=400&h=300&fit=crop',
    category: 'pizzas',
    addons: pizzaAddons,
  },
  {
    id: 'pizza-3',
    name: 'Pizza Quatro Queijos',
    description: 'Mucarela, gorgonzola, parmesao e provolone com molho de tomate. A combinacao perfeita de quatro queijos selecionados.',
    price: 49.90,
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400&h=300&fit=crop',
    category: 'pizzas',
    popular: true,
    addons: pizzaAddons,
  },
  {
    id: 'pizza-4',
    name: 'Pizza Portuguesa',
    description: 'Presunto, ovos, cebola, azeitona, ervilha e mucarela. A pizza portuguesa mais completa da regiao.',
    price: 46.90,
    image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&h=300&fit=crop',
    category: 'pizzas',
    addons: pizzaAddons,
  },

  // Acompanhamentos
  {
    id: 'side-1',
    name: 'Batata Frita Crocante',
    description: 'Porcao generosa de batatas fritas crocantes com sal e temperos especiais. Perfeita para acompanhar qualquer lanche.',
    price: 18.90,
    image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=400&h=300&fit=crop',
    category: 'acompanhamentos',
    popular: true,
    addons: sideAddons,
  },
  {
    id: 'side-2',
    name: 'Onion Rings',
    description: 'Aneis de cebola empanados e fritos, servidos com molho barbecue. Crocantes por fora e macios por dentro.',
    price: 22.90,
    image: 'https://images.unsplash.com/photo-1639024471283-03518883512d?w=400&h=300&fit=crop',
    category: 'acompanhamentos',
    addons: sideAddons,
  },
  {
    id: 'side-3',
    name: 'Nuggets (10 un)',
    description: 'Nuggets crocantes de frango com molhos a sua escolha. Feitos com peito de frango selecionado.',
    price: 24.90,
    image: 'https://images.unsplash.com/photo-1562967914-608f82629710?w=400&h=300&fit=crop',
    category: 'acompanhamentos',
    addons: sideAddons,
  },
  {
    id: 'side-4',
    name: 'Salada Caesar',
    description: 'Alface romana, croutons, parmesao e molho caesar. Fresca e saborosa, ideal para equilibrar a refeicao.',
    price: 19.90,
    image: 'https://images.unsplash.com/photo-1546793665-c74683f339c1?w=400&h=300&fit=crop',
    category: 'acompanhamentos',
    addons: sideAddons,
  },

  // Bebidas
  {
    id: 'drink-1',
    name: 'Refrigerante Lata',
    description: 'Coca-Cola, Guarana ou Sprite (350ml). Gelado e refrescante.',
    price: 7.90,
    image: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?w=400&h=300&fit=crop',
    category: 'bebidas',
    addons: drinkAddons,
  },
  {
    id: 'drink-2',
    name: 'Suco Natural',
    description: 'Suco natural de laranja, limao, maracuja ou abacaxi (500ml). Feito na hora com frutas frescas.',
    price: 12.90,
    image: 'https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?w=400&h=300&fit=crop',
    category: 'bebidas',
    addons: drinkAddons,
  },
  {
    id: 'drink-3',
    name: 'Milkshake',
    description: 'Milkshake cremoso nos sabores chocolate, morango ou baunilha (400ml). Feito com sorvete artesanal.',
    price: 19.90,
    image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=400&h=300&fit=crop',
    category: 'bebidas',
    popular: true,
    addons: drinkAddons,
  },
  {
    id: 'drink-4',
    name: 'Agua Mineral',
    description: 'Agua mineral sem gas ou com gas (500ml).',
    price: 4.90,
    image: 'https://images.unsplash.com/photo-1548839140-29a749e1cf4d?w=400&h=300&fit=crop',
    category: 'bebidas',
    addons: drinkAddons,
  },
  {
    id: 'drink-5',
    name: 'Cerveja Artesanal',
    description: 'IPA, Pilsen ou Weiss (473ml). Produzida localmente com ingredientes selecionados. +18 anos.',
    price: 16.90,
    image: 'https://images.unsplash.com/photo-1535958636474-b021ee887b13?w=400&h=300&fit=crop',
    category: 'bebidas',
    addons: drinkAddons,
  },

  // Sobremesas
  {
    id: 'dessert-1',
    name: 'Brownie com Sorvete',
    description: 'Brownie de chocolate belga com sorvete de creme e calda quente. Combinacao perfeita de quente e frio.',
    price: 22.90,
    image: 'https://images.unsplash.com/photo-1564355808539-22fda35bed7e?w=400&h=300&fit=crop',
    category: 'sobremesas',
    popular: true,
    addons: dessertAddons,
  },
  {
    id: 'dessert-2',
    name: 'Petit Gateau',
    description: 'Bolo de chocolate com interior cremoso, acompanhado de sorvete. Assado na hora para maximo prazer.',
    price: 26.90,
    image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=400&h=300&fit=crop',
    category: 'sobremesas',
    addons: dessertAddons,
  },
  {
    id: 'dessert-3',
    name: 'Churros (3 un)',
    description: 'Churros recheados com doce de leite e cobertura de chocolate. Crocantes e irresistiveis.',
    price: 16.90,
    image: 'https://images.unsplash.com/photo-1624371414361-e670246ae8ec?w=400&h=300&fit=crop',
    category: 'sobremesas',
    addons: dessertAddons,
  },

  // Combos
  {
    id: 'combo-1',
    name: 'Combo Smash',
    description: 'Smash Burger Classico + Batata Frita + Refrigerante Lata. O combo mais pedido da casa com economia.',
    price: 49.90,
    image: 'https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?w=400&h=300&fit=crop',
    category: 'combos',
    popular: true,
    addons: [...burgerAddons, ...sideAddons.filter(a => a.id !== 'upgrade-large')],
  },
  {
    id: 'combo-2',
    name: 'Combo Familia',
    description: '2 Burgers Bacon Supreme + 2 Batatas + 4 Refrigerantes. Perfeito para compartilhar com quem voce ama.',
    price: 109.90,
    image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?w=400&h=300&fit=crop',
    category: 'combos',
    addons: burgerAddons,
  },
  {
    id: 'combo-3',
    name: 'Combo Pizza',
    description: 'Pizza Grande (qualquer sabor) + 2 Refrigerantes Lata. Ideal para uma noite em casal.',
    price: 59.90,
    image: 'https://images.unsplash.com/photo-1590947132387-155cc02f3212?w=400&h=300&fit=crop',
    category: 'combos',
    addons: pizzaAddons,
  },
];
