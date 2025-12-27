export const revalidate = 60;

import { getPaginatedProductsWithImages } from "@/actions";
import { Pagination, ProductGrid, Title } from "@/components";
import { Gender } from "@prisma/client";
import { notFound, redirect } from "next/navigation";

interface Props {
  params: {
    gender: string;
  };
  searchParams: {
    page?: string;
  };
}

export default async function CategoryPage({ params, searchParams }: Props) {
  const { gender } = await params;
  const searchParamsResolved = await searchParams;
  
  console.log('🔍 searchParams:', searchParamsResolved);
  console.log('📄 page param:', searchParamsResolved.page);
  
  const page = searchParamsResolved.page ? parseInt(searchParamsResolved.page) : 1;
  
  console.log('📊 Requesting page:', page, 'for gender:', gender);

  const { products, currentPage, totalPages } =
    await getPaginatedProductsWithImages({ page, gender: gender as Gender });

  console.log('✅ Received:', { currentPage, totalPages, productsCount: products.length });

  if (products.length === 0) {
    redirect(`/gender/${gender}`);
  }

  const labels: Record<string, string> = {
    men: "para Hombres",
    women: "para Mujeres",
    kid: "para Niños",
    unisex: "para Todos",
  };

  return (
    <div>
      <Title
        title={`Artículos ${labels[gender]}`}
        subtitle={`Products for ${gender}`}
      />
      <ProductGrid products={products} />
      <Pagination totalPages={totalPages} />
    </div>
  );
}