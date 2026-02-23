import {
  ChartBarStacked,
  LayoutDashboard,
  LayoutDashboardIcon,
  ShoppingBasket,
} from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";
import { supabase } from "../../../services/supabaseClient";

export default function AdminSidebar() {
  const navigate = useNavigate();
  const location = useLocation();

  const menuItems = [
    {
      label: "Products",
      icon: ShoppingBasket,
      path: "/admin/products",
    },
    {
      label: "Categories",
      icon: ChartBarStacked,
      path: "/admin/categories",
    },
  ];

  
  const isActive = (path: string) => location.pathname.startsWith(path);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate("/login", { replace: true });
  };

  return (
    <div className="w-[20%] shadow-2xl h-screen p-4 relative">
      {/* Title */}
      <div className="text-3xl font-bold mb-6 flex gap-4 items-center">
        <LayoutDashboard />
        <p> Admin Dash</p>
      </div>

      {/* Menu */}
      <div className="space-y-2">
        {menuItems.map((item, index) => {
          const Icon = item.icon;

          return (
            <div
              key={index}
              onClick={() => navigate(item.path)}
              className={`flex gap-4 items-center p-3 rounded cursor-pointer transition ${
                isActive(item.path)
                  ? "bg-green-300 text-black    "
                  : "hover:bg-gray-100"
              }`}
            >
              <Icon />
              <p>{item.label}</p>
            </div>
          );
        })}
      </div>

      {/* Logout */}
      <button
        onClick={handleLogout}
        className="bg-red-500 w-[80%] py-3 absolute bottom-4 left-7 rounded-md"
      >
        Logout
      </button>
    </div>
  );
}
