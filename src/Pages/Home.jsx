import React from 'react';
import { Link } from 'react-router';
import Products from './Products';
import ProductCard from './ProductCard';
import useProducts from '../Hooks/useProduct';

const Home = () => {
  // const products = useLoaderData();
  const { products } = useProducts();

  const featureProducts = products.slice(0, 6);

  return (
    <div>
      <div className="flex justify-between items-center py-5">
        <h1 className="text-4xl font-semibold">Featured Products</h1>
        <Link className="btn" to="/products">
          See All
        </Link>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {featureProducts.map((product) => (
          <ProductCard key={product.id} product={product}></ProductCard>
        ))}
      </div>
    </div>
  );
};

export default Home;
