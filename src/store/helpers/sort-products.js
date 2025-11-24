export const sortsProducts = (products, sortBy) => {
    const sorted = [...products];

    switch (sortBy) {
        case 'price_asc':
            return sorted.sort((a,b) => a.price - b.price);

        case 'price_desc':
            return sorted.sort((a,b) => b.price - a.price);

        case 'name_asc':
            return sorted.sort((a,b) => a.title.localeCompare(b.title));

        case 'name_desc':
            return sorted.sort((a,b) => b.title.localeCompare(a.title));

        case "default":
            default:
                return sorted;
    }
}