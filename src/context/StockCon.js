// src/context/StockCon.js
import React, { createContext, useReducer, useContext } from 'react';

export const StockContext = createContext();

const initialState = {
  stocks: [],
  totalValue: 0,
  gainLoss: 0,
};

const stockReducer = (state, action) => {
  switch (action.type) {
    case 'ADD_STOCK':
      return {
        ...state,
        stocks: [...state.stocks, action.payload],
      };
    case 'UPDATE_STOCK':
      return {
        ...state,
        stocks: state.stocks.map(stock =>
          stock.id === action.payload.id ? action.payload : stock
        ),
      };
    case 'DELETE_STOCK':
      return {
        ...state,
        stocks: state.stocks.filter(stock => stock.id !== action.payload),
      };
    default:
      return state;
  }
};

export const StockProvider = ({ children }) => {
  const [state, dispatch] = useReducer(stockReducer, initialState);
  return (
    <StockContext.Provider value={{ state, dispatch }}>
      {children}
    </StockContext.Provider>
  );
};

// Custom hook to use the StockContext in components
export const useStock = () => {
  const context = useContext(StockContext);
  if (!context) {
    throw new Error('useStock must be used within a StockProvider');
  }
  return context;
};
