"use client";

import React, { use, useState } from "react";

import { QuantitySelector, SizeSelector } from "@/components";
import { CartProduct, Product, Size } from "@/interfaces";
import { useCartStore } from "@/store";

interface Props {
  product: Product; // You can add props if needed
}

export const AddToCart = ({ product }: Props) => {
  const addProductToCart = useCartStore((state) => state.addProductTocart);

  const [size, setSize] = React.useState<Size | undefined>(undefined);
  const [quantity, setQuantity] = React.useState<number>(1);

  const [posted, setPosted] = useState(false);

  const addToCard = () => {
    setPosted(true);

    if (!size) return;

    console.log({ size, quantity, product });

const cartProduct: CartProduct = {
      id: product.id,
      slug: product.slug,
      title: product.title,
      price: product.price,
      quantity: quantity,
      size: size,
      image: product.images[0],
    };

addProductToCart(cartProduct); 
setPosted(false)
setQuantity(1);
setSize(undefined);


};

  return (
    <>
      {posted && !size && (
        <span className="text-red-500 font-light text-sm fade-in">
          Debe seleccionar una talla
        </span>
      )}

      <SizeSelector
        selectedSize={size}
        availableSizes={product.sizes}
        onSizeChanged={setSize}
      />

      <QuantitySelector quantity={quantity} onQuantityChanged={setQuantity} />

      <button onClick={addToCard} className="btn-primary text-sm my-5 ">
        Agregar al carrito
      </button>
    </>
  );
};
