export const revalidate = 10080; // 7 días

import { getProductBySlug } from "@/actions";
import { StockLabel } from "@/components";
import QuantitySelector from "@/components/product/quantity-selector/QuantitySelector";
import SizeSelector from "@/components/product/size-selector/SizeSelector";
import { ProductSlideshow } from "@/components/product/slideshow/ProductSlideshow";
import { titleFont } from "@/config/fonts";
import { initialData } from "@/seed/seed";
import { get } from "http";
import { Metadata, ResolvingMetadata } from "next";
import { notFound } from "next/navigation";
import { AddToCart } from "./ui/AddToCart";

interface RouteParams {
  slug: string;
}

interface Props {
  params: Promise<RouteParams>; // 🔥 Next.js 16 entrega params como Promise
}

export async function generateMetadata(
  { params }: Props,
  parent: ResolvingMetadata
): Promise<Metadata> {
  // read route params
  const slug = params.then((p) => p.slug);

  const product = await getProductBySlug(await slug);

  // const { id } = await params

  // fetch data
  // const product = await fetch(`https://.../${id}`).then((res) => res.json())

  // optionally access and extend (rather than replace) parent metadata
  // const previousImages = (await parent).openGraph?.images || []

  return {
    title: product?.title ?? "Producto no encontrado",
    description: product?.description ?? "No se encontró la descripción del producto.",
    openGraph: {
      title: product?.title ?? "Producto no encontrado",
      description: product?.description ?? "No se encontró la descripción del producto.",
      images: [`/products/${ product?.images[1] }`], // https://.../image.png
    },
  };
}

export default async function ProductBySlugPage({ params }: Props) {
  console.log("🟡 [ProductPage] params raw =>", params);

  const { slug } = await params; // 🔥 aquí lo desenvolvemos
  console.log("🟢 [ProductPage] slug =>", slug);

  const product = await getProductBySlug(slug);

  //const product = initialData.products.find(p => p.slug === slug);

  console.log("🔵 [ProductPage] product encontrado =>", product);

  if (!product) {
    console.log("🔴 [ProductPage] PRODUCT NOT FOUND, mostrando 404");
    return notFound();
  }

  return (
    <>
      <div className="mt-5 mb-20 grid md:grid-cols-3 gap-3">
        {/* Slideshow */}
        <div className="col-span-1 md:col-span-2">
          {/* Desktop Slideshow */}
          <ProductSlideshow
            title={product.title}
            images={product.images}
            className="hidden md:block"
          />
        </div>

        {/* Details */}
        <div className="col-span-1 px-5">
          <StockLabel slug={product.slug} />

          <h1
            className={`${titleFont.className} antialiased font-bold text-xl text-black`}
          >
            {product.title}
          </h1>
          <p className="text-lg mb-5">${product.price}</p>

          <AddToCart  product={product} />
        
          <h3 className="font-bold text-sm">Descripción</h3>
          <p className="font-light">{product.description}</p>
        </div>
      </div>
    </>
  );
}
