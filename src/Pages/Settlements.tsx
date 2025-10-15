// import React, { useState } from "react";
// import axios from "axios";
// import { useNavigate, useLocation } from "react-router-dom"; // Added useLocation
// import bgImage from "../assets/images/image2.jpg";
// import logo from "../assets/images/image5.jpg";

// interface PartnerSummary {
//   id: number;
//   name: string;
//   totalRevenue?: number;
//   totalExpense?: number;
//   netBalance: number;
// }

// interface Settlement {
//   from: string;
//   to: string;
//   amount: number;
// }

// interface SettlementResponse {
//   dateRange: {
//     from: string;
//     to: string;
//   };
//   partnerBalances: PartnerSummary[];
//   settlements: Settlement[];
// }

// export const Settlements: React.FC = () => {
//   const [from, setFrom] = useState("");
//   const [to, setTo] = useState("");
//   const [result, setResult] = useState<SettlementResponse | null>(null);
//   const [loading, setLoading] = useState(false);
//   const [view, setView] = useState<"menu" | "table">("menu");
//   const [error, setError] = useState("");
//   const navigate = useNavigate();
//   const location = useLocation(); // Added to track current route

//   const calculateSettlement = async () => {
//     try {
//       setLoading(true);
//       setError("");
//       const queryParams = new URLSearchParams();
//       if (from) queryParams.append("from", from);
//       if (to) queryParams.append("to", to);
//       const url = `http://localhost:5291/api/settlements?${queryParams.toString() || ""}`;
//       const response = await axios.get<SettlementResponse>(url);
//       setResult(response.data);
//       setView("table");
//     } catch (err) {
//       console.error("Settlement API Error:", err);
//       setError("Failed to calculate settlements. Please try again.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="relative min-h-screen overflow-x-hidden">
//       {/* Navbar */}
//       <nav className="fixed top-0 left-0 w-full z-[9999] bg-black/60 backdrop-blur-md text-white px-6 py-4 flex justify-between items-center shadow-md font-[Poppins,sans-serif]">
//         <h1 className="text-lg md:text-xl font-extrabold flex items-center gap-2 tracking-wide">
//           <img src={logo} alt="Logo" className="w-8 h-8 rounded-full" />
//           Finance Sharing
//         </h1>
//         <div className="flex items-center gap-6 bg-transparent">
//           {[
//             { label: "Back", path: "/dashboard" },
//             { label: "Expense", path: "/expenses" },
//             { label: "Partner", path: "/partners" },
//             { label: "Revenue", path: "/revenues" },
//             { label: "Settlement", path: "/settlements" }, // Added Settlement button
//           ].map((btn, idx) => (
//             <button
//               key={idx}
//               onClick={() => navigate(btn.path)}
//               className={`relative text-white text-sm md:text-base font-semibold tracking-wide transition-all duration-200 
//                 ${location.pathname === btn.path ? "text-blue-300 after:w-full after:bg-blue-400" : "hover:text-blue-300 after:bg-blue-400"} 
//                 after:absolute after:left-0 after:bottom-[-2px] after:w-0 after:h-[2px] 
//                 hover:after:w-full after:transition-all after:duration-300`}
//             >
//               {btn.label}
//             </button>
//           ))}
//           <button
//             onClick={() => {
//               localStorage.clear();
//               navigate("/login");
//             }}
//             className="relative text-white text-sm md:text-base font-semibold tracking-wide transition-all duration-200 
//                        hover:text-red-400 after:absolute after:left-0 after:bottom-[-2px] after:w-0 after:h-[2px] after:bg-red-400 
//                        hover:after:w-full after:transition-all after:duration-300"
//           >
//             Logout
//           </button>
//         </div>
//       </nav>

//       {/* Background */}
//       <div
//         className="fixed inset-0 bg-cover bg-center bg-no-repeat"
//         style={{ backgroundImage: `url(${bgImage})` }}
//       />
//       <div className="fixed inset-0 bg-black/50 backdrop-blur-sm" />

//       {/* Main content */}
//       <div className="relative z-40 flex justify-center items-start pt-28 pb-10 px-4 sm:px-6 md:px-10">
//         <div className="w-full max-w-6xl bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl shadow-2xl p-6 md:p-8 text-white">
//           {/* MENU VIEW */}
//           {view === "menu" && (
//             <>
//               <h1 className="text-2xl md:text-3xl font-extrabold text-center mb-8 drop-shadow-lg">
//                 Settlement Dashboard
//               </h1>
//               <div className="bg-white/10 rounded-xl p-5">
//                 {error && (
//                   <div className="mb-4 p-3 bg-red-500/60 rounded-md">{error}</div>
//                 )}
//                 <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
//                   <div>
//                     <label className="block text-sm mb-1">From Date</label>
//                     <input
//                       type="date"
//                       value={from}
//                       onChange={(e) => setFrom(e.target.value)}
//                       className="w-full px-3 py-2 rounded-lg bg-white/20 border border-white/30 focus:ring-2 focus:ring-blue-400 outline-none text-white placeholder-gray-200"
//                     />
//                   </div>
//                   <div>
//                     <label className="block text-sm mb-1">To Date</label>
//                     <input
//                       type="date"
//                       value={to}
//                       onChange={(e) => setTo(e.target.value)}
//                       className="w-full px-3 py-2 rounded-lg bg-white/20 border border-white/30 focus:ring-2 focus:ring-blue-400 outline-none text-white placeholder-gray-200"
//                     />
//                   </div>
//                 </div>
//                 <button
//                   onClick={calculateSettlement}
//                   disabled={loading}
//                   className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-lg text-white font-semibold shadow-lg transition-transform hover:scale-[1.02] w-full"
//                 >
//                   {loading ? "Calculating..." : "Calculate Settlement"}
//                 </button>
//               </div>
//             </>
//           )}

//           {/* TABLE VIEW */}
//           {view === "table" && result && (
//             <>
//               <h1 className="text-2xl md:text-3xl font-extrabold text-center mb-8 drop-shadow-lg">
//                 Settlement Results
//               </h1>
//               <div className="bg-white/10 rounded-xl p-5">
//                 <p className="text-sm text-gray-200 mb-4">
//                   Period:{" "}
//                   {result.dateRange?.from
//                     ? new Date(result.dateRange.from).toLocaleDateString()
//                     : "N/A"}{" "}
//                   →{" "}
//                   {result.dateRange?.to
//                     ? new Date(result.dateRange.to).toLocaleDateString()
//                     : "N/A"}
//                 </p>
//                 <button
//                   onClick={() => setView("menu")}
//                   className="mb-6 px-4 py-2 bg-gray-600 hover:bg-gray-700 rounded-lg text-sm font-medium"
//                 >
//                   Back to Filter
//                 </button>

//                 {/* Partner Balances */}
//                 <div className="mb-8">
//                   <h2 className="text-lg font-semibold mb-3 text-blue-200">Partner Balances</h2>
//                   <div className="overflow-x-auto">
//                     <table className="w-full text-sm md:text-base border-collapse">
//                       <thead>
//                         <tr className="bg-white/20 text-left">
//                           <th className="p-2 md:p-3">Partner</th>
//                           <th className="p-2 md:p-3 text-right">Net Balance</th>
//                           <th className="p-2 md:p-3 text-center">Status</th>
//                         </tr>
//                       </thead>
//                       <tbody>
//                         {result.partnerBalances?.map((p) => (
//                           <tr key={p.id} className="border-b border-white/20">
//                             <td className="p-2 md:p-3">{p.name}</td>
//                             <td className="p-2 md:p-3 text-right">{p.netBalance.toFixed(2)}</td>
//                             <td className="p-2 md:p-3 text-center">
//                               {p.netBalance > 0
//                                 ? "Receivable"
//                                 : p.netBalance < 0
//                                 ? "Payable"
//                                 : "Settled"}
//                             </td>
//                           </tr>
//                         ))}
//                       </tbody>
//                     </table>
//                   </div>
//                 </div>

//                 {/* Settlements */}
//                 <div>
//                   <h2 className="text-lg font-semibold mb-3 text-blue-200">Transfers</h2>
//                   <div className="overflow-x-auto">
//                     <table className="w-full text-sm md:text-base border-collapse">
//                       <thead>
//                         <tr className="bg-white/20 text-left">
//                           <th className="p-2 md:p-3">From</th>
//                           <th className="p-2 md:p-3">To</th>
//                           <th className="p-2 md:p-3 text-right">Amount</th>
//                         </tr>
//                       </thead>
//                       <tbody>
//                         {result.settlements && result.settlements.length > 0 ? (
//                           result.settlements.map((s, idx) => (
//                             <tr key={idx} className="border-b border-white/20">
//                               <td className="p-2 md:p-3">{s.from}</td>
//                               <td className="p-2 md:p-3">{s.to}</td>
//                               <td className="p-2 md:p-3 text-right">{s.amount.toFixed(2)}</td>
//                             </tr>
//                           ))
//                         ) : (
//                           <tr>
//                             <td colSpan={3} className="text-center text-gray-300 p-4">
//                               All partners are settled 🎉
//                             </td>
//                           </tr>
//                         )}
//                       </tbody>
//                     </table>
//                   </div>
//                 </div>
//               </div>
//             </>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };
import React, { useState } from "react";
import axios from "axios";
import { useNavigate, useLocation } from "react-router-dom";
import bgImage from "../assets/images/image2.jpg";
import logo from "../assets/images/image5.jpg";

interface PartnerSummary {
  id: number;
  name: string;
  totalRevenue: number; // Made non-optional since backend always provides
  totalExpense: number; // Made non-optional since backend always provides
  netBalance: number;
  isActive: boolean; // Added isActive
}

interface Settlement {
  from: string;
  to: string;
  amount: number;
}

interface SettlementResponse {
  dateRange: {
    from: string;
    to: string;
  };
  partnerBalances: PartnerSummary[];
  settlements: Settlement[];
}

export const Settlements: React.FC = () => {
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [result, setResult] = useState<SettlementResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [view, setView] = useState<"menu" | "table">("menu");
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const location = useLocation();

  const calculateSettlement = async () => {
    if (from && to && new Date(from) > new Date(to)) {
      setError("From date cannot be later than to date.");
      return;
    }
    try {
      setLoading(true);
      setError("");
      const queryParams = new URLSearchParams();
      if (from) queryParams.append("from", from);
      if (to) queryParams.append("to", to);
      const url = `http://localhost:5291/api/settlements?${queryParams.toString() || ""}`;
      const response = await axios.get<SettlementResponse>(url);
      setResult(response.data);
      setView("table");
    } catch (err: any) {
      console.error("Settlement API Error:", err);
      const errorMessage = err.response?.data?.message
        ? `${err.response.data.message}: ${err.response.data.details || "No additional details"}`
        : "Failed to calculate settlements. Please check the server and try again.";
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen overflow-x-hidden">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 w-full z-[9999] bg-black/60 backdrop-blur-md text-white px-6 py-4 flex justify-between items-center shadow-md font-[Poppins,sans-serif]">
        <h1 className="text-lg md:text-xl font-extrabold flex items-center gap-2 tracking-wide">
          <img src={logo} alt="Logo" className="w-8 h-8 rounded-full" />
          Finance Sharing
        </h1>
        <div className="flex items-center gap-6 bg-transparent">
          {[
            { label: "Back", path: "/dashboard" },
            { label: "Expense", path: "/expenses" },
            { label: "Partner", path: "/partners" },
            { label: "Revenue", path: "/revenues" },
            { label: "Settlement", path: "/settlements" },
          ].map((btn, idx) => (
            <button
              key={idx}
              onClick={() => navigate(btn.path)}
              className={`relative text-white text-sm md:text-base font-semibold tracking-wide transition-all duration-200 
                ${location.pathname === btn.path ? "text-blue-300 after:w-full after:bg-blue-400" : "hover:text-blue-300 after:bg-blue-400"} 
                after:absolute after:left-0 after:bottom-[-2px] after:w-0 after:h-[2px] 
                hover:after:w-full after:transition-all after:duration-300`}
            >
              {btn.label}
            </button>
          ))}
          <button
            onClick={() => {
              localStorage.clear();
              navigate("/login");
            }}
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
      />
      <div className="fixed inset-0 bg-black/50 backdrop-blur-sm" />

      {/* Main content */}
      <div className="relative z-40 flex justify-center items-start pt-28 pb-10 px-4 sm:px-6 md:px-10">
        <div className="w-full max-w-6xl bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl shadow-2xl p-6 md:p-8 text-white">
          {/* MENU VIEW */}
          {view === "menu" && (
            <>
              <h1 className="text-2xl md:text-3xl font-extrabold text-center mb-8 drop-shadow-lg">
                Settlement Dashboard
              </h1>
              <div className="bg-white/10 rounded-xl p-5">
                {error && (
                  <div className="mb-4 p-3 bg-red-500/60 rounded-md">{error}</div>
                )}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                  <div>
                    <label className="block text-sm mb-1">From Date</label>
                    <input
                      type="date"
                      value={from}
                      onChange={(e) => setFrom(e.target.value)}
                      className="w-full px-3 py-2 rounded-lg bg-white/20 border border-white/30 focus:ring-2 focus:ring-blue-400 outline-none text-white placeholder-gray-200"
                    />
                  </div>
                  <div>
                    <label className="block text-sm mb-1">To Date</label>
                    <input
                      type="date"
                      value={to}
                      onChange={(e) => setTo(e.target.value)}
                      className="w-full px-3 py-2 rounded-lg bg-white/20 border border-white/30 focus:ring-2 focus:ring-blue-400 outline-none text-white placeholder-gray-200"
                    />
                  </div>
                </div>
                <button
                  onClick={calculateSettlement}
                  disabled={loading}
                  className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-lg text-white font-semibold shadow-lg transition-transform hover:scale-[1.02] w-full"
                >
                  {loading ? "Calculating..." : "Calculate Settlement"}
                </button>
              </div>
            </>
          )}

          {/* TABLE VIEW */}
          {view === "table" && result && (
            <>
              <h1 className="text-2xl md:text-3xl font-extrabold text-center mb-8 drop-shadow-lg">
                Settlement Results
              </h1>
              <div className="bg-white/10 rounded-xl p-5">
                <p className="text-sm text-gray-200 mb-4">
                  Period:{" "}
                  {result.dateRange?.from
                    ? new Date(result.dateRange.from).toLocaleDateString()
                    : "N/A"}{" "}
                  →{" "}
                  {result.dateRange?.to
                    ? new Date(result.dateRange.to).toLocaleDateString()
                    : "N/A"}
                </p>
                <button
                  onClick={() => setView("menu")}
                  className="mb-6 px-4 py-2 bg-gray-600 hover:bg-gray-700 rounded-lg text-sm font-medium"
                >
                  Back to Filter
                </button>

                {/* Partner Balances */}
                <div className="mb-8">
                  <h2 className="text-lg font-semibold mb-3 text-blue-200">Partner Balances</h2>
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm md:text-base border-collapse">
                      <thead>
                        <tr className="bg-white/20 text-left">
                          <th className="p-2 md:p-3">Partner</th>
                          <th className="p-2 md:p-3 text-right">Total Revenue</th>
                          <th className="p-2 md:p-3 text-right">Total Expense</th>
                          <th className="p-2 md:p-3 text-right">Net Balance</th>
                          <th className="p-2 md:p-3 text-center">Status</th>
                          <th className="p-2 md:p-3 text-center">Active</th>
                        </tr>
                      </thead>
                      <tbody>
                        {result.partnerBalances?.map((p) => (
                          <tr key={p.id} className="border-b border-white/20">
                            <td className="p-2 md:p-3">{p.name}</td>
                            <td className="p-2 md:p-3 text-right">{p.totalRevenue.toFixed(2)}</td>
                            <td className="p-2 md:p-3 text-right">{p.totalExpense.toFixed(2)}</td>
                            <td className="p-2 md:p-3 text-right">{p.netBalance.toFixed(2)}</td>
                            <td className="p-2 md:p-3 text-center">
                              {p.netBalance > 0
                                ? "Receivable"
                                : p.netBalance < 0
                                ? "Payable"
                                : "Settled"}
                            </td>
                            <td className="p-2 md:p-3 text-center">
                              {p.isActive ? "Active" : "Inactive"}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Settlements */}
                <div>
                  <h2 className="text-lg font-semibold mb-3 text-blue-200">Transfers</h2>
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm md:text-base border-collapse">
                      <thead>
                        <tr className="bg-white/20 text-left">
                          <th className="p-2 md:p-3">From</th>
                          <th className="p-2 md:p-3">To</th>
                          <th className="p-2 md:p-3 text-right">Amount</th>
                        </tr>
                      </thead>
                      <tbody>
                        {result.settlements && result.settlements.length > 0 ? (
                          result.settlements.map((s, idx) => (
                            <tr key={idx} className="border-b border-white/20">
                              <td className="p-2 md:p-3">{s.from}</td>
                              <td className="p-2 md:p-3">{s.to}</td>
                              <td className="p-2 md:p-3 text-right">{s.amount.toFixed(2)}</td>
                            </tr>
                          ))
                        ) : (
                          <tr>
                            <td colSpan={3} className="text-center text-gray-300 p-4">
                              All partners are settled 🎉
                            </td>
                          </tr>
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};