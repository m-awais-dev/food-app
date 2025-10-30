import React, { createContext, useContext, useReducer, useEffect, useState } from "react";

const CartStateContext = createContext();
const CartDispatchContext = createContext();

const initialState = { items: [] };

function cartReducer(state, action) {
  switch (action.type) {
    case "ADD_ITEM": {
      const item = action.payload;
      const exist = state.items.find((i) => i.id === item.id);
      if (exist) {
        return {
          ...state,
          items: state.items.map((i) =>
            i.id === item.id ? { ...i, qty: i.qty + 1 } : i
          ),
        };
      }
      return { ...state, items: [...state.items, { ...item, qty: 1 }] };
    }

    case "INCREMENT": {
      return {
        ...state,
        items: state.items.map((i) =>
          i.id === action.payload ? { ...i, qty: i.qty + 1 } : i
        ),
      };
    }

    case "DECREMENT": {
      return {
        ...state,
        items: state.items
          .map((i) =>
            i.id === action.payload ? { ...i, qty: Math.max(1, i.qty - 1) } : i
          )
          .filter((i) => i.qty > 0),
      };
    }

    case "REMOVE": {
      return { ...state, items: state.items.filter((i) => i.id !== action.payload) };
    }

    case "CLEAR": {
      return initialState;
    }

    case "SET_CART": {
      return action.payload;
    }

    default:
      return state;
  }
}

export const CartProvider = ({ children }) => {
  const [state, dispatch] = useReducer(cartReducer, initialState);
  const [isLoaded, setIsLoaded] = useState(false);

  // ✅ Load from localStorage once (and only once)
  useEffect(() => {
    const stored = localStorage.getItem("cart");
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        dispatch({ type: "SET_CART", payload: parsed });
      } catch (error) {
        console.error("Failed to parse cart data", error);
      }
    }
    setIsLoaded(true);
  }, []);

  // ✅ Save whenever cart changes — but only after initial load
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem("cart", JSON.stringify(state));
    }
  }, [state, isLoaded]);

  // ⏳ Prevent rendering before cart is loaded
  if (!isLoaded) return null;

  return (
    <CartDispatchContext.Provider value={dispatch}>
      <CartStateContext.Provider value={state}>
        {children}
      </CartStateContext.Provider>
    </CartDispatchContext.Provider>
  );
};

export const useCart = () => useContext(CartStateContext);
export const useCartDispatch = () => useContext(CartDispatchContext);
