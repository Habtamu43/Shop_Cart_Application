import React from 'react';
import { useSelector } from 'react-redux';

const CartTable = () => {
  const cart = useSelector((state) => state.cart);
  const totalPrice = cart.reduce((total, item) => total + item.price, 0);

  return (
    <div className="card shadow rounded border-light">
      <div className="card-body">
        {cart.length > 0 ? (
          <div className="table-responsive">
            <table className="table table-striped table-hover">
              <thead>
                <tr className="bg-light">
                  <th scope="col">#</th>
                  <th scope="col">Title</th>
                  <th scope="col">Price</th>
                </tr>
              </thead>
              <tbody>
                {cart.map((item, index) => (
                  <tr key={index}>
                    <td>{index + 1}</td>
                    <td>{item.title}</td>
                    <td>${item.price}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="text-muted">Your cart is empty.</p>
        )}
        <div className="mt-4 text-end fs-5 fw-bold">
          Total Price = ${totalPrice.toFixed(2)} ETB
        </div>
      </div>
    </div>
  );
};

export default CartTable;
