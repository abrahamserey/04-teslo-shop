import { QuantitySelector, Title } from "@/components";
import Link from "next/link";
import Image from "next/image";
import { initialData } from "@/seed/seed";
import { IoCardOutline } from "react-icons/io5";
import clsx from "clsx";

const productsInCart = [
  initialData.products[0],
  initialData.products[1],
  initialData.products[2],
];

interface Props {
  params: { id: string };
}

export default function OrderPage({params}:Props) {

const { id } = params;

  return (
    <div className="flex justify-center items-center mb-72 px-10 sm:px-0">
      <div className="flex flex-col w-[1000px]">
        <Title title={`Orden #${ id }`} />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-10">

          {/* Carrito */}
          <div className="flex flex-col mt-5">
            
            <div className={
              clsx(
                "flex intems-center rounded-lg py-2 px-3.5 text-xs font-blod text-white mb-5",
                {
                  "bg-red-500": false,
                  "bg-green-500": true,
                }
              )
            }>
              <IoCardOutline size={30}/>
              <span className="mx-2">Pago confirmado</span>
            </div>

            {/* Item */}
            {productsInCart.map((product) => (
              <div key={product.slug} className="flex mt-5">
                <Image
                  src={`/products/${product.images[0]}`}
                  width={150}
                  height={150}
                  alt={product.title}
                  className="mr-5 rounded"
                />{" "}
                <div>
                  <p className="font-semibold">{product.title}</p>
                  <p className="text-gray-600">${product.price}</p>
                  <QuantitySelector quantity={3} />
                </div>
              </div>
            ))}
          </div>
          {/* Resumen de la orden */}
          <div className="bg-whiter rounded-xl shadow-xl p-7 ">
            <h2 className="text-2xl mb-2">Dirección de entrega</h2>
            <div className="mb-10">
            <p className="font-medium text-xl">Abraham Serey</p>
            <p>123 Main St, Apt 4B</p>
            <p>New York, NY 10001</p>
            <p>United States</p>
            <p>+1 234 567 8901</p>
            </div>
<hr className="my-5 text-gray-300" />
            <h2 className="text-2xl font-semibold mb-5">Order Summary</h2>
            <div className="flex justify-between mb-3">
              <span>Subtotal</span>
              <span>$150.00</span>
            </div>
            <div className="flex justify-between mb-3">
              <span>Tax (10%)</span>
              <span>$15.00</span>
            </div>
            <div className="flex justify-between font-bold text-lg mt-5">
              <span>Total</span>
              <span>$165.00</span>
            </div>

            <div className="mt-5 mb-2 w-full">
              
            <div className={
              clsx(
                "flex intems-center rounded-lg py-2 px-3.5 text-xs font-blod text-white mb-5",
                {
                  "bg-red-500": false,
                  "bg-green-500": true,
                }
              )
            }>
              <IoCardOutline size={30}/>
              <span className="mx-2">Pago confirmado</span>
            </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
