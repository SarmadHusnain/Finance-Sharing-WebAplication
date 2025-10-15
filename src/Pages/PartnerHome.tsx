// import React, { useState } from "react";
// import axios from "axios";
// import { useNavigate } from "react-router-dom";
// import bgImage from "../assets/images/image2.jpg";
// import logo from "../assets/images/image5.jpg";

// interface PartnerBalance {
//   id: number;
//   name: string;
//   totalRevenue: number;
//   totalExpense: number;
//   netBalance: number;
//   isActive: boolean;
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
//   partnerBalance: PartnerBalance;
//   settlements: Settlement[];
// }

// export default function PartnerHome() {
//   const partnerId = localStorage.getItem("userId");
//   const partnerName = localStorage.getItem("name");
//   const navigate = useNavigate();
//   const [showExpenseForm, setShowExpenseForm] = useState(false);
//   const [showRevenueForm, setShowRevenueForm] = useState(false);
//   const [showSettlementForm, setShowSettlementForm] = useState(false);
//   const [result, setResult] = useState<SettlementResponse | null>(null);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");

//   // Expense fields
//   const [expenseDescription, setExpenseDescription] = useState("");
//   const [expenseAmount, setExpenseAmount] = useState("");
//   const [expenseDate, setExpenseDate] = useState("");

//   // Revenue fields
//   const [revenueDescription, setRevenueDescription] = useState("");
//   const [revenueAmount, setRevenueAmount] = useState("");
//   const [revenueDate, setRevenueDate] = useState("");

//   // Settlement fields
//   const [from, setFrom] = useState("");
//   const [to, setTo] = useState("");

//   // =============== API: Add Expense ===============
//   const handleAddExpense = async (e: React.FormEvent) => {
//     e.preventDefault();
//     try {
//       const response = await fetch("http://localhost:5291/api/expenses", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({
//           description: expenseDescription,
//           amount: parseFloat(expenseAmount),
//           date: expenseDate,
//           partnerId: Number(partnerId),
//         }),
//       });
//       if (!response.ok) throw new Error("Failed to add expense");
//       alert("✅ Expense added successfully!");
//       setShowExpenseForm(false);
//       setExpenseDescription("");
//       setExpenseAmount("");
//       setExpenseDate("");
//     } catch (error) {
//       console.error(error);
//       alert("❌ Error adding expense");
//     }
//   };

//   // =============== API: Add Revenue ===============
//   const handleAddRevenue = async (e: React.FormEvent) => {
//     e.preventDefault();
//     try {
//       const response = await fetch("http://localhost:5291/api/revenues", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({
//           description: revenueDescription,
//           amount: parseFloat(revenueAmount),
//           date: revenueDate,
//           partnerId: Number(partnerId),
//         }),
//       });
//       if (!response.ok) throw new Error("Failed to add revenue");
//       alert("✅ Revenue added successfully!");
//       setShowRevenueForm(false);
//       setRevenueDescription("");
//       setRevenueAmount("");
//       setRevenueDate("");
//     } catch (error) {
//       console.error(error);
//       alert("❌ Error adding revenue");
//     }
//   };

//   // =============== API: Get User Settlement ===============
//   const calculateUserSettlement = async () => {
//     if (!partnerId) {
//       setError("User ID not found. Please log in again.");
//       return;
//     }
//     if (from && to && new Date(from) > new Date(to)) {
//       setError("From date cannot be later than to date.");
//       return;
//     }
//     try {
//       setLoading(true);
//       setError("");
//       const queryParams = new URLSearchParams();
//       if (from) queryParams.append("from", from);
//       if (to) queryParams.append("to", to);
//       const url = `http://localhost:5291/api/settlements/${partnerId}?${
//         queryParams.toString() || ""
//       }`;
//       const response = await axios.get<SettlementResponse>(url);
//       setResult(response.data);
//       setShowSettlementForm(false);
//     } catch (err: any) {
//       console.error("User Settlement API Error:", err);
//       const errorMessage = err.response?.data?.message
//         ? `${err.response.data.message}: ${
//             err.response.data.details || "No additional details"
//           }`
//         : "Failed to calculate user settlement. Please check the server and try again.";
//       setError(errorMessage);
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="relative min-h-screen overflow-x-hidden">
//       {/* Background */}
//       <div
//         className="fixed inset-0 bg-cover bg-center bg-no-repeat"
//         style={{ backgroundImage: `url(${bgImage})` }}
//       />
//       <div className="fixed inset-0 bg-black/50 backdrop-blur-sm" />

//       {/* Navbar */}
//       <nav className="fixed top-0 left-0 w-full z-[9999] bg-black/60 backdrop-blur-md text-white px-6 py-4 flex justify-between items-center shadow-md font-[Poppins,sans-serif]">
//         <h1 className="text-lg md:text-xl font-extrabold flex items-center gap-2 tracking-wide">
//           <img src={logo} alt="Logo" className="w-8 h-8 rounded-full" />
//           Finance Sharing
//         </h1>
//         <div className="flex items-center gap-6 bg-transparent">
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

//       {/* Main Content */}
//       <div className="relative z-40 flex justify-center items-start pt-28 pb-10 px-4 sm:px-6 md:px-10">
//         <div className="w-full max-w-6xl bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl shadow-2xl p-6 md:p-8 text-white">
//           <h1 className="text-2xl md:text-3xl font-extrabold text-center mb-8 drop-shadow-lg">
//             Welcome, {partnerName}
//           </h1>

//           {/* Action Buttons */}
//           <div className="flex flex-col md:flex-row justify-center gap-6 mb-6">
//             <button
//               onClick={() => setShowExpenseForm(true)}
//               className="bg-transparent border border-white/30 hover:bg-blue-600/20 px-6 py-3 rounded-lg font-semibold transition-all shadow-md hover:scale-[1.02] text-white hover:text-blue-300"
//             >
//               + Add Expense
//             </button>
//             <button
//               onClick={() => setShowRevenueForm(true)}
//               className="bg-transparent border border-white/30 hover:bg-green-600/20 px-6 py-3 rounded-lg font-semibold transition-all shadow-md hover:scale-[1.02] text-white hover:text-green-300"
//             >
//               + Add Revenue
//             </button>
//             <button
//               onClick={() => setShowSettlementForm(true)}
//               className="bg-transparent border border-white/30 hover:bg-purple-600/20 px-6 py-3 rounded-lg font-semibold transition-all shadow-md hover:scale-[1.02] text-white hover:text-purple-300"
//             >
//               View Settlement
//             </button>
//           </div>

//           {/* ---------------- Expense Form ---------------- */}
//           {showExpenseForm && (
//             <div className="mt-6 bg-white/20 backdrop-blur-lg border border-white/30 rounded-2xl p-6 text-white animate-fadeIn">
//               <h2 className="text-xl font-semibold mb-4 text-blue-200">
//                 Add New Expense
//               </h2>
//               <form onSubmit={handleAddExpense} className="space-y-4">
//                 <input
//                   type="text"
//                   placeholder="Description"
//                   className="w-full px-3 py-2 rounded-lg bg-white/20 border border-white/30 focus:ring-2 focus:ring-blue-400 outline-none placeholder-gray-300 text-white"
//                   value={expenseDescription}
//                   onChange={(e) => setExpenseDescription(e.target.value)}
//                   required
//                 />
//                 <input
//                   type="number"
//                   placeholder="Amount"
//                   className="w-full px-3 py-2 rounded-lg bg-white/20 border border-white/30 focus:ring-2 focus:ring-blue-400 outline-none placeholder-gray-300 text-white
//                              [&::-webkit-outer-spin-button]:appearance-none
//                              [&::-webkit-inner-spin-button]:appearance-none
//                              [appearance:textfield]"
//                   value={expenseAmount}
//                   onChange={(e) => setExpenseAmount(e.target.value)}
//                   required
//                 />
//                 <input
//                   type="date"
//                   className="w-full px-3 py-2 rounded-lg bg-white/20 border border-white/30 focus:ring-2 focus:ring-blue-400 outline-none text-white"
//                   value={expenseDate}
//                   onChange={(e) => setExpenseDate(e.target.value)}
//                   required
//                 />
//                 <div className="flex justify-between">
//                   <button
//                     type="submit"
//                     className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg font-semibold transition-all shadow-md hover:scale-[1.02]"
//                   >
//                     Submit
//                   </button>
//                   <button
//                     type="button"
//                     onClick={() => setShowExpenseForm(false)}
//                     className="bg-gray-500 hover:bg-gray-600 px-4 py-2 rounded-lg font-semibold transition-all shadow-md hover:scale-[1.02]"
//                   >
//                     Cancel
//                   </button>
//                 </div>
//               </form>
//             </div>
//           )}

//           {/* ---------------- Revenue Form ---------------- */}
//           {showRevenueForm && (
//             <div className="mt-6 bg-white/20 backdrop-blur-lg border border-white/30 rounded-2xl p-6 text-white animate-fadeIn">
//               <h2 className="text-xl font-semibold mb-4 text-green-200">
//                 Add New Revenue
//               </h2>
//               <form onSubmit={handleAddRevenue} className="space-y-4">
//                 <input
//                   type="text"
//                   placeholder="Description"
//                   className="w-full px-3 py-2 rounded-lg bg-white/20 border border-white/30 focus:ring-2 focus:ring-green-400 outline-none placeholder-gray-300 text-white"
//                   value={revenueDescription}
//                   onChange={(e) => setRevenueDescription(e.target.value)}
//                   required
//                 />
//                 <input
//                   type="number"
//                   placeholder="Amount"
//                   className="w-full px-3 py-2 rounded-lg bg-white/20 border border-white/30 focus:ring-2 focus:ring-green-400 outline-none placeholder-gray-300 text-white
//                              [&::-webkit-outer-spin-button]:appearance-none
//                              [&::-webkit-inner-spin-button]:appearance-none
//                              [appearance:textfield]"
//                   value={revenueAmount}
//                   onChange={(e) => setRevenueAmount(e.target.value)}
//                   required
//                 />
//                 <input
//                   type="date"
//                   className="w-full px-3 py-2 rounded-lg bg-white/20 border border-white/30 focus:ring-2 focus:ring-green-400 outline-none text-white"
//                   value={revenueDate}
//                   onChange={(e) => setRevenueDate(e.target.value)}
//                   required
//                 />
//                 <div className="flex justify-between">
//                   <button
//                     type="submit"
//                     className="bg-green-600 hover:bg-green-700 px-4 py-2 rounded-lg font-semibold transition-all shadow-md hover:scale-[1.02]"
//                   >
//                     Submit
//                   </button>
//                   <button
//                     type="button"
//                     onClick={() => setShowRevenueForm(false)}
//                     className="bg-gray-500 hover:bg-gray-600 px-4 py-2 rounded-lg font-semibold transition-all shadow-md hover:scale-[1.02]"
//                   >
//                     Cancel
//                   </button>
//                 </div>
//               </form>
//             </div>
//           )}

//           {/* ---------------- Settlement Form ---------------- */}
//           {showSettlementForm && (
//             <div className="mt-6 bg-white/20 backdrop-blur-lg border border-white/30 rounded-2xl p-6 text-white animate-fadeIn">
//               <h2 className="text-xl font-semibold mb-4 text-purple-200">
//                 View Your Settlement
//               </h2>
//               {error && (
//                 <div className="mb-4 p-3 bg-red-500/60 rounded-md">{error}</div>
//               )}
//               <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
//                 <div>
//                   <label className="block text-sm mb-1">From Date</label>
//                   <input
//                     type="date"
//                     value={from}
//                     onChange={(e) => setFrom(e.target.value)}
//                     className="w-full px-3 py-2 rounded-lg bg-white/20 border border-white/30 focus:ring-2 focus:ring-purple-400 outline-none text-white placeholder-gray-300"
//                   />
//                 </div>
//                 <div>
//                   <label className="block text-sm mb-1">To Date</label>
//                   <input
//                     type="date"
//                     value={to}
//                     onChange={(e) => setTo(e.target.value)}
//                     className="w-full px-3 py-2 rounded-lg bg-white/20 border border-white/30 focus:ring-2 focus:ring-purple-400 outline-none text-white placeholder-gray-300"
//                   />
//                 </div>
//               </div>
//               <div className="flex justify-between">
//                 <button
//                   onClick={calculateUserSettlement}
//                   disabled={loading}
//                   className="bg-purple-600 hover:bg-purple-700 px-4 py-2 rounded-lg font-semibold transition-all shadow-md hover:scale-[1.02]"
//                 >
//                   {loading ? "Calculating..." : "Calculate Settlement"}
//                 </button>
//                 <button
//                   type="button"
//                   onClick={() => setShowSettlementForm(false)}
//                   className="bg-gray-500 hover:bg-gray-600 px-4 py-2 rounded-lg font-semibold transition-all shadow-md hover:scale-[1.02]"
//                 >
//                   Cancel
//                 </button>
//               </div>
//             </div>
//           )}

//           {/* ---------------- Settlement Results ---------------- */}
//           {result && (
//             <div className="mt-6 bg-white/20 backdrop-blur-lg border border-white/30 rounded-2xl p-6 text-white animate-fadeIn">
//               <h2 className="text-xl font-semibold mb-4 text-purple-200">
//                 Your Settlement Details
//               </h2>
//               <p className="text-sm text-gray-200 mb-4">
//                 Period:{" "}
//                 {result.dateRange?.from
//                   ? new Date(result.dateRange.from).toLocaleDateString()
//                   : "N/A"}{" "}
//                 →{" "}
//                 {result.dateRange?.to
//                   ? new Date(result.dateRange.to).toLocaleDateString()
//                   : "N/A"}
//               </p>
//               <button
//                 onClick={() => setResult(null)}
//                 className="mb-6 px-4 py-2 bg-gray-600 hover:bg-gray-700 rounded-lg text-sm font-medium transition-all shadow-md hover:scale-[1.02]"
//               >
//                 Back to Input
//               </button>
//               {/* User Balance */}
//               <div className="mb-8">
//                 <h3 className="text-lg font-semibold mb-3 text-purple-200">
//                   Your Balance
//                 </h3>
//                 <div className="overflow-x-auto">
//                   <table className="w-full text-sm md:text-base border-collapse">
//                     <thead>
//                       <tr className="bg-white/20 text-left">
//                         <th className="p-2 md:p-3">Partner</th>
//                         <th className="p-2 md:p-3 text-right">Total Revenue</th>
//                         <th className="p-2 md:p-3 text-right">Total Expense</th>
//                         <th className="p-2 md:p-3 text-right">Net Balance</th>
//                         <th className="p-2 md:p-3 text-center">Status</th>
//                         <th className="p-2 md:p-3 text-center">Active</th>
//                       </tr>
//                     </thead>
//                     <tbody>
//                       <tr className="border-b border-white/20">
//                         <td className="p-2 md:p-3">
//                           {result.partnerBalance.name}
//                         </td>
//                         <td className="p-2 md:p-3 text-right">
//                           {result.partnerBalance.totalRevenue.toFixed(2)}
//                         </td>
//                         <td className="p-2 md:p-3 text-right">
//                           {result.partnerBalance.totalExpense.toFixed(2)}
//                         </td>
//                         <td className="p-2 md:p-3 text-right">
//                           {result.partnerBalance.netBalance.toFixed(2)}
//                         </td>
//                         <td className="p-2 md:p-3 text-center">
//                           {result.partnerBalance.netBalance > 0
//                             ? "Receivable"
//                             : result.partnerBalance.netBalance < 0
//                             ? "Payable"
//                             : "Settled"}
//                         </td>
//                         <td className="p-2 md:p-3 text-center">
//                           {result.partnerBalance.isActive
//                             ? "Active"
//                             : "Inactive"}
//                         </td>
//                       </tr>
//                     </tbody>
//                   </table>
//                 </div>
//               </div>
//               {/* Transfers */}
//               <div>
//                 <h3 className="text-lg font-semibold mb-3 text-purple-200">
//                   Transfers
//                 </h3>
//                 <div className="overflow-x-auto">
//                   <table className="w-full text-sm md:text-base border-collapse">
//                     <thead>
//                       <tr className="bg-white/20 text-left">
//                         <th className="p-2 md:p-3">From</th>
//                         <th className="p-2 md:p-3">To</th>
//                         <th className="p-2 md:p-3 text-right">Amount</th>
//                       </tr>
//                     </thead>
//                     <tbody>
//                       {result.settlements && result.settlements.length > 0 ? (
//                         result.settlements.map((s, idx) => (
//                           <tr key={idx} className="border-b border-white/20">
//                             <td className="p-2 md:p-3">{s.from}</td>
//                             <td className="p-2 md:p-3">{s.to}</td>
//                             <td className="p-2 md:p-3 text-right">
//                               {s.amount.toFixed(2)}
//                             </td>
//                           </tr>
//                         ))
//                       ) : (
//                         <tr>
//                           <td
//                             colSpan={3}
//                             className="text-center text-gray-300 p-4"
//                           >
//                             No settlements for you 🎉
//                           </td>
//                         </tr>
//                       )}
//                     </tbody>
//                   </table>
//                 </div>
//               </div>
//             </div>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// }
import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import bgImage from "../assets/images/image2.jpg";
import logo from "../assets/images/image5.jpg";

interface PartnerBalance {
  id: number;
  name: string;
  totalRevenue: number;
  totalExpense: number;
  netBalance: number;
  isActive: boolean;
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
  partnerBalance: PartnerBalance;
  settlements: Settlement[];
}

export default function PartnerHome() {
  const partnerId = localStorage.getItem("userId");
  const partnerName = localStorage.getItem("name");
  const navigate = useNavigate();
  const [showExpenseForm, setShowExpenseForm] = useState(false);
  const [showRevenueForm, setShowRevenueForm] = useState(false);
  const [showSettlementForm, setShowSettlementForm] = useState(false);
  const [result, setResult] = useState<SettlementResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  // Expense fields
  const [expenseDescription, setExpenseDescription] = useState("");
  const [expenseAmount, setExpenseAmount] = useState("");
  const [expenseDate, setExpenseDate] = useState("");
  // Revenue fields
  const [revenueDescription, setRevenueDescription] = useState("");
  const [revenueAmount, setRevenueAmount] = useState("");
  const [revenueDate, setRevenueDate] = useState("");
  // Settlement fields
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");

  // =============== API: Add Expense ===============
  const handleAddExpense = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const response = await fetch("http://localhost:5291/api/expenses", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          description: expenseDescription,
          amount: parseFloat(expenseAmount),
          date: expenseDate,
          partnerId: Number(partnerId),
        }),
      });
      if (!response.ok) throw new Error("Failed to add expense");
      alert("✅ Expense added successfully!");
      setShowExpenseForm(false);
      setExpenseDescription("");
      setExpenseAmount("");
      setExpenseDate("");
    } catch (error) {
      console.error(error);
      alert("❌ Error adding expense");
    }
  };

  // =============== API: Add Revenue ===============
  const handleAddRevenue = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const response = await fetch("http://localhost:5291/api/revenues", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          description: revenueDescription,
          amount: parseFloat(revenueAmount),
          date: revenueDate,
          partnerId: Number(partnerId),
        }),
      });
      if (!response.ok) throw new Error("Failed to add revenue");
      alert("✅ Revenue added successfully!");
      setShowRevenueForm(false);
      setRevenueDescription("");
      setRevenueAmount("");
      setRevenueDate("");
    } catch (error) {
      console.error(error);
      alert("❌ Error adding revenue");
    }
  };

  // =============== API: Get User Settlement ===============
  const calculateUserSettlement = async () => {
    if (!partnerId) {
      setError("User ID not found. Please log in again.");
      return;
    }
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
      const url = `http://localhost:5291/api/settlements/${partnerId}?${
        queryParams.toString() || ""
      }`;
      const response = await axios.get<SettlementResponse>(url);
      setResult(response.data);
      setShowSettlementForm(false);
    } catch (err: any) {
      console.error("User Settlement API Error:", err);
      const errorMessage = err.response?.data?.message
        ? `${err.response.data.message}: ${
            err.response.data.details || "No additional details"
          }`
        : "Failed to calculate user settlement. Please check the server and try again.";
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen overflow-x-hidden">
      {/* Background */}
      <div
        className="fixed inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${bgImage})` }}
      />
      <div className="fixed inset-0 bg-black/50 backdrop-blur-sm" />
      {/* Navbar */}
      <nav className="fixed top-0 left-0 w-full z-[9999] bg-black/60 backdrop-blur-md text-white px-6 py-4 flex justify-between items-center shadow-md font-[Poppins,sans-serif]">
        <h1 className="text-lg md:text-xl font-extrabold flex items-center gap-2 tracking-wide">
          <img src={logo} alt="Logo" className="w-8 h-8 rounded-full" />
          Finance Sharing
        </h1>
        <div className="flex items-center gap-6 bg-transparent">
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
      {/* Main Content */}
      <div className="relative z-40 flex justify-center items-start pt-28 pb-10 px-4 sm:px-6 md:px-10">
        <div className="w-full max-w-6xl bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl shadow-2xl p-6 md:p-8 text-white">
          <h1 className="text-2xl md:text-3xl font-extrabold text-center mb-8 drop-shadow-lg">
            Welcome, {partnerName}
          </h1>
          {/* Action Buttons */}
          <div className="flex flex-col md:flex-row justify-center gap-6 mb-6">
            <button
              onClick={() => {
                setShowExpenseForm((prev) => !prev);
                setShowRevenueForm(false);
                setShowSettlementForm(false);
              }}
              className="bg-transparent border border-white/30 hover:bg-blue-600/20 px-6 py-3 rounded-lg font-semibold transition-all shadow-md hover:scale-[1.02] text-white hover:text-blue-300"
            >
              + Add Expense
            </button>
            <button
              onClick={() => {
                setShowRevenueForm((prev) => !prev);
                setShowExpenseForm(false);
                setShowSettlementForm(false);
              }}
              className="bg-transparent border border-white/30 hover:bg-green-600/20 px-6 py-3 rounded-lg font-semibold transition-all shadow-md hover:scale-[1.02] text-white hover:text-green-300"
            >
              + Add Revenue
            </button>
            <button
              onClick={() => {
                setShowSettlementForm((prev) => !prev);
                setShowExpenseForm(false);
                setShowRevenueForm(false);
              }}
              className="bg-transparent border border-white/30 hover:bg-purple-600/20 px-6 py-3 rounded-lg font-semibold transition-all shadow-md hover:scale-[1.02] text-white hover:text-purple-300"
            >
              View Settlement
            </button>
          </div>
          {/* ---------------- Expense Form ---------------- */}
          {showExpenseForm && (
            <div className="mt-6 bg-white/20 backdrop-blur-lg border border-white/30 rounded-2xl p-6 text-white animate-fadeIn">
              <h2 className="text-xl font-semibold mb-4 text-blue-200">
                Add New Expense
              </h2>
              <form onSubmit={handleAddExpense} className="space-y-4">
                <input
                  type="text"
                  placeholder="Description"
                  className="w-full px-3 py-2 rounded-lg bg-white/20 border border-white/30 focus:ring-2 focus:ring-blue-400 outline-none placeholder-gray-300 text-white"
                  value={expenseDescription}
                  onChange={(e) => setExpenseDescription(e.target.value)}
                  required
                />
                <input
                  type="number"
                  placeholder="Amount"
                  className="w-full px-3 py-2 rounded-lg bg-white/20 border border-white/30 focus:ring-2 focus:ring-blue-400 outline-none placeholder-gray-300 text-white
                             [&::-webkit-outer-spin-button]:appearance-none
                             [&::-webkit-inner-spin-button]:appearance-none
                             [appearance:textfield]"
                  value={expenseAmount}
                  onChange={(e) => setExpenseAmount(e.target.value)}
                  required
                />
                <input
                  type="date"
                  className="w-full px-3 py-2 rounded-lg bg-white/20 border border-white/30 focus:ring-2 focus:ring-blue-400 outline-none text-white"
                  value={expenseDate}
                  onChange={(e) => setExpenseDate(e.target.value)}
                  required
                />
                <div className="flex justify-between">
                  <button
                    type="submit"
                    className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg font-semibold transition-all shadow-md hover:scale-[1.02]"
                  >
                    Submit
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowExpenseForm(false)}
                    className="bg-gray-500 hover:bg-gray-600 px-4 py-2 rounded-lg font-semibold transition-all shadow-md hover:scale-[1.02]"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          )}
          {/* ---------------- Revenue Form ---------------- */}
          {showRevenueForm && (
            <div className="mt-6 bg-white/20 backdrop-blur-lg border border-white/30 rounded-2xl p-6 text-white animate-fadeIn">
              <h2 className="text-xl font-semibold mb-4 text-green-200">
                Add New Revenue
              </h2>
              <form onSubmit={handleAddRevenue} className="space-y-4">
                <input
                  type="text"
                  placeholder="Description"
                  className="w-full px-3 py-2 rounded-lg bg-white/20 border border-white/30 focus:ring-2 focus:ring-green-400 outline-none placeholder-gray-300 text-white"
                  value={revenueDescription}
                  onChange={(e) => setRevenueDescription(e.target.value)}
                  required
                />
                <input
                  type="number"
                  placeholder="Amount"
                  className="w-full px-3 py-2 rounded-lg bg-white/20 border border-white/30 focus:ring-2 focus:ring-green-400 outline-none placeholder-gray-300 text-white
                             [&::-webkit-outer-spin-button]:appearance-none
                             [&::-webkit-inner-spin-button]:appearance-none
                             [appearance:textfield]"
                  value={revenueAmount}
                  onChange={(e) => setRevenueAmount(e.target.value)}
                  required
                />
                <input
                  type="date"
                  className="w-full px-3 py-2 rounded-lg bg-white/20 border border-white/30 focus:ring-2 focus:ring-green-400 outline-none text-white"
                  value={revenueDate}
                  onChange={(e) => setRevenueDate(e.target.value)}
                  required
                />
                <div className="flex justify-between">
                  <button
                    type="submit"
                    className="bg-green-600 hover:bg-green-700 px-4 py-2 rounded-lg font-semibold transition-all shadow-md hover:scale-[1.02]"
                  >
                    Submit
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowRevenueForm(false)}
                    className="bg-gray-500 hover:bg-gray-600 px-4 py-2 rounded-lg font-semibold transition-all shadow-md hover:scale-[1.02]"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          )}
          {/* ---------------- Settlement Form ---------------- */}
          {showSettlementForm && (
            <div className="mt-6 bg-white/20 backdrop-blur-lg border border-white/30 rounded-2xl p-6 text-white animate-fadeIn">
              <h2 className="text-xl font-semibold mb-4 text-purple-200">
                View Your Settlement
              </h2>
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
                    className="w-full px-3 py-2 rounded-lg bg-white/20 border border-white/30 focus:ring-2 focus:ring-purple-400 outline-none text-white placeholder-gray-300"
                  />
                </div>
                <div>
                  <label className="block text-sm mb-1">To Date</label>
                  <input
                    type="date"
                    value={to}
                    onChange={(e) => setTo(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg bg-white/20 border border-white/30 focus:ring-2 focus:ring-purple-400 outline-none text-white placeholder-gray-300"
                  />
                </div>
              </div>
              <div className="flex justify-between">
                <button
                  onClick={calculateUserSettlement}
                  disabled={loading}
                  className="bg-purple-600 hover:bg-purple-700 px-4 py-2 rounded-lg font-semibold transition-all shadow-md hover:scale-[1.02]"
                >
                  {loading ? "Calculating..." : "Calculate Settlement"}
                </button>
                <button
                  type="button"
                  onClick={() => setShowSettlementForm(false)}
                  className="bg-gray-500 hover:bg-gray-600 px-4 py-2 rounded-lg font-semibold transition-all shadow-md hover:scale-[1.02]"
                >
                  Cancel
                </button>
              </div>
            </div>
          )}
          {/* ---------------- Settlement Results ---------------- */}
          {result && (
            <div className="mt-6 bg-white/20 backdrop-blur-lg border border-white/30 rounded-2xl p-6 text-white animate-fadeIn">
              <h2 className="text-xl font-semibold mb-4 text-purple-200">
                Your Settlement Details
              </h2>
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
                onClick={() => setResult(null)}
                className="mb-6 px-4 py-2 bg-gray-600 hover:bg-gray-700 rounded-lg text-sm font-medium transition-all shadow-md hover:scale-[1.02]"
              >
                Back to Input
              </button>
              {/* User Balance */}
              <div className="mb-8">
                <h3 className="text-lg font-semibold mb-3 text-purple-200">
                  Your Balance
                </h3>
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
                      <tr className="border-b border-white/20">
                        <td className="p-2 md:p-3">
                          {result.partnerBalance.name}
                        </td>
                        <td className="p-2 md:p-3 text-right">
                          {result.partnerBalance.totalRevenue.toFixed(2)}
                        </td>
                        <td className="p-2 md:p-3 text-right">
                          {result.partnerBalance.totalExpense.toFixed(2)}
                        </td>
                        <td className="p-2 md:p-3 text-right">
                          {result.partnerBalance.netBalance.toFixed(2)}
                        </td>
                        <td className="p-2 md:p-3 text-center">
                          {result.partnerBalance.netBalance > 0
                            ? "Receivable"
                            : result.partnerBalance.netBalance < 0
                            ? "Payable"
                            : "Settled"}
                        </td>
                        <td className="p-2 md:p-3 text-center">
                          {result.partnerBalance.isActive
                            ? "Active"
                            : "Inactive"}
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              {/* Transfers */}
              <div>
                <h3 className="text-lg font-semibold mb-3 text-purple-200">
                  Transfers
                </h3>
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
                            <td className="p-2 md:p-3 text-right">
                              {s.amount.toFixed(2)}
                            </td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td
                            colSpan={3}
                            className="text-center text-gray-300 p-4"
                          >
                            No settlements for you 🎉
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}