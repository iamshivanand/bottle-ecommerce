import { create } from 'zustand';

interface DesignState {
  baseColor: string;
  textureUrl: string | null;
  templateId: string | null;
  setBaseColor: (color: string) => void;
  setTextureUrl: (url: string | null) => void;
  setTemplateId: (id: string | null) => void;
}

export const useDesignStore = create<DesignState>((set) => ({
  baseColor: '#ffffff',
  textureUrl: null,
  templateId: null,
  setBaseColor: (color) => set({ baseColor: color }),
  setTextureUrl: (url) => set({ textureUrl: url }),
  setTemplateId: (id) => set({ templateId: id }),
}));

interface CartState {
  items: Array<{ productId: string; designId: string; quantity: number }>;
  addItem: (item: { productId: string; designId: string; quantity: number }) => void;
  removeItem: (productId: string) => void;
  clearCart: () => void;
}

export const useCartStore = create<CartState>((set) => ({
  items: [],
  addItem: (item) => set((state) => ({ items: [...state.items, item] })),
  removeItem: (productId) => set((state) => ({ items: state.items.filter(i => i.productId !== productId) })),
  clearCart: () => set({ items: [] }),
}));
