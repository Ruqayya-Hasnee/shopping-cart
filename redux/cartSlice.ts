import { CartItem, Product } from "@/types/types";
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface CartState {
  items: CartItem[];
}

const initialState: CartState = {
  items: [],
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart: (state, action: PayloadAction<Product>) => {
      const existing = state.items?.find(
        (item) => item?.id === action.payload?.id
      );

      if (existing) {
        existing.quantity += 1;
      } else {
        state.items?.push({
          ...action.payload,
          quantity: 1,
        });
      }
    },

    removeFromCart: (state, action) => {
      state.items = state.items?.filter(
        (item) => item?.id !== action.payload
      );
    },

    increaseQty: (state, action: PayloadAction<number>) => {
      const item = state.items?.find(
        (item) => item?.id === action.payload
      );
      if (item) item.quantity += 1;
    },

    decreaseQty: (state, action: PayloadAction<number>) => {
      const item = state.items?.find(
        (item) => item?.id === action.payload
      );
      if (item && item.quantity > 1) item.quantity -= 1;
    },
  },
});

export const { addToCart, increaseQty, decreaseQty, removeFromCart } =
  cartSlice.actions;

export default cartSlice.reducer;
