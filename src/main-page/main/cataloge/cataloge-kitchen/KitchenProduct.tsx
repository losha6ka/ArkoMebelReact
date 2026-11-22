import { FC, useEffect, useState } from "react";
import { KitchenProductAside } from "./KitchenProductAside";
import ProductCard from "../../PopProductHOC";

interface KitchenProductProps { kitchen: any }

export const KitchenProduct: FC<KitchenProductProps> = ({ kitchen }) => {
    const [filtered, setFiltered] = useState([]);
    const [allColors, setAllColors] = useState<string[]>([]);
    const [allStyles, setAllStyles] = useState<string[]>([]);
    const [allMaterial, setAllMaterial] = useState<string[]>([]);
    const [sortOrder, setSortOrder] = useState<"popular" | "dearer" | "cheaper">("popular");
    const [priceFilter, setPriceFilter] = useState<{ min: number; max: number }>({ min: 0, max: Infinity });
    const [filterColor, setFilterColor] = useState<string[]>([]);
    const [filterStyle, setFilterStyle] = useState<string[]>([]);
    const [filterMaterial, setFilterMaterial] = useState<string[]>([]);
    const [currentPage, setCurrentPage] = useState<number>(1);
    const [activeAsideFilter, setActiveAsideFilter] = useState<boolean>(false)
    const totalPages = Math.ceil(filtered.length / 6);

    // useEffect(() => {
    //     if (!kitchen) return;

    //     const uniqueColors = new Set<string>();
    //     const uniqueStyle = new Set<string>();
    //     const uniqueMaterial = new Set<string>();

    //     kitchen.forEach((item: any) => {
    //         const colors = item.product?.filter?.color || [];
    //         const styles = item.product?.filter?.style || [];
    //         const materials = item.product?.filter?.material || [];


    //         colors.forEach((color: string) => uniqueColors.add(color));
    //         styles.forEach((style: string) => uniqueStyle.add(style));
    //         materials.forEach((material: string) => uniqueMaterial.add(material));
    //     });
    //     console.log("colors", uniqueColors)
    //     console.log("styles", uniqueStyle)
    //     console.log("materials", uniqueMaterial)
    //     setAllColors(Array.from(uniqueColors));
    //     setAllStyles(Array.from(uniqueStyle));
    //     setAllMaterial(Array.from(uniqueMaterial));

    // }, [kitchen]);
    useEffect(() => {
        if (!kitchen) return;

        const uniqueColors = new Set<string>();
        const uniqueStyle = new Set<string>();
        const uniqueMaterial = new Set<string>();

        kitchen.forEach((item: any) => {

            // COLOR
            const colors = item.product?.colorFilter || [];

            // STYLE
            const styles = item.styles || [];

            // MATERIAL
            const materials = item.materials || [];

            colors.forEach((color: string) => uniqueColors.add(color));
            styles.forEach((style: string) => uniqueStyle.add(style));
            materials.forEach((material: string) => uniqueMaterial.add(material));
        });

        setAllColors(Array.from(uniqueColors));
        setAllStyles(Array.from(uniqueStyle));
        setAllMaterial(Array.from(uniqueMaterial));

    }, [kitchen]);

    useEffect(() => {
        applyFilters({
            minPrice: priceFilter.min,
            maxPrice: priceFilter.max,
            sort: sortOrder
        });
    }, [sortOrder, priceFilter, sortOrder]);

    const applyFilters = ({
        minPrice = priceFilter.min,
        maxPrice = priceFilter.max,
        sort = sortOrder,
        color = filterColor,
        style = filterStyle,
        material = filterMaterial
    }: {
        minPrice?: number;
        maxPrice?: number;
        sort?: "popular" | "dearer" | "cheaper";
        color?: string[];
        style?: string[];
        material?: string[];
    }) => {

        let result: any = [...kitchen];

        // ФИЛЬТРАЦИЯ ПО ЦЕНЕ
        result = result.filter((product: any) => {
            const price = Number(
                String(product.price).replace(/[^\d.,]/g, "").replace(",", ".")
            );

            return price >= minPrice && price <= maxPrice;
        });

        // ФИЛЬТРАЦИЯ ПО ЦВЕТУ
        if (color.length > 0) {
            result = result.filter((item: any) => {
                const colors = item.product?.filter?.color || [];

                return colors.some((value: string) => color.includes(value));
            });
        }

        // ФИЛЬТРАЦИЯ ПО СТИЛЮ
        if (style.length > 0) {
            result = result.filter((item: any) => {
                const styles =
                    item.product?.filter?.style ||
                    item.styles ||
                    [];

                return styles.some((value: string) => style.includes(value));
            });
        }

        // ФИЛЬТРАЦИЯ ПО МАТЕРИАЛУ
        if (material.length > 0) {
            result = result.filter((item: any) => {
                const materials =
                    item.product?.filter?.material ||
                    item.materials ||
                    [];

                return materials.some((value: string) => material.includes(value));
            });
        }

        // СОРТИРОВКА
        if (sort === "cheaper") {
            result.sort((a: any, b: any) => Number(a.price) - Number(b.price));
        } else if (sort === "dearer") {
            result.sort((a: any, b: any) => Number(b.price) - Number(a.price));
        } else if (sort === "popular") {
            result.sort((a: any, b: any) =>
                Number(b.tag === "popular") - Number(a.tag === "popular")
            );
        }

        setFiltered(result);
    };

    const handlePageChange = (newPage: number) => {
        setCurrentPage(newPage);
    };
    const getProductsForCurrentPage = () => {
        const startIndex = (currentPage - 1) * 6;
        return filtered.slice(startIndex, startIndex + 6);
    };
    const onFilterChange = ({ minPrice, maxPrice }: { minPrice: number; maxPrice: number }) => {
        setPriceFilter({ min: minPrice, max: maxPrice });
        applyFilters({ minPrice, maxPrice, sort: sortOrder });
    };
    const changeSorting = (order: "popular" | "dearer" | "cheaper") => {
        setSortOrder(order);
        applyFilters({ minPrice: priceFilter.min, maxPrice: priceFilter.max, sort: order });
    };

    return <section className="main-kitchen kitchen product">
        <div className="product__container kitchen__container">
            <KitchenProductAside
                allColors={allColors}
                allStyles={allStyles}
                allMaterial={allMaterial}
                filterColor={filterColor}
                filterStyle={filterStyle}
                filterMaterial={filterMaterial}
                applyFilters={applyFilters}
                onFilterChange={onFilterChange}
                setFilterMaterial={setFilterMaterial}
                setFilterColor={setFilterColor}
                setFilterStyle={setFilterStyle}
                activeAsideFilter={activeAsideFilter}
                setActiveAsideFilter={setActiveAsideFilter}
            />
            <div className="kitchen__content">
                <div className="kitchen__filters product__filters">
                    <h4 className="kitchen__nav-title">Сортировать:</h4>
                    <button className="kitchen__tablinks-filter" onClick={() => changeSorting("popular")}>
                        Популярность
                    </button>
                    <button className="kitchen__tablinks-filter" onClick={() => changeSorting("dearer")}>
                        Дороже
                    </button>
                    <button className="kitchen__tablinks-filter" onClick={() => changeSorting("cheaper")}>
                        Дешевле
                    </button>
                    <button className="kitchen__tablinks-filter" onClick={() => changeSorting("popular")}>
                    </button>
                </div>
                <button className="kitchen__aside-btn" onClick={() => setActiveAsideFilter(true)}>ФИЛЬТР</button>
                <div className="kitchen__items product__items">
                    {getProductsForCurrentPage().length === 0 ? <div className="kitchen__subtitle">Нет товаров по данному запросу</div>
                        : getProductsForCurrentPage()?.map((kitch: any) => (
                            <ProductCard
                                key={kitch.id}
                                id={kitch.id}
                                name={kitch.name}
                                price={kitch.price}
                                oldPrice={kitch.oldPrice}
                                product={kitch.product}
                                previewImage={kitch.image}
                                maxStroke={1}
                            />
                        ))}
                </div>
                <div className="kitchen__navigation">
                    {Array.from({ length: totalPages }, (_, i) => i + 1).map((page: number) => (
                        <button
                            key={page}
                            onClick={() => handlePageChange(page)}
                            className={page === currentPage ? "kitchen__tablinks active" : "kitchen__tablinks"}>
                            {page}
                        </button>
                    ))}
                </div>
            </div>
        </div>
    </section>
}