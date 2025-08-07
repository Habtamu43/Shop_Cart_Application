import { ADD_PRODUCT } from '../types';

export const addProduct = (product) => {
  return {
    type: ADD_PRODUCT,
    payload: {
      ...product,
      id: Date.now(),
      price: parseFloat(product.price),
    },
  };
};