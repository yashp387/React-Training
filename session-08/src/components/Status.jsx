function Status({ loading, error, products }) {
  if (loading) {
    return (
      <div>
        {[...Array(5)].map((_, i) => (
          <div key={i}>
            <div style={{ width: 150, height: 100, background: "#ccc" }} />
          </div>
        ))}
      </div>
    );
  }

  if (error) {
    return <p style={{ color: "red" }}>{error}</p>;
  }

  if (products.length === 0) {
    return <p>No results found</p>;
  }

  return null;
}

export default Status;
