import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { User, Settings, LogOut, ChevronDown } from "lucide-react";

export default function Navbar() {
  const { logout, user } = useAuth();
  const [open, setOpen] = useState(false);

  return (
    <header className="h-16 bg-white border-b shadow-sm flex items-center justify-between px-6">
      {/* LEFT */}
      <div>
        <h1 className="text-lg font-semibold text-gray-800">
          Inventory Dashboard
        </h1>
        <p className="text-xs text-gray-500">
          Inventory Management System
        </p>
      </div>

      {/* RIGHT */}
      <div className="relative">
        <button
          onClick={() => setOpen(!open)}
          className="flex items-center gap-3 rounded-lg px-3 py-2 hover:bg-gray-100 transition duration-200"
        >
          {/* AVATAR */}
          <div className="h-9 w-9 rounded-full bg-indigo-600 flex items-center justify-center text-white font-semibold text-sm shadow">
            {user?.email?.charAt(0).toUpperCase() || "U"}
          </div>

          <span className="text-sm font-medium text-gray-700">
            {user?.email || "User"}
          </span>

          <ChevronDown
            className={`w-4 h-4 text-gray-500 transition-transform ${
              open ? "rotate-180" : ""
            }`}
          />
        </button>

        {/* DROPDOWN */}
        {open && (
          <div className="absolute right-0 mt-2 w-48 bg-white border rounded-lg shadow-lg py-1 z-50 animate-fadeIn">
            <button className="w-full flex items-center gap-3 px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 transition">
              <User className="w-4 h-4" />
              Profile
            </button>

            <button className="w-full flex items-center gap-3 px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 transition">
              <Settings className="w-4 h-4" />
              Settings
            </button>

            <div className="my-1 border-t border-gray-200" />

            <button
              onClick={logout}
              className="w-full flex items-center gap-3 px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition"
            >
              <LogOut className="w-4 h-4" />
              Logout
            </button>
          </div>
        )}
      </div>
    </header>
  );
}
