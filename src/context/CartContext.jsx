import { ToastContainer, toast,Bounce} from "react-toastify";
import { createContext, useContext, useState, useMemo } from "react";

const CartContext = createContext();
import { initialProducts } from "../data/product";

export const CartProvider = (props) => {
  const [cart, setCart] = useState([]);
  const products = initialProducts;

  //add item to cart....
  const addToCart = (product) => {
    toast.success(`${product.name} added to cart!`, {
      position: "top-right",
      autoClose: 1500,
    });
    setCart((prevCart) => {
      const existingItem = prevCart.find((item) => item.id === product.id);
      if (existingItem) {
        return prevCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        );
      } else {
        return [...prevCart, { ...product, quantity: 1 }];
      }
    });
  };
  //remove item from cart....

  const removeFromCart = (productId, removeAll = false) => {
    toast.error(`Item removed from cart!`, {
      position: "top-right",
      autoClose: 1500,
    });
    setCart((prevCart) => {
      const existingItem = prevCart.find((item) => item.id === productId);
      if (!existingItem) return prevCart;
      if (removeAll) {
        return prevCart.filter((item) => item.id !== productId);
      } else {
        return prevCart
          .map((item) =>
            item.id === productId
              ? { ...item, quantity: item.quantity - 1 }
              : item,
          )
          .filter((item) => item.quantity > 0);
      }
    });
  };

  const clearCart = () => setCart([]);

  const cartCount = useMemo(
    () => cart.reduce((total, item) => total + item.quantity, 0),
    [cart],
  );
  const cartTotal = useMemo(
    () => cart.reduce((total, item) => total + item.price * item.quantity, 0),
    [cart],
  );

  return (
    <>
      <CartContext.Provider
        value={{
          products,
          cart,
          addToCart,
          removeFromCart,
          clearCart,
          cartCount,
          cartTotal,
        }}
      >
        {props.children}
      </CartContext.Provider>
    </>
  );
};

export const useCart = () => useContext(CartContext);
