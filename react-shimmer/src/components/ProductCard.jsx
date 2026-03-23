import React from 'react'

export default function ProductCard({ product }) {
  return (
    <div className="p-4 m-4 border border-gray-600 rounded-md w-64 flex flex-col gap-2">
      <img src={product.thumbnail} alt={product.title} className="w-64 h-64 object-cover shadow-md" />
      <h2 className="text-lg font-bold">{product.title}</h2>
      <p className="text-sm text-slate-700">{product.price}</p>
      <p className="text-sm text-slate-700">{product.description}</p>
    </div>
  )
}
