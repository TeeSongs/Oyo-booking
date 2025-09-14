import React from "react";

function Pagination({ currentPage, totalPages, onPageChange }) {
  if (totalPages <= 1) return null;

  const getPageNumbers = () => {
    let pages = [];
    for (let i = 1; i <= totalPages; i++) {
      pages.push(i);
    }
    return pages;
  };

  return (
    <div className="flex justify-center space-x-2 mb-8">
      {getPageNumbers().map((page) => (
        <button
          key={page}
          onClick={() => onPageChange(page)}
          className={`px-3 py-1 border rounded ${
            currentPage === page
              ? "bg-[#521502] text-white border-[#521502]"
              : "bg-white text-[#521502] border-[#521502] hover:bg-[#521502] hover:text-white"
          }`}
        >
          {page}
        </button>
      ))}
    </div>
  );
}

export default Pagination;
