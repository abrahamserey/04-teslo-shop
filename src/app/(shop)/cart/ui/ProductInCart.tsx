'use client';

import { QuantitySelector } from '@/components';
import { useCartStore } from '@/store'
import Image from 'next/image';
import Link from 'next/link';


import { useEffect, useState } from 'react'






export const ProductInCart = () => {

    const updateProductQuantity = useCartStore((state) => state.updateProductQuantity); 
    const removeProductFromCart = useCartStore((state) => state.removeProductFromCart);

    
    const [loaded, setLoaded] = useState(false);
    const productsInCart = useCartStore((state) => state.cart);

    useEffect(() => {
        setLoaded(true);
    }, []);

    if (!loaded) {
        return <p>Loading...</p>;
    } 
  return (

    <>
      {productsInCart.map((product) => (
              <div key={`${product.slug}-${product.size}`} className="flex mt-5">
                <Image
                  src={`/products/${product.image}`}
                  width={150}
                  height={150}
                  alt={product.title}
                  className="mr-5 rounded"
                />{" "}
                <div>
                    <Link href={`/product/${product.slug}`} className="font-semibold cursor-pointer hover:underline">
                    {product.size} - {product.title}</Link>
                  <p className="text-gray-600">${product.price}</p>
                  <QuantitySelector quantity={product.quantity} 
                  onQuantityChanged={quantity => updateProductQuantity(product, quantity)}
                  />
                  <button className="underline mt-3 cursor-pointer hover:underline-offset-2" onClick={ () => removeProductFromCart(product)}>Remover</button>
                </div>
              </div>
            ))}
    </>
  )
}

