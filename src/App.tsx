import { Routes, Route } from "react-router-dom";

import type { CartItems } from "./components/cartItem/CartItem";
// import { useState } from "react";
// import styles from "./App.module.css";
import Index from "./pages/indexPage/Index";
import CartPage from "./pages/cartPage/CartPage";
import NavigationBar from "./components/navigationBar/NavigationBar";
import { useReducer } from "react";

// type CartItem

export type CartAction =
  | { type: "ADD"; newItem: CartItems; quantity?: number }
  | { type: "DELETE"; id: string }
  | { type: "INCREASE"; id: string }
  | { type: "DECREASE"; id: string }
  | { type: "CLEAR" };


  const CART_STORAGE_KEY = "cartReducer";

const saveCartToStorage = (cartState: CartItems[]): void => {
  try {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartState));
  } catch (error) {
    console.error('Failed to save cart to localStorage:', error);
  }
};

const loadCartFromStorage = (): CartItems[] => {
  try {
    const savedCart = localStorage.getItem(CART_STORAGE_KEY);
    return savedCart ? JSON.parse(savedCart) : [];
  } catch (error) {
    console.error('Failed to load cart from localStorage:', error);
    return [];
  }
};

function App() {
  function cartReducer(state: CartItems[], action: CartAction): CartItems[] {
    let newState: CartItems[] = [];

    switch (action.type) {
      case "ADD": {
        const existing = state.find(
          (i) => i.product.id === action.newItem.product.id
        );
        if (existing) {
          newState = state.map((i) =>
            i.product.id === action.newItem.product.id
              ? { ...i, quantity: i.quantity + (action.quantity ?? 1) }
              : i
          );
        }
        else {
            newState = [
          ...state,
          { ...action.newItem, quantity: action.quantity ?? 1 },
        ];
      }
      break;
    

        } 
      case "DELETE":
        newState = state.filter((i) => i.product.id !== action.id);
        break;
      case "INCREASE":
        newState = state.map((i) =>
          i.product.id === action.id ? { ...i, quantity: i.quantity + 1 } : i
        );
        break;
      case "DECREASE":
        newState = state
          .map((i) =>
            i.product.id === action.id ? { ...i, quantity: i.quantity - 1 } : i
          )
          .filter((i) => i.quantity > 0);
          break;
      case "CLEAR":
        newState = [];
        break;
      default:
        return state;
    }
    saveCartToStorage(newState);
    return newState
  }

  const [cart, dispatch] = useReducer(
    cartReducer,
    loadCartFromStorage()
  );

  // function onClearCart(action: CartAction): void {
  // throw new Error("Function not implemented.");
  // }

  // const [cart, setCart] = useState<CartItems[]>(() => {
  //   const cart = JSON.parse(localStorage.getItem("cart") || "[]");
  //   return cart || [];
  // });
  // console.log(cart);

  // function onAddToCart(newItem: CartItems) {
  //   const existingItemIndex = cart.findIndex(
  //     (item) =>
  //       item.product.price === newItem.product.price &&
  //       item.product.productSize === newItem.product.productSize &&
  //       item.product.productColor === newItem.product.productColor
  //   );

  //   if (existingItemIndex !== -1) {
  //     const updatedCart = [...cart];
  //     // updatedCart[existingItemIndex].quantity += newItem.quantity;
  //     updatedCart[existingItemIndex].quantity =
  //       updatedCart[existingItemIndex].quantity + newItem.quantity;
  //     setCart(updatedCart);
  //     //save cart item to local storage
  //     const storedCartItem = JSON.parse(localStorage.getItem("cart") || "[]");
  //     const updatedCartItem = [updatedCart, ...storedCartItem];
  //     localStorage.setItem("cart", JSON.stringify(updatedCartItem));
  //   } else {
  //     setCart([...cart, newItem]);
  //     // save added to cart to local storage
  //     localStorage.setItem("cart", JSON.stringify([...cart, newItem]));
  //   }
  // }

  // Alternative approach
  //   const existingItem = cart.find(
  //   (item) =>
  //     item.product.price === newItem.product.price &&
  //     item.product.productSize === newItem.product.productSize &&
  //     item.product.productColor === newItem.product.productColor
  // );

  // if (existingItem) {
  //   existingItem.quantity += newItem.quantity;
  //   setCart([...cart]); // update
  // } else {
  //   setCart([...cart, newItem]);
  // }

  // function onRemoveFromCart(index: number) {
  //   const updatedCart = cart.filter(function (_, currentIndex) {
  //     if (currentIndex !== index) {
  //       return true; // keep this item
  //     } else {
  //       return false; // remove this item
  //     }
  //   });

  //   setCart(updatedCart);

  //   localStorage.setItem("cart", JSON.stringify(updatedCart));
  // }
  // Alternative approach
  // const updatedCart = cart.filter((_, i) => i !== index);

  // function onIncreaseQuantity(index: number) {
  //   const updatedCart = [...cart];
  //   updatedCart[index].quantity += 1;
  //   setCart(updatedCart);
  //   // update local storage
  //   localStorage.setItem("cart", JSON.stringify(updatedCart));
  // }

  // function onDecreaseQuantity(index: number) {
  //   const updatedCart = [...cart];
  //   if (updatedCart[index].quantity > 1) {
  //     updatedCart[index].quantity -= 1;
  //     setCart(updatedCart);
  //     // upated local storage
  //     localStorage.setItem("cart", JSON.stringify(updatedCart));
  //   }
  // }

  // function onClearCart() {
  //   setCart([]);
  //   localStorage.removeItem("cart");
  // }

  return (
    <div className="App">
      <NavigationBar cart={cart} />

      <Routes>
        <Route
          path="/"
          element={
            <Index
              dispatch={dispatch}
              cart={cart}
              // onAddToCart={onAddToCart}
            />
          }
          index
        />
        <Route
          path="/cart"
          element={
            <CartPage
              dispatch={dispatch}
              // onClearCart={onClearCart}
              // onIncreaseQuantity={onIncreaseQuantity}
              // onRemoveFromCart={onRemoveFromCart}
              // onDecreaseQuantity={onDecreaseQuantity}
              cart={cart}
            />
          }
        />
      </Routes>
    </div>
  );
}

export default App;
