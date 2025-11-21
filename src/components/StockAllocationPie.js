// // src/components/StockAllocationPie.js
// import React from 'react';
// import { Pie } from 'react-chartjs-2';
// import { useStock } from '../context/StockCon';

// const StockAllocationPie = () => {
//   const { state } = useStock();
//   const data = {
//     labels: state.stocks.map(stock => stock.symbol),
//     datasets: [
//       {
//         data: state.stocks.map(stock => stock.shares * stock.price),
//         backgroundColor: ['#1976d2', '#03dac6', '#ffa726', '#ff6384', '#6a1b9a'],
//       },
//     ],
//   };
//   return (
//     <div className="card" style={{ margin: "24px 0" }}>
//       <h3>Portfolio Allocation</h3>
//       <Pie data={data} />
//     </div>
//   );
// };

// export default StockAllocationPie;
import React from 'react';
import { Pie } from 'react-chartjs-2';
import { useStock } from '../context/StockCon';
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
} from 'chart.js';

// Register chart elements for Pie
ChartJS.register(ArcElement, Tooltip, Legend);

const StockAllocationPie = () => {
  const { state } = useStock();
  const data = {
    labels: state.stocks.map(stock => stock.symbol),
    datasets: [
      {
        data: state.stocks.map(stock => stock.shares * stock.price),
        backgroundColor: ['#1976d2', '#03dac6', '#ffa726', '#ff6384', '#6a1b9a'],
      },
    ],
  };
  return (
    <div className="card" style={{ margin: "24px 0" }}>
      <h3>Portfolio Allocation</h3>
      <Pie data={data} />
    </div>
  );
};

export default StockAllocationPie;
