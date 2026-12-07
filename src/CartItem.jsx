import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { removeItem, updateQuantity } from './CartSlice';
import './CartItem.css';

const CartItem = ({ onContinueShopping }) => {
  const cart = useSelector(state => state.cart.items);
  const dispatch = useDispatch();
  const [checkoutMessage, setCheckoutMessage] = useState('');

  // El precio llega como texto ("$15"): substring(1) quita el "$" y parseFloat lo vuelve número.
  const unitPrice = (item) => parseFloat(item.cost.substring(1));

  // Calculate total amount for all products in the cart
  const calculateTotalAmount = () => {
    let total = 0;
    cart.forEach(item => {
      total += unitPrice(item) * item.quantity;
    });
    return total.toFixed(2);
  };

  // Total de plantas (unidades) en el carrito
  const calculateTotalPlants = () => {
    return cart.reduce((total, item) => total + item.quantity, 0);
  };

  // Vuelve a la lista de productos: la función real la pasa ProductList como prop.
  const handleContinueShopping = (e) => {
    onContinueShopping(e);
  };

  // El pago no es parte del proyecto: se muestra un aviso en la página.
  const handleCheckoutShopping = () => {
    setCheckoutMessage('Coming Soon: checkout will be available in a future version.');
  };

  // ===================== PARTE DE PAULO =====================
  // Estos tres manejadores envían acciones a Redux con dispatch(...).
  // Modelo que ya funciona en ProductList.jsx: dispatch(addItem(plant));

  // TODO (Paulo): sumar 1 a la cantidad de este item.
  // Pista: dispatch(updateQuantity({ name: ..., quantity: ... }));
  const handleIncrement = (item) => {
  };

  // TODO (Paulo): restar 1 a la cantidad.
  // Si la cantidad es mayor que 1, updateQuantity con quantity - 1.
  // Si es 1, en vez de dejarla en 0, saca el item del carrito con removeItem.
  const handleDecrement = (item) => {
  };

  // TODO (Paulo): sacar el item del carrito con removeItem.
  // Ojo: el reducer removeItem que escribas en CartSlice.jsx espera el nombre (item.name).
  const handleRemove = (item) => {
  };
  // ===========================================================

  // Calculate total cost based on quantity for an item
  const calculateTotalCost = (item) => {
    return (unitPrice(item) * item.quantity).toFixed(2);
  };

  return (
    <div className="cart-container">
      <h2 style={{ color: 'black' }}>Total Cart Amount: ${calculateTotalAmount()}</h2>
      <div>
        {cart.map(item => (
          <div className="cart-item" key={item.name}>
            <img className="cart-item-image" src={item.image} alt={item.name} />
            <div className="cart-item-details">
              <div className="cart-item-name">{item.name}</div>
              <div className="cart-item-cost">{item.cost}</div>
              <div className="cart-item-quantity">
                <button className="cart-item-button cart-item-button-dec" onClick={() => handleDecrement(item)}>-</button>
                <span className="cart-item-quantity-value">{item.quantity}</span>
                <button className="cart-item-button cart-item-button-inc" onClick={() => handleIncrement(item)}>+</button>
              </div>
              <div className="cart-item-total">Total: ${calculateTotalCost(item)}</div>
              <button className="cart-item-delete" onClick={() => handleRemove(item)}>Delete</button>
            </div>
          </div>
        ))}
      </div>
      <div style={{ marginTop: '20px', color: 'black' }} className='total_cart_amount'>
        Total plants in cart: {calculateTotalPlants()}
      </div>
      <div className="continue_shopping_btn">
        <button className="get-started-button" onClick={(e) => handleContinueShopping(e)}>Continue Shopping</button>
        <br />
        <button className="get-started-button1" onClick={handleCheckoutShopping}>Checkout</button>
        {checkoutMessage && <p className="checkout-message">{checkoutMessage}</p>}
      </div>
    </div>
  );
};

export default CartItem;
