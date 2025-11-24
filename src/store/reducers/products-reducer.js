import { ACTION_TYPE } from "../actions/actions-type"
import { applyFilters } from "../helpers/apply-filters"

const initialState = {
    items: [],
    filteredItems: [],
    categories: [],
    searchQuery: '',
    selectedCategory: null,
    sortBy: 'default',
    isLoading: false,
    error: null
}

export const productsReducer = (state =initialState, action) => {
    switch (action.type) {
        case ACTION_TYPE.FETCH_PRODUCTS_START: return {
            ...state,
            isLoading: true,
            error: null
        }

        case ACTION_TYPE.FETCH_PRODUCTS_SUCCES: return {
            ...state,
            isLoading: false,
            items: action.payload,
            filteredItems: action.payload,
            error: null
        }

        case ACTION_TYPE.FETCH_PRODUCTS_ERROR: return {
            ...state,
            isLoading: false,
            error: action.payload
        }

        case ACTION_TYPE.FETCH_CATEGORY_SUCCES: return {
            ...state,
            categories: action.payload
        }

        case ACTION_TYPE.SET_SEARCH_QUERY:

            { const newStateWithSearch = {
                ...state,
                searchQuery: action.payload
            }

            return {
                ...newStateWithSearch,
                filteredItems: applyFilters(newStateWithSearch)
            } }

        case ACTION_TYPE.SET_CATEGORY:

            { const newStateWithCategory = {
                ...state,
                selectedCategory: action.payload
            }

            return {
                ...newStateWithCategory,
                filteredItems: applyFilters(newStateWithCategory)
            } }

        case ACTION_TYPE.SET_SORT_BY:

            { const newStateWithSort = {
                ...state,
                sortBy: action.payload
            }
            return {
                ...newStateWithSort,
                filteredItems: applyFilters(newStateWithSort)
            } }

        case ACTION_TYPE.RESET_FILTERS: return {
            ...state,
            searchQuery: '',
            selectedCategory: null,
            sortBy: 'default',
            filteredItems: state.items
        }

        default:
            return state;
    }
}