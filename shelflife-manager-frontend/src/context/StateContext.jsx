import React, { createContext, useReducer, useCallback } from 'react';
import { fetchProducts, fetchAlerts, createProduct, deleteProduct } from '../services/apiService.js';

const initialState = {
  currentView: 'dashboard',
  products: [],
  alerts: [],
  loading: true,
  error: null,
};

const reducer = (state, action) => {
  switch (action.type) {
    case 'SET_VIEW':
      return { ...state, currentView: action.payload };
    case 'SET_PRODUCTS':
      return { ...state, products: action.payload };
    case 'SET_ALERTS':
      return { ...state, alerts: action.payload };
    case 'SET_LOADING':
      return { ...state, loading: action.payload };
    case 'SET_ERROR':
      return { ...state, error: action.payload };
    case 'ADD_PRODUCT':
      return { ...state, products: [...state.products, action.payload] };
    case 'DELETE_PRODUCT':
      return { ...state, products: state.products.filter(p => p.id !== action.payload) };
    default:
      return state;
  }
};

export const StateContext = createContext(initialState);

export const StateProvider = ({ children }) => {
  const [state, dispatch] = useReducer(reducer, initialState);

  const fetchData = useCallback(async () => {
    dispatch({ type: 'SET_LOADING', payload: true });
    dispatch({ type: 'SET_ERROR', payload: null });
    try {
      const productsData = await fetchProducts();
      dispatch({ type: 'SET_PRODUCTS', payload: productsData });

      const alertsData = await fetchAlerts();
      dispatch({ type: 'SET_ALERTS', payload: alertsData });
    } catch (err) {
      dispatch({ type: 'SET_ERROR', payload: err.message });
    } finally {
      dispatch({ type: 'SET_LOADING', payload: false });
    }
  }, []);

  const value = {
    state,
    dispatch,
    fetchData,
    createProduct,
    deleteProduct,
  };

  return <StateContext.Provider value={value}>{children}</StateContext.Provider>;
};
