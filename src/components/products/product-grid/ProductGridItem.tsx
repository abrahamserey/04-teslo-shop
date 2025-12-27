'use client'

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

import { Product } from "@/interfaces";

interface Props {
  product: Product;
}

export const ProductGridItem = ({ product }: Props) => {

  const [displayImage, setDisplayImage] = useState(product.images[0]); 

  const hasHoverImage = product.images.length > 1;

  return (
    <div className="rounded-md overflow-hidden fade-in">
      <Link href={`/product/${product.slug}`} className="text-black">
        <Image
          src={`/products/${displayImage}`}   // 👈 ahora usa el estado
          alt={product.title}
          className="w-full object-cover"
          width={500}
          height={500}
          onMouseEnter={() => {
            if (hasHoverImage) setDisplayImage(product.images[1]);
          }}
          onMouseLeave={() => setDisplayImage(product.images[0])}
        />
      </Link>
      
      <div className="py-4 flex flex-fol">
        <Link href={`/product/${product.slug}`} className="text-black hover:text-blue-700">
          {product.title}
        </Link>
      </div>

      <div>
        <p className="font-bold text-black">${product.price}</p>
      </div>
    </div>
  );
};
