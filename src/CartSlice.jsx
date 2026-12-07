
import { createSlice } from '@reduxjs/toolkit';

import {
  addPlant,
  removePlant,
  changeQuantity,
  countItems,
  totalCents
} from './cartLogic.js';

const cartSlice = createSlice({
  name: 'cart',

  initialState: {
    items: []
  },

  reducers: {

    // Add a plant to the shopping cart
    addItem: (state, action) => {
      state.items = addPlant(
        state.items,
        action.payload
      );
    },

    // Remove a plant from the shopping cart
    removeItem: (state, action) => {
      state.items = removePlant(
        state.items,
        action.payload
      );
    },

    // Update the quantity of a plant
    updateQuantity: (state, action) => {
      const { id, quantity } = action.payload;

      state.items = changeQuantity(
        state.items,
        id,
        quantity
      );
    },
  },
});

// Export reducer actions
export const {
  addItem,
  removeItem,
  updateQuantity
} = cartSlice.actions;

// Select all cart items
export const selectCartItems = state =>
  state.cart.items;

// Calculate total item count
export const selectCartCount = state =>
  countItems(selectCartItems(state));

// Calculate total cart amount
export const selectCartTotal = state =>
  totalCents(selectCartItems(state));

export default cartSlice.reducer;
