import { useState, useEffect } from "react";
import Controls from "./components/Controls";
import ProductList from "./components/ProductList";
import Pagination from "./components/Pagination";
import Status from "./components/Status";
import "./App.css";

function App() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [debounced, setDebounced] = useState("");
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [sort, setSort] = useState("");
  const [newTitle, setNewTitle] = useState("");
  const [newPrice, setNewPrice] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebounced(search);
    }, 500);

    return () => clearTimeout(timer);
  }, [search]);

  const limit = 10;

  useEffect(() => {
    let url = "";
    const skip = (page - 1) * limit;

    if (debounced.trim()) {
      url = `https://dummyjson.com/products/search?q=${debounced}&limit=${limit}&skip=${skip}`;
    } else {
      url = `https://dummyjson.com/products?limit=${limit}&skip=${skip}`;
    }

    if (sort === "price-asc") {
      url += "&sortBy=price&order=asc";
    } else if (sort === "price-desc") {
      url += "&sortBy=price&order=desc";
    }

    setLoading(true);
    setError("");
    fetch(url)
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch data");
        return res.json();
      })
      .then((json) => {
        setProducts(json.products);
        setTotal(json.total);
        setLoading(false);
      })
      .catch(() => {
        setLoading(false);
        setError("Something went wrong");
      });
  }, [debounced, sort, page]);

  const handleDelete = (id) => {
    setError("");
    const preProducts = [...products];
    setProducts((prev) => prev.filter((p) => p.id !== id));

    fetch(`https://dummyjson.com/products/${id}`, {
      method: "DELETE",
    }).catch(() => {
      setProducts(preProducts);
      console.log("Delete failed");
    });
  };

  const handleAdd = () => {
    setError("");
    if (!newTitle.trim() || !newPrice) return;

    const newProduct = {
      id: Date.now(),
      title: newTitle,
      price: Number(newPrice),
      category: "custom",
      thumbnail:
        "https://cdn.dummyjson.com/product-images/fragrances/calvin-klein-ck-one/thumbnail.webp",
    };

    setProducts((prev) => [newProduct, ...prev]);

    fetch("https://dummyjson.com/products/add", {
      method: "POST",
      body: JSON.stringify(newProduct),
      headers: { "content-type": "application/json" },
    })
      .then((res) => {
        if (!res.ok) throw new Error();
      })
      .catch(() => {
        setError("Failed to add product");
      });

    setPage(1);
    setNewPrice("");
    setNewTitle("");
  };

  const totalPages = Math.max(1, Math.ceil(total / limit));
  useEffect(() => {
    if (page > totalPages) {
      setPage(totalPages || 1);
    }
  }, [totalPages, page]);

  return (
    <div>
      <h1>Product List</h1>

      <Controls
        search={search}
        setSearch={setSearch}
        sort={sort}
        setSort={setSort}
        newTitle={newTitle}
        setNewTitle={setNewTitle}
        newPrice={newPrice}
        setNewPrice={setNewPrice}
        onAdd={handleAdd}
        setPage={setPage}
      />

      <Status loading={loading} error={error} products={products} />

      {!loading && !error && (
        <ProductList products={products} onDelete={handleDelete} />
      )}

      <Pagination page={page} totalPages={totalPages} setPage={setPage} />
    </div>
  );
}

export default App;
