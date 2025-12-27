'use client'


import { getProductBySlug } from "@/actions";
import {titleFont} from "@/config/fonts";
import { useEffect, useState } from "react";

interface Props {
    slug: string;
}


export const StockLabel = ({slug }: Props) => {

    const [stock, setStock] = useState(0);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const getStock = async () => {
            const product = await getProductBySlug(slug);
            setStock(product?.inStock ?? 0);
            setIsLoading(false);
        };
        
        void getStock();
    }, [slug]);


  return (
    <>
    {
        isLoading ? (
            <h5 className={`${titleFont.className} antialiased font-light text-gray-500 text-sm`}>
              Cargando stock...  
            </h5>
        ) : (
         <h5 className={`${titleFont.className} antialiased font-light text-blue-500 text-sm`}>
          Stock: {stock}  
        </h5>

        )
    }   
    </>
  )
}

export default StockLabel
