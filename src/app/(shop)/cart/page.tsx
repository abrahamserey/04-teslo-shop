import { QuantitySelector, Title } from "@/components";
import Link from "next/link";
import Image from "next/image";
import { initialData } from "@/seed/seed";
import { redirect } from "next/navigation";
import { ProductInCart } from "./ui/ProductInCart";
import { OrderSumary } from "./ui/OrderSumary";

const productsInCart = [
  initialData.products[0],
  initialData.products[1],
  initialData.products[2],
];

export default function CartPage() {

//redirect('/empty');

  return (
    <div className="flex justify-center items-center mb-72 px-10 sm:px-0">
      <div className="flex flex-col w-[1000px]">
        <Title title="Shopping Cart" />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-10 flex-col-reverse">
          {/* Carrito */}
          <div className="flex flex-col mt-5">
            <span className="text-xl">Agregar más items</span>
            <Link href="/" className="underline mb-5">
              Continúa comprando
            </Link>

            {/* Item */}
            <ProductInCart />
            
          </div>
          {/* Resumen de la orden */}
          <div className="bg-whiter rounded-xl shadow-xl p-7 ">
            <h2 className="text-2xl font-semibold mb-5">Order Summary</h2>
            <OrderSumary />

            <div className="mt-5 mb-2 w-full">
              <Link
                href="/checkout/address"
                className="w-fullbtn btn-primary text-center py-3 rounded-lg block text-white font-semibold"
              >
                Checkout
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
