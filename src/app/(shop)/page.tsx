export const revalidate = 60;


import { getPaginatedProductsWithImages } from "@/actions";
import { Pagination, ProductGrid, Title } from "@/components";
import { Gender } from "@prisma/client";
import { notFound, redirect } from "next/navigation";

interface Props {
  params: Promise<{
    gender: string;
  }>;
  searchParams: Promise<{
    page?: string;
  }>;
}

export default async function CategoryPage({ params, searchParams }: Props) {
  // Await ambas promises
  const { gender } = await params;
  const { page: pageParam } = await searchParams;
  
  const page = pageParam ? parseInt(pageParam) : 1;

  const { products, currentPage, totalPages } =
    await getPaginatedProductsWithImages({ page, gender: gender as Gender });

  if (products.length === 0) {
    redirect(`/gender/${gender}`);
  }

  const labels: Record<string, string> = {
    men: "para Hombres",
    women: "para Mujeres",
    kid: "para Niños",
    unisex: "para Todos",
  };

const safeGender = labels[gender] ? gender : 'unisex';

console.log(labels[gender]);


  return (
    <div>
      <Title
        title={`Artículos ${labels[safeGender]}`}
        subtitle={`Products for ${safeGender}`}
      />
      <ProductGrid products={products} />
      <Pagination totalPages={totalPages} />
    </div>
  );
}