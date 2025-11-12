import React from 'react';
import { Link } from 'react-router';

const ProductCard = ({ product }) => {
  // console.log(product);
  const { name, image, price, category, id } = product;
  return (
    <div className="card bg-base-100 border shadow-sm hover:scale-105 transition ease-in-out">
      <figure className="h-52 overflow-hidden">
        <img className="w-full object-cover" src={image} alt="Shoes" />
      </figure>
      <div className="card-body">
        <h2 className="card-title">{name}</h2>
        <p> Category: {category}</p>
        <p>Price: ${price}</p>
        <div className="card-actions justify-end">
          <Link to={`/product/${id}`} className="btn btn-primary">
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
