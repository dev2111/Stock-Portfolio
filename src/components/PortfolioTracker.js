// src/components/PortfolioTracker.js
import React from 'react';
import AddStockForm from './AddStockForm';
import PortfolioSummary from './PortfolioSummary';
import StockCard from './StockCard';
import { useStock } from '../context/StockCon';
import StockAllocationPie from './StockAllocationPie';
import HoldingsBarChart from './HoldingsBarChart';

// Style objects
const styles = {
  page: {
    fontFamily: "'Segoe UI', Arial, sans-serif",
    background: "#f5f8fa",
    minHeight: "100vh",
    padding: 0,
    margin: 0,
  },
  header: {
    textAlign: "center",
    margin: "36px 0 18px 0",
    letterSpacing: "1px",
    color: "#1976d2",
    fontWeight: 700
  },
  container: {
    display: "flex",
    flexWrap: "wrap",
    maxWidth: 1200,
    margin: "0 auto",
    gap: "32px"
  },
  column: {
    flex: "1 1 340px",
    minWidth: 300
  },
  card: {
    background: "#fff",
    borderRadius: "14px",
    boxShadow: "0 2px 14px rgba(0,0,0,0.08), 0 1.5px 8px rgba(0,0,0,0.08)",
    padding: "28px",
    marginBottom: "20px"
  },
  stocks: {
    flex: "3 1 540px",
    minWidth: 400
  },
  empty: {
    color: "#888",
    fontSize: "1.1rem",
    textAlign: "center",
    marginTop: "40px"
  }
};

const PortfolioTracker = () => {
  const { state } = useStock();

  return (
    <div style={styles.page}>
      <h1 style={styles.header}>📈 Stock Portfolio Dashboard</h1>

      <div style={styles.container}>
        <div style={styles.column}>
          <div style={styles.card}>
            <AddStockForm />
          </div>
          <div style={styles.card}>
            <PortfolioSummary />
          </div>
        </div>

        <div style={styles.stocks}>
          <div style={styles.card}>
            <StockAllocationPie />
          </div>
          <div style={styles.card}>
            <HoldingsBarChart />
          </div>
          {state.stocks.length === 0 ? (
            <div style={styles.empty}>
              No stocks in your portfolio yet.
            </div>
          ) : (
            state.stocks.map((stock) => (
              <div key={stock.id} style={styles.card}>
                <StockCard stock={stock} />
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default PortfolioTracker;
