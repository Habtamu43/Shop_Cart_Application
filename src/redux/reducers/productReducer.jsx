import { ADD_PRODUCT } from '../types';

const initialState = [
  { id: 1, title: 'Product 1', description: 'Some Description about the product...', price: 250 },
  { id: 2, title: 'Product 2', description: 'Some Description about the product...', price: 250 },
  { id: 3, title: 'Product 3', description: 'Some Description about the product...', price: 250 },
  { id: 4, title: 'Product 4', description: 'Some Description about the product...', price: 250 },
];

const productReducer = (state = initialState, action) => {
  switch (action.type) {
    case ADD_PRODUCT:
      return [...state, action.payload];
    default:
      return state;
  }
};

export default productReducer;