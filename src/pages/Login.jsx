import { useState } from "react";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    login(email);
  };

  return (
    <div className="min-h-screen grid grid-cols-1 md:grid-cols-2">
      {/* LEFT - BRANDING */}
      <div className="hidden md:flex flex-col justify-center bg-gray-900 text-white px-16">
        <h1 className="text-3xl font-extrabold mb-4">Inventa</h1>
        <p className="text-gray-300 max-w-md leading-relaxed">
          Professional inventory management system to monitor products,
          stock levels, and business performance in real time.
        </p>

        <div className="mt-8 space-y-3 text-sm text-gray-400">
          <p>✔ Real-time inventory tracking</p>
          <p>✔ Clean analytics & reports</p>
          <p>✔ Secure role-based access</p>
        </div>
      </div>

      {/* RIGHT - LOGIN FORM */}
      <div className="flex items-center justify-center bg-gray-100 px-6">
        <div className="w-full max-w-md bg-white rounded-xl shadow-lg p-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-1">
            Sign in
          </h2>
          <p className="text-sm text-gray-500 mb-6">
            Enter your credentials to access the dashboard
          </p>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-gray-600 mb-1">
                Email address
              </label>
              <input
                type="email"
                placeholder="admin@company.com"
                className="w-full px-4 py-2.5 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-600 mb-1">
                Password
              </label>
              <input
                type="password"
                placeholder="••••••••"
                className="w-full px-4 py-2.5 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <button
              type="submit"
              className="w-full py-2.5 bg-indigo-600 text-white rounded-lg font-semibold hover:bg-indigo-700 transition"
            >
              Sign In
            </button>
          </form>

          <p className="mt-6 text-xs text-gray-400 text-center">
            © {new Date().getFullYear()} Inventa. All rights reserved.
          </p>
        </div>
      </div>
    </div>
  );
}
