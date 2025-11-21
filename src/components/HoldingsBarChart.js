// // src/components/HoldingsBarChart.js
// import React from 'react';
// import { Bar } from 'react-chartjs-2';
// import { useStock } from '../context/StockCon';

// const HoldingsBarChart = () => {
//   const { state } = useStock();
//   const data = {
//     labels: state.stocks.map(stock => stock.symbol),
//     datasets: [
//       {
//         label: 'Value',
//         data: state.stocks.map(stock => stock.shares * stock.price),
//         backgroundColor: '#1976d2',
//       },
//     ],
//   };
//   return (
//     <div className="card" style={{ margin: "24px 0" }}>
//       <h3>Stock Holdings (Value)</h3>
//       <Bar data={data} />
//     </div>
//   );
// };

// export default HoldingsBarChart;
import React from 'react';
import { Bar } from 'react-chartjs-2';
import { useStock } from '../context/StockCon';
import {
  Chart as ChartJS,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend,
} from 'chart.js';

// Register chart elements for Bar
ChartJS.register(BarElement, CategoryScale, LinearScale, Tooltip, Legend);

const HoldingsBarChart = () => {
  const { state } = useStock();
  const data = {
    labels: state.stocks.map(stock => stock.symbol),
    datasets: [
      {
        label: 'Value',
        data: state.stocks.map(stock => stock.shares * stock.price),
        backgroundColor: '#1976d2',
      },
    ],
  };
  return (
    <div className="card" style={{ margin: "24px 0" }}>
      <h3>Stock Holdings (Value)</h3>
      <Bar data={data} />
    </div>
  );
};

export default HoldingsBarChart;
