import React, { useEffect, useState } from "react";
import ProductCard from "./ProductCard.jsx";
import PaginationControls from "./PaginationControls.jsx";

export default function Pagination() {
  const [products, setProducts] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);

  const fetchData = async (pageNumber) => {
    const response = await fetch(
      `https://dummyjson.com/products?limit=10&skip=${pageNumber * 10 - 10}`
    );
    const data = await response.json();
    setProducts(data.products);
    setTotalPages(Math.ceil(data.total / 10));
  };

  useEffect(() => {
    fetchData(currentPage);
  }, [currentPage]);

  return (
    <div className="pagination">
      <div className="products-list">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
      <PaginationControls
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={setCurrentPage}
      />
    </div>
  );
}
