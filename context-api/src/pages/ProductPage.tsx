import { useState, useEffect } from "react";
import { useCart } from "../context/CartContext";
import "../App.css";

interface Product {
  id: number;
  title: string;
  price: number;
  thumbnail: string;
  category: string;
  rating: number;
  stock: number;
}

type ApiResponse = {
  products: Product[];
  total: number;
  limit: number;
  skip: number;
};

export default function ProductPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [startPage, setStartPage] = useState<number>(1);
  const [total, setTotal] = useState<number>(0);
  const [search, setSearch] = useState<string>("");
  const [sort, setSort] = useState<string>("");
  const [category, setCategory] = useState<string>("");
  const [categories, setCategories] = useState<string[]>([]);

  const { addToCart } = useCart();

  const limit = 10;
  useEffect(() => {
    const skip = (startPage - 1) * limit;

    let url = "";

    if (search) {
      url = `https://dummyjson.com/products/search?q=${search}&limit=${limit}&skip=${skip}`;
    } else if (category) {
      url = `https://dummyjson.com/products/category/${category}?limit=${limit}&skip=${skip}`;
    } else {
      url = `https://dummyjson.com/products?limit=${limit}&skip=${skip}`;
    }

    if (sort === "price-asc") {
      url += "&sortBy=price&order=asc";
    } else if (sort === "price-dsc") {
      url += "&sortBy=price&order=desc";
    }

    fetch(url)
      .then((res) => res.json())
      .then((json: ApiResponse) => {
        setProducts(json.products);
        setTotal(json.total);
      });
  }, [startPage, search, sort, category]);

  useEffect(() => {
    fetch("https://dummyjson.com/products/category-list")
      .then((res) => res.json())
      .then((data: string[]) => setCategories(data));
  }, []);

  const totalPages = Math.ceil(total / limit);

  return (
    <div className="container">
      <h2>Product list</h2>

      <div className="controls">
        <input
          type="text"
          value={search}
          placeholder="Search products"
          onChange={(e) => {
            setSearch(e.target.value);
            setCategory("");
            setStartPage(1);
          }}
        />

        <select
          value={category}
          onChange={(e) => {
            setCategory(e.target.value);
            setStartPage(1);
          }}
        >
          <option value="">All categories</option>

          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>

        <select
          value={sort}
          onChange={(e) => {
            setSort(e.target.value);
            setStartPage(1);
          }}
        >
          <option value="">Sort</option>
          <option value="price-asc">low-high</option>
          <option value="price-dsc">high-low</option>
        </select>
      </div>

      <div className="product-list">
        {products.map((p) => (
          <div key={p.id} className="product-card">
            <img src={p.thumbnail} alt={p.title} width="150" />
            <h3>{p.title}</h3>
            <p>{p.price}</p>
            <p>{p.category}</p>
            <p>{p.rating}</p>
            <p>{p.stock}</p>
            <button onClick={() => addToCart(p)}>Add to Cart</button>
          </div>
        ))}
      </div>

      <div className="pagination">
        <button
          onClick={() => setStartPage((prev) => prev - 1)}
          disabled={startPage === 1}
        >
          Previous
        </button>

        <span>
          Page {startPage} / {totalPages}
        </span>

        <button
          onClick={() => setStartPage((prev) => prev + 1)}
          disabled={startPage === totalPages}
        >
          Next
        </button>
      </div>
    </div>
  );
}
