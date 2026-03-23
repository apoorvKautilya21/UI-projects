import React from "react";
import { useMemo } from "react";

const delta = 3;

export default function PaginationControls({
  currentPage,
  totalPages,
  onPageChange,
}) {
  const { startPage, endPage } = useMemo(() => {
    let start;
    let end;
    if (totalPages <= delta) {
      start = 1;
      end = totalPages;
    } else {
      start = Math.max(1, currentPage - delta);
      end = Math.min(totalPages, currentPage + delta);
    }

    return { startPage: start, endPage: end };
  }, [currentPage, totalPages]);

  const renderPageButtons = () => {
    const buttons = [];
    if (startPage > 1) {
      buttons.push(
        <button
          key={1}
          onClick={() => onPageChange(1)}
          className={`btn ${currentPage === 1 ? "active-btn" : ""}`}
        >
          1
        </button>
      );

      buttons.push(
        <button key="ellipsisStart" onClick={() => {}} className="btn">
          ...
        </button>
      );
    }
    for (let i = startPage; i <= endPage; i++) {
      buttons.push(
        <button
          key={i}
          onClick={() => onPageChange(i)}
          className={`btn ${currentPage === i ? "active-btn" : ""}`}
        >
          {i}
        </button>
      );
    }

    if (endPage < totalPages) {
      buttons.push(
        <button key="ellipsisEnd" onClick={() => {}} className="btn">
          ...
        </button>
      );

      buttons.push(
        <button
          key={totalPages}
          onClick={() => onPageChange(totalPages)}
          className={`btn ${currentPage === totalPages ? "active-btn" : ""}`}
        >
          {totalPages}
        </button>
      );
    }
    return buttons;
  };

  return (
    <div className="pagination-controls">
      {currentPage > 1 && (
        <button
          onClick={() => onPageChange(currentPage - 1)}
          className="btn prev"
        >
          Previous
        </button>
      )}
      {totalPages > 1 && renderPageButtons()}
      {currentPage < totalPages && (
        <button
          onClick={() => onPageChange(currentPage + 1)}
          className="btn next"
        >
          Next
        </button>
      )}
    </div>
  );
}
