import React from "react";

export default function ProductCard({ product }) {
  return (
    <div className="product-card">
      <img
        className="product-image"
        src={product.thumbnail}
        alt={product.title}
      />
      <p className="product-title">${product.title}</p>
    </div>
  );
}
