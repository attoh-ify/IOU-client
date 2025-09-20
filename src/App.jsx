import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import MainPage from "./pages/MainPage";
import CreatedVouchersPage from "./pages/CreatedVouchers";
import RedeemedVouchersPage from "./pages/RedeemedVouchers";
import RequestedVouchersPage from "./pages/RequestedVouchers";
import VoucherHistoryPage from "./pages/VoucherHistory";
import Profile from "./pages/Profile";
import Layout from "./pages/Layout";
import Login from "./pages/Login";

import Menu from "./components/Menu";

import { useCallback, useState } from "react";


function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = useCallback(() => {
    setIsMenuOpen((prev) => !prev);
  }, []);

  return (
    <Router>
      <Menu
        isMenuOpen={isMenuOpen}
        onClose={() => setIsMenuOpen(false)}
        avatar1=""
        avatar2=""
      />

      <Routes>
        <Route
          element={
            <Layout
              isMenuOpen={isMenuOpen}
              onToggleMenu={toggleMenu}
            />
          }
        >
          <Route path="/" element={<MainPage />} />
          <Route path="/created" element={<CreatedVouchersPage />} />
          <Route path="/redeemed" element={<RedeemedVouchersPage />} />
          <Route path="/requested" element={<RequestedVouchersPage />} />
          <Route path="/history" element={<VoucherHistoryPage />} />
          <Route path="/profile" element={<Profile />} />
        </Route>
        <Route path="/login" element={<Login />} />
      </Routes>
    </Router>
  )
};

export default App;