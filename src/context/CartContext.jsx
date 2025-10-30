import React, {
  createContext,
  useContext,
  useReducer,
  useEffect,
  useState,
} from "react";

const CartStateContext = createContext();
const CartDispatchContext = createContext();

const initialState = { items: [] };

function cartReducer(state, action) {
  switch (action.type) {
    // 🟢 Add Item (with topping support)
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

      return {
        ...state,
        items: [
          ...state.items,
          {
            ...item,
            qty: 1,
            toping_qty: 0, // default topping quantity
            hasTopping: false,
          },
        ],
      };
    }

    // 🟢 Increase quantity
    case "INCREMENT":
      return {
        ...state,
        items: state.items.map((i) =>
          i.id === action.payload ? { ...i, qty: i.qty + 1 } : i
        ),
      };

    // 🟢 Decrease quantity
    case "DECREMENT":
      return {
        ...state,
        items: state.items
          .map((i) =>
            i.id === action.payload
              ? { ...i, qty: Math.max(1, i.qty - 1) }
              : i
          )
          .filter((i) => i.qty > 0),
      };

    // 🧀 Increase topping
    case "INCREASE_TOPPING":
      return {
        ...state,
        items: state.items.map((i) =>
          i.id === action.payload
            ? {
                ...i,
                hasTopping: true,
                toping_qty: (i.toping_qty || 0) + 1,
              }
            : i
        ),
      };

    // 🧀 Decrease topping
    case "DECREASE_TOPPING":
      return {
        ...state,
        items: state.items.map((i) =>
          i.id === action.payload
            ? {
                ...i,
                toping_qty: Math.max(0, (i.toping_qty || 0) - 1),
                hasTopping: (i.toping_qty || 0) - 1 > 0,
              }
            : i
        ),
      };

    // 🧀 Remove topping
    case "REMOVE_TOPPING":
      return {
        ...state,
        items: state.items.map((i) =>
          i.id === action.payload
            ? { ...i, toping_qty: 0, hasTopping: false }
            : i
        ),
      };

    // 🗑️ Remove item
    case "REMOVE":
      return {
        ...state,
        items: state.items.filter((i) => i.id !== action.payload),
      };

    // 🧹 Clear entire cart
    case "CLEAR":
      return initialState;

    // 🧩 Load from localStorage
    case "SET_CART":
      return action.payload;

    default:
      return state;
  }
}

export const CartProvider = ({ children }) => {
  const [state, dispatch] = useReducer(cartReducer, initialState);
  const [isLoaded, setIsLoaded] = useState(false);

  // ✅ Load from localStorage once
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

  // ✅ Save cart to localStorage when it changes
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem("cart", JSON.stringify(state));
    }
  }, [state, isLoaded]);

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
