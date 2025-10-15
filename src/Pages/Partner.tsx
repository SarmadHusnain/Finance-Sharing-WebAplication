import React, { useEffect, useState } from "react";
import api from "../services/api";
import { useNavigate, useLocation } from "react-router-dom"; // Added useLocation
import bgImage from "../assets/images/image2.jpg";
import logo from "../assets/images/image5.jpg";

interface Partner {
  id: number;
  name: string;
  email: string;
  role: string;
  dateJoined: string;
  isActive: boolean;
}

export default function Partners() {
  const [partners, setPartners] = useState<Partner[]>([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("Partner");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const location = useLocation(); // Added to track current route

  const fetchPartners = async () => {
    try {
      const res = await api.get<Partner[]>("/partners");
      setPartners(res.data.filter((p) => p.isActive));
    } catch (error) {
      console.error("Error fetching partners:", error);
    }
  };

  const addPartner = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !password) {
      alert("Please fill all fields!");
      return;
    }
    setLoading(true);
    try {
      await api.post("/partners", {
        name,
        email,
        passwordHash: password,
        role,
      });
      setName("");
      setEmail("");
      setPassword("");
      setRole("Partner");
      await fetchPartners();
    } catch (err: any) {
      alert(err.response?.data?.message || "Error adding partner");
    } finally {
      setLoading(false);
    }
  };

  const deletePartner = async (id: number) => {
    if (!window.confirm("Are you sure you want to delete this partner?")) return;
    try {
      await api.delete(`/partners/${id}`);
      await fetchPartners();
    } catch (error) {
      console.error("Error deleting partner:", error);
    }
  };

  useEffect(() => {
    fetchPartners();
  }, []);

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
            Manage Partners
          </h1>

          {/* Add Partner Form */}
          <div className="bg-white/10 rounded-xl p-5 mb-8">
            <h2 className="text-lg font-semibold mb-4 text-center text-blue-200">
              Add New Partner
            </h2>
            <form onSubmit={addPartner} className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <input
                type="text"
                placeholder="Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="p-3 rounded-lg bg-white/20 border border-white/30 placeholder-gray-300 text-white focus:outline-none focus:ring-2 focus:ring-blue-400"
                required
              />
              <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="p-3 rounded-lg bg-white/20 border border-white/30 placeholder-gray-300 text-white focus:outline-none focus:ring-2 focus:ring-blue-400"
                required
              />
              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="p-3 rounded-lg bg-white/20 border border-white/30 placeholder-gray-300 text-white focus:outline-none focus:ring-2 focus:ring-blue-400"
                required
              />
              <select
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className="p-3 rounded-lg bg-white/20 border border-white/30 text-white focus:outline-none focus:ring-2 focus:ring-blue-400"
              >
                <option value="Partner" className="text-black">
                  Partner
                </option>
                <option value="Admin" className="text-black">
                  Admin
                </option>
              </select>
              <button
                type="submit"
                disabled={loading}
                className="bg-blue-600 hover:bg-blue-700 px-5 py-3 rounded-lg font-semibold shadow-lg transition-transform hover:scale-[1.02]"
              >
                {loading ? "Adding..." : "Add Partner"}
              </button>
            </form>
          </div>

          {/* Partners Table */}
          <div className="bg-white/10 rounded-xl p-5 overflow-x-auto">
            <h2 className="text-lg font-semibold mb-3 text-blue-200">Partner List</h2>
            <table className="w-full text-sm md:text-base border-collapse">
              <thead>
                <tr className="bg-white/20 text-left">
                  <th className="p-2 md:p-3">Name</th>
                  <th className="p-2 md:p-3">Email</th>
                  <th className="p-2 md:p-3">Role</th>
                  <th className="p-2 md:p-3">Date Joined</th>
                  <th className="p-2 md:p-3 text-center">Actions</th>
                </tr>
              </thead>
              <tbody>
                {partners.length > 0 ? (
                  partners.map((p) => (
                    <tr key={p.id} className="border-b border-white/20">
                      <td className="p-2 md:p-3">{p.name}</td>
                      <td className="p-2 md:p-3">{p.email}</td>
                      <td className="p-2 md:p-3">{p.role}</td>
                      <td className="p-2 md:p-3">
                        {p.dateJoined ? new Date(p.dateJoined).toLocaleDateString() : "-"}
                      </td>
                      <td className="p-2 md:p-3 text-center">
                        <button
                          onClick={() => deletePartner(p.id)}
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
                      No partners found.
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
}