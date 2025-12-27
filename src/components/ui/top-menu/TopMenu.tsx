'use client';

import Link from "next/link";
import { titleFont } from "@/config/fonts";
import { IoCartOutline, IoSearchOutline } from "react-icons/io5";
import { useCartStore, useUIStore } from "@/store";
import { useSyncExternalStore } from "react";

export const TopMenu = () => {

  const openSideMenu = useUIStore((state) => state.openSideMenu);
  const totalItemInCart = useCartStore((state) => state.getTotalItems());

  // Empieza en false para que SSR y primer render del cliente coincidan
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );

  const cartHref = !mounted
    ? "/cart" // estado neutro en SSR / primer render
    : totalItemInCart === 0
      ? "/empty"
      : "/cart";

  return (
    <nav className="flex px-5 justify-between items-center w-full bg-white">
      <div>
        <Link className="text-black" href="/">
          <span className={`${titleFont.className} text-2xl`}>Teslo </span>
          <span> | Shop</span>
        </Link>
      </div>

      {/* center menu */}
      <div className="hidden sm:flex sm:gap-3 md:gap-5 lg:gap-8">
        <Link
          className="m-2 p-2 rounded-md transition-all hover:bg-gray-100 text-black"
          href="/gender/men"
        >
          Men
        </Link>
        <Link
          className="m-2 p-2 rounded-md transition-all hover:bg-gray-100 text-black"
          href="/gender/women"
        >
          Women
        </Link>
        <Link
          className="m-2 p-2 rounded-md transition-all hover:bg-gray-100 text-black"
          href="/gender/kid"
        >
          Kids
        </Link>
      </div>

      {/* Right menu */}
      <div className="flex items-center gap-4">
        {/* Search */}
        <Link href="/search">
          <IoSearchOutline className="w-6 h-6 text-black" />
        </Link>

        {/* Cart */}
        <Link href={cartHref} className="relative">
          <div className="relative">
            {mounted && totalItemInCart > 0 && (
              <span className="fade-in absolute -top-2 -right-3 bg-blue-500 text-white text-xs rounded-full px-1 font-bold">
                {totalItemInCart}
              </span>
            )}
          </div>

          <IoCartOutline className="w-6 h-6 text-black" />
        </Link>

        {/* Login */}
        <button
          onClick={openSideMenu}
          className="m-2 p-2 rounded-md transition-all hover:bg-gray-100 text-black"
        >
          Menu
        </button>
      </div>
    </nav>
  );
};
