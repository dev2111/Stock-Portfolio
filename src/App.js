// import { BrowserRouter, Routes, Route } from 'react-router-dom';
// import { StockProvider } from './context/StockCon';
// import PortfolioTracker from './components/PortfolioTracker';

// function App() {
//   return (
//     <BrowserRouter>
//       <StockProvider>
//         <Routes>
//           <Route path="/" element={<PortfolioTracker />} />
//         </Routes>
//       </StockProvider>
//     </BrowserRouter>
//   );
// }

// export default App;
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./auth/AuthContext";
import PrivateRoute from "./auth/PrivateRoute";
import Login from "./auth/Login";
import Register from "./auth/Register";
import { StockProvider } from "./context/StockCon";
import PortfolioTracker from "./components/PortfolioTracker";

function App() {
  return (
    <AuthProvider>
      <StockProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route
              path="/"
              element={
                <PrivateRoute>
                  <PortfolioTracker />
                </PrivateRoute>
              }
            />
          </Routes>
        </BrowserRouter>
      </StockProvider>
    </AuthProvider>
  );
}

export default App;
