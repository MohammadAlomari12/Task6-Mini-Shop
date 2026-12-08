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

  return (
    <div className="Products_Catagories">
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
  )
}
export default ProductsCatagories