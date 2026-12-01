import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import LandingPage from "./pages/LandingPage";
import Products from "./pages/Products";
import SignupPage from "./pages/SignupPage";
import Loginpage from "./pages/Loginpage";
import { AuthProvider } from "./context/AuthContext";

function App() {
  return (
    <>
      <Router>
        <AuthProvider>
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/product" element={<Products />} />
            <Route path="/signup" element={<SignupPage />} />
            <Route path="/login" element={<Loginpage />} />
          </Routes>
          <ToastContainer
            position="top-right"
            autoClose={4000}
            closeOnClick
            pauseOnFocusLoss
            draggable
            theme="colored"
          />
        </AuthProvider>
      </Router>
    </>
  );
}

export default App;
