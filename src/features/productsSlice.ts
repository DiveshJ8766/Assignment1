import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

export interface Product {
    id: string;
    name: string;
    description: string;
    category: string;
    price: number;
    status: 'active' | 'inactive';
    image: string;
    vendor: string;
    processingTime: string;
}

export type SortStatus = 'default' | 'price-asc' | 'price-desc' | 'name-asc' | 'name-desc';

interface ProductsState {
    items: Product[];
    filterStatus: 'all' | 'active' | 'inactive';
    searchQuery: string;
    sortStatus: SortStatus;
}

// Mock Data
const initialState: ProductsState = {
    items: [
        {
            id: 'P-1001',
            name: 'Ultra Boost Sneakers',
            description: 'High performance running shoes with superior cushioning.',
            category: 'Footwear',
            price: 180,
            status: 'active',
            image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80',
            vendor: 'Adidas',
            processingTime: '1-2 days',
        },
        {
            id: 'P-1002',
            name: 'Minimalist Watch',
            description: 'Elegant timepiece for the modern professional.',
            category: 'Accessories',
            price: 120,
            status: 'active',
            image: 'https://images.unsplash.com/photo-1523170335258-f5ed11844a49?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80',
            vendor: 'Timeless',
            processingTime: '3-4 days',
        },
        {
            id: 'P-1003',
            name: 'Wireless Headphones',
            description: 'Noise-cancelling over-ear headphones.',
            category: 'Electronics',
            price: 250,
            status: 'inactive',
            image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80',
            vendor: 'Sony',
            processingTime: '1-2 days',
        },
        {
            id: 'P-1004',
            name: 'Vintage Camera',
            description: 'Classic 35mm film camera for enthusiasts.',
            category: 'Electronics',
            price: 450,
            status: 'active',
            image: 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80',
            vendor: 'Leica',
            processingTime: '5-7 days',
        },
        {
            id: 'P-1005',
            name: 'Leather Backpack',
            description: 'Durable and stylish backpack for travel.',
            category: 'Accessories',
            price: 140,
            status: 'active',
            image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80',
            vendor: 'Herschel',
            processingTime: '2-3 days',
        },
        {
            id: 'P-1006',
            name: 'Smart Speaker',
            description: 'Voice-controlled smart speaker.',
            category: 'Electronics',
            price: 99,
            status: 'active',
            image: 'https://images.unsplash.com/photo-1589492477829-5e65395b66cc?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80',
            vendor: 'Google',
            processingTime: '1-2 days',
        },
        {
            id: 'P-1007',
            name: 'Running Jacket',
            description: 'Lightweight windbreaker for runners.',
            category: 'Apparel',
            price: 85,
            status: 'inactive',
            image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80',
            vendor: 'Nike',
            processingTime: '2-3 days',
        },
        {
            id: 'P-1008',
            name: 'Mechanical Keyboard',
            description: 'Tactile switch keyboard for typists.',
            category: 'Electronics',
            price: 160,
            status: 'active',
            image: 'https://images.unsplash.com/photo-1595225476474-87563907a212?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80',
            vendor: 'Keychron',
            processingTime: '3-5 days',
        },
        {
            id: 'P-1009',
            name: 'Ceramic Mug',
            description: 'Handcrafted ceramic coffee mug.',
            category: 'Home',
            price: 25,
            status: 'active',
            image: 'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80',
            vendor: 'Artisan',
            processingTime: '1 day',
        },
        {
            id: 'P-1010',
            name: 'Yoga Mat',
            description: 'Non-slip eco-friendly yoga mat.',
            category: 'Fitness',
            price: 45,
            status: 'active',
            image: 'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80',
            vendor: 'Lululemon',
            processingTime: '2-3 days',
        },
        {
            id: 'P-1011',
            name: 'Sunglasses',
            description: 'Classic aviator sunglasses.',
            category: 'Accessories',
            price: 150,
            status: 'inactive',
            image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80',
            vendor: 'Ray-Ban',
            processingTime: '1-2 days',
        },
        {
            id: 'P-1012',
            name: 'Desk Lamp',
            description: 'Adjustable LED desk lamp.',
            category: 'Home',
            price: 60,
            status: 'active',
            image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80',
            vendor: 'Ikea',
            processingTime: '1 day',
        },
        {
            id: 'P-1013',
            name: 'Bluetooth Mouse',
            description: 'Ergonomic wireless mouse.',
            category: 'Electronics',
            price: 50,
            status: 'active',
            image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80',
            vendor: 'Logitech',
            processingTime: '2-3 days',
        },
        {
            id: 'P-1014',
            name: 'Cotton T-Shirt',
            description: 'Premium organic cotton t-shirt.',
            category: 'Apparel',
            price: 30,
            status: 'active',
            image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80',
            vendor: 'Everlane',
            processingTime: '1-2 days',
        },
        {
            id: 'P-1015',
            name: 'Water Bottle',
            description: 'Insulated stainless steel water bottle.',
            category: 'Fitness',
            price: 35,
            status: 'active',
            image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80',
            vendor: 'Hydro Flask',
            processingTime: '1 day',
        },
    ],
    filterStatus: 'all',
    searchQuery: '',
    sortStatus: 'default',
};

const productsSlice = createSlice({
    name: 'products',
    initialState,
    reducers: {
        addProduct: (state, action: PayloadAction<Product>) => {
            // Setup default image if none provided
            if (!action.payload.image) {
                action.payload.image = 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80';
            }
            state.items.unshift(action.payload);
        },
        updateProduct: (state, action: PayloadAction<Product>) => {
            const index = state.items.findIndex(p => p.id === action.payload.id);
            if (index !== -1) {
                state.items[index] = action.payload;
            }
        },
        deleteProduct: (state, action: PayloadAction<string>) => {
            state.items = state.items.filter(p => p.id !== action.payload);
        },
        setFilterStatus: (state, action: PayloadAction<'all' | 'active' | 'inactive'>) => {
            state.filterStatus = action.payload;
        },
        setSearchQuery: (state, action: PayloadAction<string>) => {
            state.searchQuery = action.payload;
        },
        setSortStatus: (state, action: PayloadAction<SortStatus>) => {
            state.sortStatus = action.payload;
        },
    },
});

export const { addProduct, updateProduct, deleteProduct, setFilterStatus, setSearchQuery, setSortStatus } = productsSlice.actions;
export default productsSlice.reducer;
