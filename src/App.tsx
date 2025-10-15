import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  Navigate,
  useLocation,
} from "react-router-dom";
import Partners from "./Pages/Partner";
import { Expenses } from "./Pages/Expenses";
import { Revenues } from "./Pages/Revenues";
import { Settlements } from "./Pages/Settlements";
import Login from "./Pages/Login";
import PartnerHome from "./Pages/PartnerHome";
import Dashboard from "./Pages/Dashboard"; 
import { ProtectedRoute } from "./Components/ProtectedRoute";

function Layout() {
  const location = useLocation();
  const hideNav = location.pathname === "/login";

  //  Handle logout
  const handleLogout = () => {
    localStorage.clear();
    window.location.href = "/login";
  };

  return (
    <>
      {!hideNav && (
        <nav className="bg-gray-900 text-white px-6 py-3 shadow-md flex justify-between items-center">
          <Link to="/" className="text-xl font-bold hover:text-blue-400">
            Finance Sharing
          </Link>
          <div className="flex space-x-6">
            <Link to="/partners" className="hover:text-blue-400">
              Partners
            </Link>
            <Link to="/expenses" className="hover:text-blue-400">
              Expenses
            </Link>
            <Link to="/revenues" className="hover:text-blue-400">
              Revenues
            </Link>
            <Link to="/settlements" className="hover:text-blue-400">
              Settlements
            </Link>
            <button
              onClick={handleLogout}
              className="hover:text-red-400 transition-colors"
            >
              Logout
            </button>
          </div>
        </nav>
      )}

      <Routes>
        {/* Default route */}
        <Route path="/" element={<Navigate to="/login" replace />} />

        {/* Public route */}
        <Route path="/login" element={<Login />} />

        {/* Protected routes */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/partner-home"
          element={
            <ProtectedRoute>
              <PartnerHome />
            </ProtectedRoute>
          }
        />

        <Route
          path="/partners"
          element={
            <ProtectedRoute>
              <Partners />
            </ProtectedRoute>
          }
        />
        <Route
          path="/expenses"
          element={
            <ProtectedRoute>
              <Expenses />
            </ProtectedRoute>
          }
        />
        <Route
          path="/revenues"
          element={
            <ProtectedRoute>
              <Revenues />
            </ProtectedRoute>
          }
        />
        <Route
          path="/settlements"
          element={
            <ProtectedRoute>
              <Settlements />
            </ProtectedRoute>
          }
        />

        {/* Catch-all redirect */}
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Layout />
    </BrowserRouter>
  );
}
