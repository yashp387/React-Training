function Pagination({ page, totalPages, setPage }) {
  return (
    <div>
      <button onClick={() => setPage((prev) => prev - 1)} disabled={page === 1}>
        Previous
      </button>

      <span>
        Page {page} / {totalPages}
      </span>

      <button
        onClick={() => setPage((prev) => prev + 1)}
        disabled={page === totalPages}
      >
        Next
      </button>
    </div>
  );
}

export default Pagination;
