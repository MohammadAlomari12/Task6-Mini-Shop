
type PaginationProps = {
  numberOfPages: number;
  currentPage: number;
  onPageChange: (page: number) => void;
};

export default function Pagination({
  numberOfPages,
  currentPage,
  onPageChange,
}: PaginationProps) {
  if (numberOfPages <= 1) return null;

  let pages: (number | "...")[];

  if (numberOfPages <= 7) {
    pages = Array.from({ length: numberOfPages }, (_, index) => index + 1);
  } else if (currentPage <= 3) {
    pages = [1, 2, 3, "...", numberOfPages];
  } else if (currentPage >= numberOfPages - 2) {
    pages = [1, "...", numberOfPages - 2, numberOfPages - 1, numberOfPages];
  } else {
    pages = [
      1,
      "...",
      currentPage - 1,
      currentPage,
      currentPage + 1,
      "...",
      numberOfPages,
    ];
  }

  return (
    <nav className="pagination" aria-label="Pagination">
      <button
        type="button"
        aria-label="Previous page"
        disabled={currentPage === 1}
        onClick={() => onPageChange(currentPage - 1)}
      >
        Previous
      </button>
      {pages.map((page, index) =>
        page === "..." ? (
          <span className="pagination-ellipsis" key={`ellipsis-${index}`}>
            ...
          </span>
        ) : (
          <button
            key={page}
            type="button"
            className={currentPage === page ? "active-page" : ""}
            aria-current={currentPage === page ? "page" : undefined}
            onClick={() => onPageChange(page)}
          >
            {page}
          </button>
        )
      )}
      <button
        type="button"
        aria-label="Next page"
        disabled={currentPage === numberOfPages}
        onClick={() => onPageChange(currentPage + 1)}
      >
        Next
      </button>
    </nav>
  );
}
