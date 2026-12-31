import Link from "next/link";

const categories = [
  {
    name: "Women's Fashion",
    image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=700",
    description: "Explore Latest Trends",
  },
  {
    name: "Men's Fashion",
    image: "https://images.unsplash.com/photo-1516257984-b1b4d707412e?w=700",
    description: "Upgrade Your Style",
  },
  {
    name: "Shoes",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=700",
    description: "Step Into Fashion",
  },
  {
    name: "Accessories",
    image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=700",
    description: "Complete Your Look",
  },
  {
    name: "Beauty & Skincare",
    image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=700",
    description: "Beauty Essentials",
  },
  {
    name: "Watches",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=700",
    description: "Timeless Collection",
  },
];

export default function Categories() {
  return (
    <section className="categories" id="categories">

      <div className="category-heading">
        <span>EXPLORE OUR COLLECTION</span>
        <h2>Shop By Categories</h2>
        <p>Find everything you need to express your personal style.</p>
      </div>

      <div className="category-grid">

        {categories.map((category, index) => (
          <div className="category-card" key={index}>

            <img
              src={category.image}
              alt={category.name}
            />

            <div className="category-overlay">
              <p>{category.description}</p>

              <h3>{category.name}</h3>

              <Link href="/#products">
                Shop Now →
              </Link>
            </div>

          </div>
        ))}

      </div>

    </section>
  );
}