import React, { useState } from 'react';
import useProducts from '../Hooks/useProduct';
import ProductCard from './ProductCard';

const Products = () => {
  const { products } = useProducts();
  const [search, setSearch] = useState('');

  const term = search.trim().toLowerCase();
  const searchProduct = term
    ? products.filter((product) => product.name.toLowerCase().includes(term))
    : products;

  // console.log(searchProduct);

  return (
    <div>
      {' '}
      <div>
        <div className="flex justify-between items-center py-5">
          <h1 className="text-4xl font-semibold">
            All Products{' '}
            <span className="text-sm text-gray-500">
              ({searchProduct.length}) Found
            </span>
          </h1>
          <label
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="input"
          >
            <input type="search" placeholder="Search Products" />
          </label>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {searchProduct.map((product) => (
            <ProductCard key={product.id} product={product}></ProductCard>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Products;
