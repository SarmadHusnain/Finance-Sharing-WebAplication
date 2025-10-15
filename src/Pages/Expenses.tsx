import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, useLocation } from "react-router-dom"; // Added useLocation
import bgImage from "../assets/images/image2.jpg";
import logo from "../assets/images/image5.jpg";

interface Partner {
  id: number;
  name: string;
  isActive: boolean;
}

interface Expense {
  id: number;
  description: string;
  date: string;
  amount: number;
  paidBy: string;
}

interface PartnerExpenseSummary {
  partnerName: string;
  totalPaid: number;
  totalShare: number;
  balance: number;
}

export const Expenses: React.FC = () => {
  const [partners, setPartners] = useState<Partner[]>([]);
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [partnerSummary, setPartnerSummary] = useState<PartnerExpenseSummary[]>([]);
  const [newExpense, setNewExpense] = useState({
    description: "",
    amount: 0,
    date: new Date().toISOString(),
    partnerId: 0,
  });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const location = useLocation(); // Added to track current route

  // Fetch active partners
  const fetchPartners = async () => {
    try {
      const response = await axios.get<Partner[]>("http://localhost:5291/api/partners");
      setPartners(response.data.filter((p) => p.isActive));
    } catch (error) {
      console.error("Error fetching partners:", error);
    }
  };

  // Fetch expenses
  const fetchExpenses = async () => {
    try {
      const response = await axios.get<Expense[]>("http://localhost:5291/api/expenses");
      setExpenses(response.data);
    } catch (error) {
      console.error("Error fetching expenses:", error);
    }
  };

  // Fetch partner summaries
  const fetchPartnerSummary = async () => {
    try {
      const response = await axios.get<PartnerExpenseSummary[]>(
        "http://localhost:5291/api/expenses/summary"
      );
      setPartnerSummary(response.data);
    } catch (error) {
      console.error("Error fetching partner summary:", error);
    }
  };

  useEffect(() => {
    fetchPartners();
    fetchExpenses();
    fetchPartnerSummary();
  }, []);

  // Add new expense
  const handleAddExpense = async () => {
    if (!newExpense.description || !newExpense.amount || !newExpense.partnerId) {
      alert("Please fill all fields!");
      return;
    }
    setLoading(true);
    try {
      const payload = { ...newExpense, date: new Date().toISOString() };
      await axios.post("http://localhost:5291/api/expenses", payload);
      setNewExpense({
        description: "",
        amount: 0,
        date: new Date().toISOString(),
        partnerId: 0,
      });
      await fetchExpenses();
      await fetchPartnerSummary();
    } catch (error) {
      console.error("Error adding expense:", error);
    } finally {
      setLoading(false);
    }
  };

  // Delete an expense
  const handleDeleteExpense = async (id: number) => {
    if (!window.confirm("Are you sure you want to delete this expense?")) return;
    try {
      await axios.delete(`http://localhost:5291/api/expenses/${id}`);
      await fetchExpenses();
      await fetchPartnerSummary();
    } catch (error) {
      console.error("Error deleting expense:", error);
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
            { label: "Settlement", path: "/settlements" }, // Added Settlement button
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

      {/* Main Content */}
      <div className="relative z-40 flex justify-center items-start pt-28 pb-10 px-4 sm:px-6 md:px-10">
        <div className="w-full max-w-6xl bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl shadow-2xl p-6 md:p-8 text-white">
          <h1 className="text-2xl md:text-3xl font-extrabold text-center mb-8 drop-shadow-lg">
            Manage Expenses
          </h1>

          {/* Add Expense Form */}
          <div className="bg-white/10 rounded-xl p-5 mb-8">
            <h2 className="text-lg font-semibold mb-4 text-center text-blue-200">
              Add New Expense
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <input
                type="text"
                placeholder="Description"
                value={newExpense.description}
                onChange={(e) => setNewExpense({ ...newExpense, description: e.target.value })}
                className="p-3 rounded-lg bg-white/20 border border-white/30 placeholder-gray-300 text-white focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
              <input
                type="number"
                inputMode="numeric"
                placeholder="Amount"
                value={newExpense.amount || ""}
                onChange={(e) => setNewExpense({ ...newExpense, amount: Number(e.target.value) })}
                className="border border-white/40 bg-transparent text-white p-2 rounded-lg placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400
                           [&::-webkit-outer-spin-button]:appearance-none
                           [&::-webkit-inner-spin-button]:appearance-none
                           [appearance:textfield]"
              />
              <select
                value={newExpense.partnerId}
                onChange={(e) => setNewExpense({ ...newExpense, partnerId: Number(e.target.value) })}
                className="p-3 rounded-lg bg-white/20 border border-white/30 text-white focus:outline-none focus:ring-2 focus:ring-blue-400"
              >
                <option value={0}>Select Partner</option>
                {partners.map((p) => (
                  <option key={p.id} value={p.id} className="text-black">
                    {p.name}
                  </option>
                ))}
              </select>
              <button
                onClick={handleAddExpense}
                disabled={loading}
                className="bg-blue-600 hover:bg-blue-700 px-5 py-3 rounded-lg font-semibold shadow-lg transition-transform hover:scale-[1.02]"
              >
                {loading ? "Adding..." : "Add Expense"}
              </button>
            </div>
          </div>

          {/* Expense List Table */}
          <div className="bg-white/10 rounded-xl p-5 mb-8 overflow-x-auto">
            <h2 className="text-lg font-semibold mb-3 text-blue-200">Expense List</h2>
            <table className="w-full text-sm md:text-base border-collapse">
              <thead>
                <tr className="bg-white/20 text-left">
                  <th className="p-2 md:p-3">Description</th>
                  <th className="p-2 md:p-3">Amount</th>
                  <th className="p-2 md:p-3">Paid By</th>
                  <th className="p-2 md:p-3">Date</th>
                  <th className="p-2 md:p-3 text-center">Actions</th>
                </tr>
              </thead>
              <tbody>
                {expenses.length > 0 ? (
                  expenses.map((exp) => (
                    <tr key={exp.id} className="border-b border-white/20">
                      <td className="p-2 md:p-3">{exp.description}</td>
                      <td className="p-2 md:p-3">{exp.amount}</td>
                      <td className="p-2 md:p-3">{exp.paidBy}</td>
                      <td className="p-2 md:p-3">
                        {exp.date ? new Date(exp.date).toLocaleDateString() : "-"}
                      </td>
                      <td className="p-2 md:p-3 text-center">
                        <button
                          onClick={() => handleDeleteExpense(exp.id)}
                          className="bg-red-600 hover:bg-red-700 px-3 py-1 rounded-md text-sm font-medium"
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={5} className="text-center text-gray-300 p-4">
                      No expenses found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Partner Totals Table */}
          <div className="bg-white/10 rounded-xl p-5 overflow-x-auto">
            <h2 className="text-lg font-semibold mb-3 text-blue-200">Partner Totals</h2>
            <table className="w-full text-sm md:text-base border-collapse">
              <thead>
                <tr className="bg-white/20 text-left">
                  <th className="p-2 md:p-3">Partner</th>
                  <th className="p-2 md:p-3">Total Paid</th>
                  <th className="p-2 md:p-3">Total Share</th>
                  <th className="p-2 md:p-3">Balance</th>
                </tr>
              </thead>
              <tbody>
                {partnerSummary.length > 0 ? (
                  partnerSummary.map((p) => (
                    <tr key={p.partnerName} className="border-b border-white/20">
                      <td className="p-2 md:p-3">{p.partnerName}</td>
                      <td className="p-2 md:p-3">{p.totalPaid.toFixed(2)}</td>
                      <td className="p-2 md:p-3">{p.totalShare.toFixed(2)}</td>
                      <td
                        className={`p-2 md:p-3 font-semibold ${
                          p.balance > 0
                            ? "text-green-400"
                            : p.balance < 0
                            ? "text-red-400"
                            : "text-gray-300"
                        }`}
                      >
                        {p.balance.toFixed(2)}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={4} className="text-center text-gray-300 p-4">
                      No partner data available.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};