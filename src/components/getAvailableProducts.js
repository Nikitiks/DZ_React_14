
export default function getAvailableProducts(products, options){

    if(products.length === 0)
        return null;
    
    let productsFiltered = products.filter(p => p.inStock);

    if(options?.minPrice)
        productsFiltered = productsFiltered.filter(p => p.price >= options.minPrice);

    if(options?.sortBy === "price")
        productsFiltered = productsFiltered.sort((a,b) =>   a.price - b.price  );

    if(options?.sortBy === "rating")
        productsFiltered = productsFiltered.sort((a,b) =>   b.rating - a.rating );
    
    return productsFiltered;
}