import { useNavigate } from "react-router-dom";
import bgImage from "../assets/images/image4.jpg"; // Assuming this is the intended background
import logo from "../assets/images/image5.jpg";

export default function Dashboard() {
  const navigate = useNavigate();

  // Logout function
  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  // Action buttons for the main content
  const actions = [
    { label: "Manage Partners", path: "/partners" },
    { label: "Manage Expenses", path: "/expenses" },
    { label: "Manage Revenues", path: "/revenues" },
    { label: "View Settlements", path: "/settlements" },
  ];

  return (
    <div className="relative min-h-screen overflow-x-hidden">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 w-full z-[9999] bg-black/60 backdrop-blur-md text-white px-6 py-4 flex justify-between items-center shadow-md font-[Poppins,sans-serif]">
        <h1 className="text-lg md:text-xl font-extrabold flex items-center gap-2 tracking-wide">
          <img src={logo} alt="Logo" className="w-8 h-8 rounded-full" />
          Finance Sharing
        </h1>
        <div className="flex items-center gap-6 bg-transparent">
          <button
            onClick={handleLogout}
            className="relative text-white text-sm md:text-base font-semibold tracking-wide transition-all duration-200 
                       hover:text-red-400 after:absolute after:left-0 after:bottom-[-2px] after:w-0 after:h-[2px] after:bg-red-400 
                       hover:after:w-full after:transition-all after:duration-300"
          >
            Logout
          </button>
        </div>
      </nav>

      {/* Background */}
      <div
        className="fixed inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${bgImage})` }}
        aria-hidden="true"
      />
      <div className="fixed inset-0 bg-black/50 backdrop-blur-sm" />

      {/* Main Content */}
      <main className="relative z-40 flex items-center justify-center min-h-screen pt-28 pb-10 px-4 sm:px-6 md:px-10">
        <div className="w-full max-w-6xl bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-6 md:p-8 text-center text-white shadow-2xl transition-all duration-300 hover:scale-[1.01]">
          <div className="flex justify-center mb-6">
            <img
              src={logo}
              alt="Logo"
              className="w-20 h-20 md:w-24 md:h-24 rounded-full border-4 border-white shadow-lg transition-transform duration-300 hover:scale-105"
            />
          </div>

          <h2 className="text-2xl md:text-3xl font-extrabold mb-4 drop-shadow-lg leading-snug">
            Welcome to Finance Sharing
          </h2>

          <p className="text-sm md:text-lg text-gray-200 leading-relaxed mb-8 px-4">
            Manage your entire financial ecosystem in one place — partners,
            expenses, revenues, and settlements. A secure and seamless dashboard
            built for modern business.
          </p>

          {/* Action Buttons with Transparent Style */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {actions.map((action) => (
              <button
                key={action.label}
                onClick={() => navigate(action.path)}
                className="bg-white/20 border border-white/30 text-white py-3 rounded-xl text-sm md:text-base font-semibold shadow-md transition-all duration-300 transform hover:bg-white/30 hover:scale-[1.07] hover:shadow-2xl"
              >
                {action.label}
              </button>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}