import React from 'react';
import { useParams } from 'react-router';
import useProducts from '../Hooks/useProduct';

const ProductDetails = () => {
  const { id } = useParams();
  const { products, loading } = useProducts();
  const product = products.find((p) => String(p.id) === id);
  console.log(product);
  if (loading) {
    return <p>Loading....</p>;
  }
  const { name, image, description, material, price, category } = product;

  const handleAddToWishlist = () => {
    const existingList = JSON.parse(localStorage.getItem('wishlist'));
    let updateList = [];
    if (existingList) {
      const isDuplicate = existingList.some((p) => p.id === product.id);
      if (isDuplicate) return alert('This Item Already Exists');
      updateList = [...existingList, product];
    } else {
      updateList.push(product);
    }
    localStorage.setItem('wishlist', JSON.stringify(updateList));
  };

  return (
    <div className="card bg-base-100 border shadow-sm">
      <figure className="overflow-hidden">
        <img className="w-full object-cover" src={image} alt="Shoes" />
      </figure>
      <div className="card-body">
        <h2 className="card-title">{name}</h2>
        <p className="font-bold"> Category: {category}</p>
        <p className="font-bold">Material: {material}</p>
        <p>{description}</p>

        <p>Price: ${price}</p>
        <div className="card-actions justify-end">
          <button onClick={handleAddToWishlist} className="btn btn-primary">
            Add to Wishlist
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
