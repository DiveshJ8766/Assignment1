import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

export interface Order {
    id: string;
    productId: string;
    recipientName: string;
    recipientEmail: string;
    address: {
        line1: string;
        city: string;
        state: string;
        zip: string;
        country: string;
    };
    status: 'pending' | 'shipped';
    date: string;
}

interface OrdersState {
    items: Order[];
}

const initialState: OrdersState = {
    items: [],
};

const ordersSlice = createSlice({
    name: 'orders',
    initialState,
    reducers: {
        createOrder: (state, action: PayloadAction<Order>) => {
            state.items.unshift(action.payload);
        },
    },
});

export const { createOrder } = ordersSlice.actions;
export default ordersSlice.reducer;
