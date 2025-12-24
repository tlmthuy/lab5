import { createSlice, createSelector } from '@reduxjs/toolkit';

const cartSlice = createSlice({
  name: 'cart',
  initialState: { items: [], totalAmount: 0 }, // [cite: 246]
  reducers: {
    addItem: (state, action) => { // [cite: 247]
      state.items.push(action.payload);
      state.totalAmount += action.payload.price;
    },
    clearCart: (state) => { // [cite: 248]
      state.items = [];
      state.totalAmount = 0;
    }
  }
});

// Exercise 1.2: Memoized selector for 10% tax 
export const selectCartTax = createSelector(
  (state) => state.cart.totalAmount,
  (totalAmount) => totalAmount * 0.1
);

export const { addItem, clearCart } = cartSlice.actions;
export default cartSlice.reducer;