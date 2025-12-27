"use client";

import { useCartStore } from "@/store";
import { currencyFormat } from "@/utils";
import { useEffect, useMemo, useState } from "react";

export const OrderSumary = () => {
  const [loaded, setLoaded] = useState(true);

  const cart = useCartStore((state) => state.cart);

  const { itemsInCart, subTotal, tax, total } = useMemo(() => {
    const itemsInCart = cart.reduce((acc, item) => acc + item.quantity, 0);
    const subTotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
    const tax = subTotal * 0.15;
    const total = subTotal + tax;

    return { itemsInCart, subTotal, tax, total };
  }, [cart]);

  if (!loaded) return <p>Loading...</p>;

  return (
    <>
      <div className="flex justify-between mb-3">
        <span>Subtotal</span>
        <span>
          {itemsInCart === 1 ? "1 artículo" : `${itemsInCart} artículos`}
        </span>
      </div>

      <div className="flex justify-between mb-3">
        <span>Subtotal</span>
        <span>{currencyFormat(subTotal)}</span>
      </div>

      <div className="flex justify-between mb-3">
        <span>Tax (15%)</span>
        <span>{currencyFormat(tax)}</span>
      </div>

      <div className="flex justify-between font-bold text-lg mt-5">
        <span>Total</span>
        <span>{currencyFormat(total)}</span>
      </div>
    </>
  );
};
