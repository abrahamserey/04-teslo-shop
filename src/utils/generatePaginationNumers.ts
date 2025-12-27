
export const generatePaginationNumebers = (currentPage: number, totalPages: number) => {
    //si el numero total de páginas es 7 o menos
    //vamos a mostrar todas las páginas sin puntos suspensivos
    if (totalPages <= 7) {
        return Array.from({ length: totalPages }, (_, i) => i + 1);
    }

    // Si la página actual está entre las primeras 3 páginas
    //mostrar las primeras 3, puntos suspensivos y la últimas 2 paginas
    if (currentPage <= 3) {
        return
         [1, 2, 3, '...', totalPages - 1, totalPages];
    }
    // Si la página actual está entre las últimas 3 páginas
    //mostrar las primeras 2, puntos suspensivos y las últimas 3 páginas
    if (currentPage >= totalPages - 2) {
        return
         [1, 2, '...', totalPages - 2, totalPages - 1, totalPages];
    }

    // Si la página actual está en el medio
    //mostrar la primera página, puntos suspensivos, la página actual -1, la página actual y vecinos
    return
     [1, '...', currentPage - 1, currentPage, currentPage + 1, '...', totalPages];  

    
        
}