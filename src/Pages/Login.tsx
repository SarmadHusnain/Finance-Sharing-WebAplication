import { useState } from "react";
import { useNavigate } from "react-router-dom";
import bgImage from "../assets/images/Login.jpg";

export default function Login() {
  const [role, setRole] = useState("Admin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    try {
      const response = await fetch("http://localhost:5291/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password, type: role }),
      });

      if (!response.ok) throw new Error("Invalid credentials");

      const data = await response.json();

      //  Save user data
      localStorage.setItem("token", data.token);
      localStorage.setItem("role", data.role);
      localStorage.setItem("name", data.name);
      localStorage.setItem("userId", data.userId?.toString() || "");
      localStorage.setItem("isLoggedIn", "true");

      //  Redirect based on role
      if (data.role === "Admin") {
        navigate("/dashboard"); // 👑 Admin
      } else if (data.role === "Partner") {
        navigate("/partner-home"); // 🤝 Partner
      } else {
        navigate("/login"); // fallback
      }
    } catch (err) {
      console.error(err);
      setError("Login failed. Check your credentials.");
    }
  };

  return (
    <div
      className="flex justify-center items-center min-h-screen bg-cover bg-center relative"
      style={{ backgroundImage: `url(${bgImage})` }}
    >
      <div className="absolute inset-0 bg-black/50"></div>

      <form
        onSubmit={handleSubmit}
        className="relative z-10 bg-white/10 backdrop-blur-md shadow-2xl rounded-3xl p-10 w-[90%] max-w-md space-y-6 border border-white/20 animate-fadeIn"
      >
        <h2 className="text-4xl font-extrabold text-center text-white drop-shadow-lg">
          Welcome 
        </h2>
        <p className="text-center text-gray-200 text-sm mb-4 tracking-wide">
          Please login to continue
        </p>

        {/* Role Dropdown */}
        <div className="space-y-1">
          <label className="block text-sm font-semibold text-gray-200 uppercase tracking-wider">
            Select Role
          </label>
          <div className="relative">
            <select
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="w-full bg-white/20 text-white font-medium rounded-xl px-4 py-2 appearance-none focus:ring-2 focus:ring-blue-400 focus:outline-none transition-all duration-200 hover:bg-white/30 cursor-pointer"
            >
              <option value="Admin" className="text-black">
                  Admin
              </option>
              <option value="Partner" className="text-black">
                  Partner
              </option>
            </select>
            <span className="absolute right-3 top-3 text-white/70 pointer-events-none">
              ▼
            </span>
          </div>
        </div>

        {/* Email */}
        <div>
          <label className="block text-sm font-semibold text-gray-200 uppercase tracking-wider mb-1">
            Email
          </label>
          <input
            type="email"
            className="w-full bg-white/20 border border-white/30 rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400 text-white placeholder-gray-300 font-medium transition-all duration-200 hover:bg-white/30"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        {/* Password */}
        <div>
          <label className="block text-sm font-semibold text-gray-200 uppercase tracking-wider mb-1">
            Password
          </label>
          <input
            type="password"
            className="w-full bg-white/20 border border-white/30 rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400 text-white placeholder-gray-300 font-medium transition-all duration-200 hover:bg-white/30"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        {/* Error */}
        {error && <p className="text-red-400 text-center text-sm">{error}</p>}

        {/* Submit */}
        <button
          type="submit"
          className="w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white py-2 rounded-xl font-semibold shadow-lg hover:from-blue-600 hover:to-purple-700 transition-all duration-300 transform hover:scale-[1.03]"
        >
          Login
        </button>
      </form>
    </div>
  );
}
