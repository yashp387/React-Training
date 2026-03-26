function Controls({
  search,
  setSearch,
  sort,
  setSort,
  newTitle,
  setNewTitle,
  newPrice,
  setNewPrice,
  onAdd,
  setPage,
}) {
  return (
    <div>
      <div>
        <input
          type="text"
          placeholder="Product name"
          value={newTitle}
          onChange={(e) => setNewTitle(e.target.value)}
        />

        <input
          type="number"
          placeholder="Price"
          value={newPrice}
          onChange={(e) => setNewPrice(e.target.value)}
        />

        <button onClick={onAdd}>Add Product</button>
      </div>

      <input
        type="text"
        value={search}
        placeholder="Search your product"
        onChange={(e) => {
          setSearch(e.target.value);
          setPage(1);
        }}
      />

      <select
        value={sort}
        onChange={(e) => {
          setSort(e.target.value);
          setPage(1);
        }}
      >
        <option value="">Sort</option>
        <option value="price-asc">Price: Low to High</option>
        <option value="price-desc">Price: High to Low</option>
      </select>
    </div>
  );
}

export default Controls;
