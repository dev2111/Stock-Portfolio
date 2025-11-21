// src/components/StockCard.js
import React from 'react';
import PriceChart from './PriceChart';

const StockCard = ({ stock }) => {
  // Demo price history, you can use real data if available
  const priceHistory = [
    { date: '2025-11-15', price: stock.price },
    { date: '2025-11-16', price: stock.price + 2 },
    { date: '2025-11-17', price: stock.price + 5 },
    { date: '2025-11-18', price: stock.price + 1 },
    { date: '2025-11-19', price: stock.price - 1 },
  ];

  return (
    <div className="stock-card card">
      <div style={{ marginBottom: "12px" }}>
        <h3 style={{margin: "0 0 4px .2em"}}>🟦 {stock.name} ({stock.symbol.toUpperCase()})</h3>
        <div style={{ color: "#666", fontSize: "1rem" }}>
          Shares: <b>{stock.shares}</b> &nbsp;|&nbsp;
          Price: <b>₹{stock.price}</b>
        </div>
      </div>
      <PriceChart data={priceHistory} />
    </div>
  );
};

export default StockCard;
