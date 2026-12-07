import { createSlice } from '@reduxjs/toolkit';

// ===================== PARTE DE PAULO =====================
// Un "slice" es una porción del estado global con sus reducers.
// Cada reducer recibe (state, action):
//   - state.items es el arreglo del carrito: [{ name, image, cost, description, quantity }, ...]
//   - action.payload es lo que mandaste en dispatch(...)
// Redux Toolkit usa Immer por dentro: aquí SÍ puedes modificar state directamente
// (state.items.push(...), item.quantity = 3); Immer arma la copia nueva por ti.
export const CartSlice = createSlice({
  name: 'cart',
  initialState: {
    items: [], // Initialize items as an empty array
  },
  reducers: {
    // TODO (Paulo): payload = la planta completa (la manda ProductList).
    // 1. Busca si ya existe en state.items por name (pista: .find).
    // 2. Si existe, súmale 1 a su quantity.
    // 3. Si no existe, agrégala con quantity: 1 (pista: .push y el spread ...).
    addItem: (state, action) => {

    },
    // TODO (Paulo): payload = el nombre de la planta.
    // Deja en state.items todas menos esa (pista: .filter).
    removeItem: (state, action) => {

    },
    // TODO (Paulo): payload = { name, quantity }.
    // Busca el item por name y, si existe, ponle la quantity nueva.
    updateQuantity: (state, action) => {

    },
  },
});
// ===========================================================

export const { addItem, removeItem, updateQuantity } = CartSlice.actions;

export default CartSlice.reducer;
