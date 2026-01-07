import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./pages/Login.jsx";
import ProfileSetup from "./pages/ProfileSetup.jsx";
import Home from "./pages/Home.jsx";
import FindCPO from "./pages/FindCPO.jsx";
import Sessions from "./pages/Sessions.jsx";
import Payments from "./pages/Payments.jsx";
import Settings from "./pages/Settings.jsx";
import PrivateRoute from "./components/PrivateRoute.jsx";

function App() {
  return (
    <Router>
      <Routes>
        {/* Public Routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/profile-setup" element={<ProfileSetup />} />

        {/* Protected Routes */}
        <Route element={<PrivateRoute />}>
          <Route path="/home" element={<Home />} />
          <Route path="/find-cpo" element={<FindCPO />} />
          <Route path="/sessions" element={<Sessions />} />
          <Route path="/payments" element={<Payments />} />
          <Route path="/settings" element={<Settings />} />
        </Route>

        {/* Redirect root to login or home based on auth */}
        <Route path="/" element={<Login />} />
      </Routes>
    </Router>
  );
}

export default App;
