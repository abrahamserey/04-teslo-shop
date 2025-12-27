import { prisma } from "@/lib/prisma";
//import { sleep } from "@/utils/sleep";

export const getStockBySlug = async (slug: string): Promise<number> =>     {

try
    {   
      //  sleep(seconds?: number): Promise<unknown>
//sleep(3); // Simulate network delay of 1 second

    const stock = await prisma.product.findFirst({
        where: {
            slug: slug,
        },
        select: {
            inStock: true,
        },
    });

    return stock?.inStock ?? 0;

} catch (error) {
    console.error("Error fetching stock by slug:", error);
    throw new Error("Failed to fetch stock");   
}
};