// src/components/PortfolioSummary.js
import React from 'react';
import { useStock } from '../context/StockCon';

const PortfolioSummary = () => {
  const { state } = useStock();
  const totalValue = state.stocks.reduce(
    (acc, stock) => acc + stock.shares * stock.price,
    0
  );
  // Simplified gain/loss for demo; adjust as needed if purchase prices are available
  const gainLoss = 0;

  return (
    <div className="portfolio-summary card">
      <h2>Summary</h2>
      <div>
        <span className="summary-chip">Total Value: ₹{totalValue.toFixed(2)}</span>
        <span className="summary-chip">Gain/Loss: ₹{gainLoss.toFixed(2)}</span>
      </div>
    </div>
  );
};

export default PortfolioSummary;
