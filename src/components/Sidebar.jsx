import { Link, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  Package,
  FileBarChart,
  Users,
} from "lucide-react";

export default function Sidebar() {
  const location = useLocation();

  const menu = [
    { name: "Dashboard", path: "/dashboard", icon: LayoutDashboard },
    { name: "Products", path: "/products", icon: Package },
    { name: "Reports", path: "/reports", icon: FileBarChart },
    { name: "Users", path: "/users", icon: Users },
  ];

  return (
    <aside className="w-64 h-screen bg-indigo-50 border-r fixed flex flex-col shadow-md">
      {/* LOGO */}
      <div className="h-16 flex items-center px-6 border-b border-indigo-100">
        <span className="text-2xl font-extrabold text-indigo-600">
          Inventa
        </span>
      </div>

      {/* MENU */}
      <nav className="flex-1 px-4 py-6 space-y-2">
        {menu.map((item) => {
          const isActive = location.pathname === item.path;
          const Icon = item.icon;

          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition
                ${isActive
                  ? "bg-indigo-600 text-white shadow-lg"
                  : "text-gray-700 hover:bg-indigo-100 hover:text-indigo-600"}
              `}
            >
              <Icon
                className={`w-5 h-5 transition ${
                  isActive ? "text-white" : "text-indigo-500"
                }`}
              />
              {item.name}
            </Link>
          );
        })}
      </nav>

      {/* FOOTER */}
      <div className="px-6 py-4 border-t border-indigo-100 text-xs text-gray-500">
        © {new Date().getFullYear()} Inventa
      </div>
    </aside>
  );
}
