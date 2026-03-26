function ProductList({ products, onDelete }) {
  return (
    <div>
      {products.map((p) => (
        <div key={p.id}>
          <img src={p.thumbnail} alt={p.title} />
          <h2>{p.title}</h2>
          <p>{p.price}</p>
          <p>{p.category}</p>

          <button onClick={() => onDelete(p.id)}>Delete</button>
        </div>
      ))}
    </div>
  );
}

export default ProductList;
