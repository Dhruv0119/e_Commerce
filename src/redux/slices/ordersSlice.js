import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  userId: null,
  orders: [],
};

const ordersSlice = createSlice({
  name: "orders",

  initialState,

  reducers: {
    setOrdersUser: (state, action) => {
      const userId = action.payload;

      state.userId = userId;

      if (!userId) {
        state.orders = [];
        return;
      }

      const savedOrders = localStorage.getItem(
        `orders_${userId}`
      );

      state.orders = savedOrders
        ? JSON.parse(savedOrders)
        : [];
    },

    createOrder: (state, action) => {
      const order = {
        id: Date.now(),
        ...action.payload,
        createdAt: new Date().toISOString(),
      };

      state.orders.push(order);

      if (state.userId) {
        localStorage.setItem(
          `orders_${state.userId}`,
          JSON.stringify(state.orders)
        );
      }
    },

    clearOrders: (state) => {
      state.orders = [];

      if (state.userId) {
        localStorage.removeItem(
          `orders_${state.userId}`
        );
      }
    },
  },
});

export const {
  setOrdersUser,
  createOrder,
  clearOrders,
} = ordersSlice.actions;

export default ordersSlice.reducer;