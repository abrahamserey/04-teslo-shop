import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { CartProduct } from "@/interfaces";

interface State {
  cart: CartProduct[];
  
  getTotalItems: () => number;

  getSumaryInformation: () => {
    subtTotal: number;
    tax: number;
    total: number;
    itemsInCart: number;
  };
  
  addProductTocart: (product: CartProduct) => void;

  updateProductQuantity: (product:CartProduct, quantity: number) => void;

  removeProductFromCart: (product:CartProduct) => void;



}

export const useCartStore = create<State>()(
  persist(
    (set, get) => ({
      cart: [],

        getTotalItems: () => {
        const { cart } = get();
        return cart.reduce((total, item) => total + item.quantity, 0);
        
        },

      getSumaryInformation: () => {
        const { cart } = get();

        const subtTotal = cart.reduce(
          (subtTotal, product) => (product.quantity * product.price ) + subtTotal, 0);


        const taxRate = 0.15; // 15% tax
        const tax = subtTotal * taxRate;
        const total = subtTotal + tax;

        const itemsInCart = cart.reduce(
          (total, item) => total + item.quantity,
           0);

        return {
          subtTotal,
          tax,
          total,
          itemsInCart
        };  


      },

      addProductTocart: (product: CartProduct) => {
        const { cart } = get();

        const productInCart = cart.some(
          (item) => item.id === product.id && item.size === product.size
        );

        if (!productInCart) {
          set({ cart: [...cart, product] });
          return;
        }

        const updatedCartProducts = cart.map((item) => {
          if (item.id === product.id && item.size === product.size) {
            return {
              ...item,
              quantity: item.quantity + product.quantity,
            };
          }
          return item;
        });

        set({ cart: updatedCartProducts });
      },
      updateProductQuantity: (product: CartProduct, quantity: number) => {

        console.log('Updating product quantity in store:', product, quantity);

        
        const { cart } = get();

        const updatedCartProducts = cart.map((item) => {
          if (item.id === product.id && item.size === product.size) {
            return {
              ...item,
              quantity: quantity,
            };
          }
          return item;
        });

        set({ cart: updatedCartProducts });
      },

      removeProductFromCart: (product: CartProduct) => {
        const { cart } = get();

        const updatedCartProducts = cart.filter(
          (item) => item.id !== product.id || item.size !== product.size
        );

        set({ cart: updatedCartProducts });
      }

    }),
    {
      name: "shopping-cart",
    }
  )
);
