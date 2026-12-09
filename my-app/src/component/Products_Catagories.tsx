import { useEffect, useRef, useState } from "react";

interface ProductsCategoriesProps {
  selectedCategory: string;
  categories: string[];
  onSelectCategory: (category: string) => void;
}

function ProductsCatagories({
  selectedCategory,
  categories,
  onSelectCategory,
}: ProductsCategoriesProps) {
  const categoryOptions = ["all", ...categories];
  const categoriesRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  useEffect(() => {
    const categoryList = categoriesRef.current;
    if (!categoryList) return;

    const updateScrollButtons = () => {
      setCanScrollLeft(categoryList.scrollLeft > 0);
      setCanScrollRight(
        categoryList.scrollLeft + categoryList.clientWidth <
          categoryList.scrollWidth - 1
      );
    };

    updateScrollButtons();
    categoryList.addEventListener("scroll", updateScrollButtons, {
      passive: true,
    });
    window.addEventListener("resize", updateScrollButtons);

    return () => {
      categoryList.removeEventListener("scroll", updateScrollButtons);
      window.removeEventListener("resize", updateScrollButtons);
    };
  }, [categories]);

  const hasOverflow = canScrollLeft || canScrollRight;

  const scrollCategories = (direction: -1 | 1) => {
    categoriesRef.current?.scrollBy({
      left: direction * 240,
      behavior: "smooth",
    });
  };

  return (
    <div className={`category-scroller${hasOverflow ? " has-overflow" : ""}`}>
      {hasOverflow && (
        <button
          className="category-scroll-button"
          type="button"
          aria-label="Scroll categories left"
          disabled={!canScrollLeft}
          onClick={() => scrollCategories(-1)}
        >
          ‹
        </button>
      )}
      <div
        className="Products_Catagories"
        ref={categoriesRef}
        role="group"
        aria-label="Product categories"
      >
        {categoryOptions.map((category) => (
          <button
            className={selectedCategory === category ? "category-button is-selected" : "category-button"}
            key={category}
            type="button"
            onClick={() => onSelectCategory(category)}
          >
            {category === "all" ? "All" : category}
          </button>
        ))}
      </div>
      {hasOverflow && (
        <button
          className="category-scroll-button"
          type="button"
          aria-label="Scroll categories right"
          disabled={!canScrollRight}
          onClick={() => scrollCategories(1)}
        >
          ›
        </button>
      )}
    </div>
  )
}
export default ProductsCatagories