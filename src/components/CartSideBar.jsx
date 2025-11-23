import React from "react";
import "./CartSideBar.css";
import { useNavigate } from "react-router-dom";

const CartSidebar = ({ cart, onRemove, computeSubtotal, onClose }) => {
  const navigate = useNavigate();

  const handleSetOrder = () => {
    const isLoggedIn = localStorage.getItem("isLoggedIn") === "true";

    if (!isLoggedIn) {
      // If the user is NOT logged in → send them to login page
      navigate("/login");
    } else {
      // If the user IS logged in → go directly to Order page
      navigate("/order");
    }
  };

  return (
    <div className="cart-sidebar">
      <button className="close-btn" onClick={onClose}>×</button>
      <h3>Your Cart</h3>

      <div className="cart-items-container">
        <ul className="cart-items">
          {cart.map((item, index) => (
            <li key={index} className="cart-item">
              <img src={item.image} alt={item.name} width="60" />
              <div>
                <p><strong>{item.name}</strong></p>
                <p>Type/Size: {item.selectedSize}</p>

                {item.selectedPieces !== undefined ? (
                  <p>Box Quantity: {item.selectedPieces}</p>
                ) : (
                  item.note && (
                    <p style={{ fontStyle: "italic", color: "#666" }}>
                      {item.note}
                    </p>
                  )
                )}

                <p>Qty: {item.quantity}</p>

                <button className="remove-btn" onClick={() => onRemove(index)}>
                  Remove
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>

      <div className="cart-total">
        <button
          className="checkout-btn"
          disabled={cart.length === 0}
          style={{
            opacity: cart.length === 0 ? 0.5 : 1,
            cursor: cart.length === 0 ? "not-allowed" : "pointer",
            color: "white",
          }}
          onClick={handleSetOrder}
        >
          Set Order
        </button>
      </div>
    </div>
  );
};

export default CartSidebar;
