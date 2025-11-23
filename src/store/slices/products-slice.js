import { createAsyncThunk, createSlice } from "@reduxjs/toolkit"
import { request } from "../../utils/request"
import { applyFilters } from "./helpers/apply-filters";

export const fetchProducts = createAsyncThunk(
    'products/fetchProducts',
    async () => {
        const data = await request('/products')
        return data
    }
);

export const fetchCategories = createAsyncThunk(
    'products/fetchCategories',
    async () => {
        const data = await request('/categories')
        return data
    }
)

const initialState = {
    items: [],
    filteredItems: [],
    categories: [],
    searchQuery: '',
    selectedCategory: null,
    sortBy: 'default',
    isLoading: false,
    error: null
};

export const productsSlice = createSlice({
    name: 'products',
    initialState,
    reducers: {
        setSearchQuery: (state, action) => {
            state.searchQuery = action.payload
            applyFilters(state);
        },

        setCategory: (state, action) => {
            state.selectedCategory = action.payload
            applyFilters(state)
        },

        setSortBy: (state, action) => {
            state.sortBy = action.payload;
            applyFilters(state);
        },

        resetFilters: (state) => {
            state.searchQuery = '';
            state.selectedCategory = null;
            state.sortBy = 'default';
            state.filteredItems = state.items;
        }
    },

    extraReducers: (builder) => {
        builder
        .addCase(fetchProducts.pending, (state) => {
            state.isLoading = true;
            state.error = null;
        })
        .addCase(fetchProducts.fulfilled, (state, action) => {
            state.isLoading = false;
            state.items = action.payload;
            state.filteredItems = action.payload;
        })
        .addCase(fetchProducts.rejected, (state,action) => {
            state.isLoading = false;
            state.error = action.error.message;
        })
        .addCase(fetchCategories.fulfilled, (state,action)=> {
            state.categories = action.payload
        })
    }
})

export const { setSearchQuery, setCategory, setSortBy, resetFilters } = productsSlice.actions

export default productsSlice.reducer