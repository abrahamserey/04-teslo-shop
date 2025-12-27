import { prisma } from "../lib/prisma.js";
import { initialData } from "./seed.js";

async function main() {
    console.log('Seeding database...');

    await Promise.all([
       await prisma.productImage.deleteMany(),
       await prisma.product.deleteMany(),
       await prisma.category.deleteMany(),
    ]);

    // Seed Categories
//    await prisma.category.create({
//         data: { name: 'shirts' }
//     })

    const {categories, products} = initialData;

    const categoriesData = categories.map( name => ({ name }));

    console.log({categoriesData});

    await prisma.category.createMany({
        data: categoriesData
    });

    const categoriesDB = await prisma.category.findMany();

    console.log({categoriesDB});

    const categoriesMap = categoriesDB.reduce( (map, category) => {

        map [category.name.toLocaleLowerCase()] = category.id;

        return map;
     },{} as Record<string,string>);

     console.log({categoriesMap});

     //const { images, type, ...product1} = products[0];

        // await prisma.product.create({
        //     data: {
        //         ...product1,
        //         categoryId: categoriesMap ['shirts'],
        //     }
        // });


        products.forEach( async(product) => {
            const { type, images, ...rest } = product;
            
            const dbProduct = await prisma.product.create({
                data: {
                    ...rest,
                    categoryId: categoriesMap[type],
                }
            });

            //Images

            const imageData = images.map( image => ({
                url: image,
                productId: dbProduct.id,
            }));

            await prisma.productImage.createMany({
                data: imageData
            });

        });

    console.log('Database seeded successfully.');
}

(async () => {
    
        await main();
    
})();