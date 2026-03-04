import React, { useEffect } from "react";
import { Route, Routes, Navigate } from "react-router-dom";
import { ThemeProvider } from "@mui/material";
import { ColorModeContext, useMode } from "./theme";
import Cookies from "js-cookie";
import { useDispatch } from "react-redux";
import { setCredentials } from "./features/auth/authSlice";
import { CartProvider } from "./context/CartContext";

import Login from "./component/Login";
import SignupForm from "./component/SignUpForm";
import HomePage from "./component/page/HomePage";
import Orders from "./component/page/Ordrs.jsx";
import ProtectedRoute from "./component/ProtectedRoute.jsx";
import ProductDetails from "./component/page/ProductDetails.jsx";
import ProductsList from "./component/page/producLlist.jsx";
import Cart from "./context/Cart.jsx";
import ConfirmOrder from "./context/ConfirmOrder.jsx"


function App() {
  const [theme, colorMode] = useMode();
  const dispatch = useDispatch();

  useEffect(() => {
    const token = Cookies.get("accessToken");
    if (token) dispatch(setCredentials({ token, user: {} }));
  }, [dispatch]);

  return (
    <ColorModeContext.Provider value={colorMode}>
      <ThemeProvider theme={theme}>
        <CartProvider>
   
          <Routes>
            <Route path="/" element={<Navigate to="/login" replace />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<SignupForm />} />
            <Route
              path="/homepage"
              element={
                <ProtectedRoute>
                  <HomePage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/orders"
              element={
                <ProtectedRoute>
                  <Orders />
                </ProtectedRoute>
              }
            />
            <Route path="/products" element={<ProductsList />} />
            <Route path="/product/:id" element={<ProductDetails />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="*" element={<Navigate to="/login" replace />} />
            <Route path="/" element={<Cart />} />
            <Route path="/confirm-order" element={<ConfirmOrder />} />
          </Routes>
        </CartProvider>
      </ThemeProvider>
    </ColorModeContext.Provider>
  );
}
export default App;
