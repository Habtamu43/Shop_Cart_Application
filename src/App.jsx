import React, { useState } from 'react';
import { Provider } from 'react-redux';
import store from './redux/store';
import ProductList from './components/ProductList';
import CartTable from './components/CartTable';
import AddProductModal from './components/AddProductModal';

const App = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="bg-light min-vh-100 py-5">
      <div className="container">
        <div className="text-center mb-5 d-flex justify-content-between align-items-center">
          <h1 className="display-4 fw-bold text-dark">Products</h1>
          <button
            onClick={() => setIsModalOpen(true)}
            className="btn btn-success fw-bold px-4 py-2"
          >
            Add Product
          </button>
        </div>
        <ProductList />

        <hr className="my-5" />

        <div className="mt-5">
          <h2 className="display-4 fw-bold text-dark text-center mb-4">Cart</h2>
          <CartTable />
        </div>
      </div>
      <AddProductModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  );
};

export default function AppWrapper() {
  return (
    <Provider store={store}>
      <App />
    </Provider>
  );
}
