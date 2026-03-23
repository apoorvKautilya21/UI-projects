import React from 'react'

export default function Shimmer() {
  return Array(15).fill(null).map((_, index) => (
    <div key={index} className="p-4 m-4 border border-gray-600 rounded-md">
      <div className="w-64 h-64 bg-gray-200 rounded-md"></div>
    </div>
  ));
}
