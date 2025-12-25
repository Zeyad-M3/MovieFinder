import { useState, useEffect } from "react";

function Pagination({ currentPage, totalPages, onPageChange, maxPagesToShow = 7 }) {
  const [page, setPage] = useState(currentPage);

  useEffect(() => {
    setPage(currentPage);
  }, [currentPage]);

  const handlePrev = () => {
    if (page > 1) {
      onPageChange(page - 1);
    }
  };

  const handleNext = () => {
    if (page < totalPages) {
      onPageChange(page + 1);
    }
  };

  const handlePageClick = (num) => {
    onPageChange(num);
  };

  // حساب الصفحات للعرض
  const getPageNumbers = () => {
    const pages = [];
    let startPage = Math.max(1, page - Math.floor(maxPagesToShow / 2));
    let endPage = startPage + maxPagesToShow - 1;

    if (endPage > totalPages) {
      endPage = totalPages;
      startPage = Math.max(1, endPage - maxPagesToShow + 1);
    }

    for (let i = startPage; i <= endPage; i++) {
      pages.push(i);
    }
    return pages;
  };

  const pageNumbers = getPageNumbers();

  return (
    <div className="pagination-container">
      <button className="prev-button" onClick={handlePrev} disabled={page === 1}>
        Prev
      </button>

      <div className="page-numbers">
        {pageNumbers[0] > 1 && <span>...</span>}
        {pageNumbers.map((num) => (
          <button
            key={num}
            onClick={() => handlePageClick(num)}
            className={num === page ? "active" : ""}
          >
            {num}
          </button>
        ))}
        {pageNumbers[pageNumbers.length - 1] < totalPages && <span>...</span>}
      </div>

      <button className="next-button" onClick={handleNext} disabled={page === totalPages}>
        Next
      </button>
    </div>
  );
}

export default Pagination;
