import { createSlice } from '@reduxjs/toolkit';

// Un "slice" es una porción del estado global con sus reducers.
// Cada reducer recibe (state, action):
//   - state.items es el arreglo del carrito: [{ name, image, cost, description, quantity }, ...]
//   - action.payload es lo que se mandó en dispatch(...)
// Redux Toolkit usa Immer por dentro: por eso se puede modificar state directamente
// (state.items.push(...), item.quantity = 3) y Immer arma la copia nueva.
export const CartSlice = createSlice({
  name: 'cart',
  initialState: {
    items: [], // Initialize items as an empty array
  },
  reducers: {
    // payload: la planta completa que manda ProductList.
    // Si ya está en el carrito, suma 1; si no, la agrega con cantidad 1.
    addItem: (state, action) => {
      const { name, image, cost, description } = action.payload;
      const existingItem = state.items.find(item => item.name === name);
      if (existingItem) {
        existingItem.quantity++;
      } else {
        state.items.push({ name, image, cost, description, quantity: 1 });
      }
    },
    // payload: el nombre de la planta. Deja en el carrito todas menos esa.
    removeItem: (state, action) => {
      state.items = state.items.filter(item => item.name !== action.payload);
    },
    // payload: { name, quantity }. Fija la cantidad nueva de esa planta.
    updateQuantity: (state, action) => {
      const { name, quantity } = action.payload;
      const itemToUpdate = state.items.find(item => item.name === name);
      if (itemToUpdate) {
        itemToUpdate.quantity = quantity;
      }
    },
  },
});

export const { addItem, removeItem, updateQuantity } = CartSlice.actions;

export default CartSlice.reducer;
