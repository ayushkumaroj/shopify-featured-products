import React, { createContext, useContext, useReducer, useMemo } from 'react';
import initialProducts from '../data/products';

const initialState = {
  products: initialProducts,
  filter: "all",
  searchQuery: "",
  sortBy: "default",
};

/**
 * Reducer function to manage the products state.
 * @param {Object} state - The current state.
 * @param {Object} action - The action dispatched to the reducer.
 * @returns {Object} The updated state.
 */
function productReducer(state, action) {
  switch (action.type) {
    case 'TOGGLE_STATUS':
      return {
        ...state,
        products: state.products.map(p =>
          p.id === action.payload
            ? { ...p, status: p.status === 'Active' ? 'Draft' : 'Active' }
            : p
        )
      };
    case 'TOGGLE_FEATURED':
      return {
        ...state,
        products: state.products.map((product) =>
          product.id === action.payload
            ? { ...product, isFeatured: !product.isFeatured }
            : product
        ),
      };
    case 'SET_FILTER':
      return {
        ...state,
        filter: action.payload,
      };
    case 'SET_SEARCH':
      return {
        ...state,
        searchQuery: action.payload,
      };
    case 'SET_SORT':
      return {
        ...state,
        sortBy: action.payload,
      };
    case 'RESET_ALL':
      return initialState;
    default:
      return state;
  }
}

export const ProductContext = createContext();

/**
 * ProductProvider component that wraps the application and provides state.
 * @param {Object} props - The component props.
 * @param {React.ReactNode} props.children - The child elements to be wrapped.
 * @returns {React.JSX.Element} The provider component.
 */
export const ProductProvider = ({ children }) => {
  const [state, dispatch] = useReducer(productReducer, initialState);

  const featuredProducts = useMemo(() => {
    return state.products.filter((p) => p.isFeatured);
  }, [state.products]);

  const filteredProducts = useMemo(() => {
    let result = [...state.products];

    // 1. Apply Search
    if (state.searchQuery) {
      const lowerQuery = state.searchQuery.toLowerCase();
      result = result.filter(
        (p) =>
          p.title.toLowerCase().includes(lowerQuery) ||
          p.category.toLowerCase().includes(lowerQuery)
      );
    }

    // 2. Apply Filter
    if (state.filter === 'featured') {
      result = result.filter((p) => p.isFeatured);
    } else if (state.filter === 'draft') {
      result = result.filter((p) => p.status === 'Draft');
    } else if (state.filter === 'active') {
      result = result.filter((p) => p.status === 'Active');
    }

    // 3. Apply Sort
    if (state.sortBy === 'price_asc') {
      result.sort((a, b) => a.price - b.price);
    } else if (state.sortBy === 'price_desc') {
      result.sort((a, b) => b.price - a.price);
    } else if (state.sortBy === 'name_asc') {
      result.sort((a, b) => a.title.localeCompare(b.title));
    }

    return result;
  }, [state.products, state.filter, state.searchQuery, state.sortBy]);

  // Derived counts
  const totalProducts = state.products.length;
  const featuredCount = featuredProducts.length;
  const activeCount = useMemo(
    () => state.products.filter(p => p.status === 'Active').length,
    [state.products]
  );

  const value = {
    state,
    dispatch,
    featuredProducts,
    filteredProducts,
    totalProducts,
    featuredCount,
    activeCount,
  };

  return (
    <ProductContext.Provider value={value}>
      {children}
    </ProductContext.Provider>
  );
};

/**
 * Custom hook to consume the ProductContext.
 * @returns {Object} The context value containing state, dispatch, and derived properties.
 * @throws {Error} Throws an error if called outside of a ProductProvider.
 */
export const useProducts = () => {
  const context = useContext(ProductContext);
  if (context === undefined) {
    throw new Error('useProducts must be used within a ProductProvider');
  }
  return context;
};
