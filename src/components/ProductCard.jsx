import React from 'react';
import { useDispatch } from 'react-redux';
import { addToCart } from '../redux/actions/cartActions';

const ProductCard = ({ product }) => {
  const dispatch = useDispatch();

  const handleAddToCart = () => {
    dispatch(addToCart(product));
  };

  return (
    <div className="card shadow rounded border-light">
      <div className="card-body">
        <h3 className="card-title h5 mb-2">{product.title}</h3>
        <p className="card-text text-muted mb-4">{product.description}</p>
        <div className="d-flex justify-content-between align-items-center">
          <span className="h6 fw-bold text-dark">${product.price} ETB</span>
          <button
            onClick={handleAddToCart}
            className="btn btn-primary fw-bold"
          >
            Add to cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;