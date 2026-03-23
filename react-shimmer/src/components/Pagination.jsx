import React, { useEffect, useState } from 'react';
import ProductCard from './ProductCard';

const LIMIT = 10;

export default function Pagination() {
  const [products, setProducts] = useState([]);
  const [page, setPage] = useState(0);
  const [total, setTotal] = useState(0);

  const fetchApi = async () => {
    const response = await fetch(`https://dummyjson.com/products?limit=${LIMIT}&skip=${page * LIMIT}&select=title,price,description,thumbnail,discountPercentage`);
    const data = await response.json();
    console.log(data);
    setProducts(data.products);
    setTotal(data.total);
  }

  useEffect(() => {
    fetchApi();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page]);

  const handlePageChange = (page) => {
    setPage(page);
  };

  const handleNext = () => {
    setPage(page + 1);
  };

  const handlePrevious = () => {
    setPage(page - 1);
  };

  return (
    <div>
      <div className="flex flex-wrap">
        {products.map((product) => <ProductCard key={product.id} product={product} />)}
      </div>
      {total > LIMIT && <div className="flex justify-center items-center gap-2">
        <button onClick={handlePrevious} disabled={page === 0} className="bg-gray-300 text-black p-2 rounded-md cursor-pointer">Previous</button>
        {Array(Math.ceil(total / LIMIT)).fill(null).map((_, index) => (
          <button key={index} onClick={() => handlePageChange(index)} className={`${page === index ? 'bg-blue-500 text-white p-2 rounded-md' : 'bg-white text-black p-2 rounded-md'}`}>{index + 1}</button>
        ))}
        <button onClick={handleNext} disabled={page === Math.ceil(total / LIMIT) - 1} className="bg-gray-300 text-black p-2 rounded-md cursor-pointer">Next</button>
      </div>}

    </div>
  );
}
