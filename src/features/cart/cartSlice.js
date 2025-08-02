import { createSlice } from '@reduxjs/toolkit'

export const cartSlice = createSlice({
    name: 'cart',
    initialState: {
        items: []
    },
    reducers: {
        // to add items to cart
        addToCart: (state, action) => {
            const existingProduct = state.items.find(item => item.id === action.payload.id)
            if (existingProduct) {
                existingProduct.quantity += 1
            }
            else {
                state.items.push({
                    ...action.payload,
                    quantity: 1,
                })
            }
        },
        // to increment item by clicking + button
        incrementItem: (state, action) => {
            const itemsToIncrement = state.items.find(item => item.id === action.payload.id)
            if (itemsToIncrement) {
                itemsToIncrement.quantity += 1
                console.log('Updated Items:', state.items); // Add this
            }
        },
        // to decrement item by clicking - button
        decrementItem: (state, action) => {
            const itemsToDecrement = state.items.find(item => item.id === action.payload.id)
            if (itemsToDecrement && itemsToDecrement.quantity > 1) {
                itemsToDecrement.quantity -= 1
            }
            else {
                const index = state.items.findIndex(item => item.id === action.payload.id);
                state.items.splice(index, 1);
            }
        },
        // to remove item from cart
        removeItem: (state, action) => {
            const index = state.items.findIndex(item => item.id === action.payload.id);
            if (index !== -1) {
                state.items.splice(index, 1);
            }
        }

    },
})


// Action creators are generated for each case reducer function
export const { addToCart, incrementItem, decrementItem,removeItem } = cartSlice.actions

export default cartSlice.reducer