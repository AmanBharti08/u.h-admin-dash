import { NavLink } from "react-router-dom";
import {
  MdDashboard,
  MdShoppingCart,
  MdInventory,
  MdSettings,
} from "react-icons/md";

const Sidebar = ({ sidebarOpen, setSidebarOpen }) => {
  return (
    <>
      <aside
        className={`
    fixed lg:static top-0 left-0 min-h-screen
    w-[250px] bg-white flex flex-col shadow-lg z-50
    transform transition-transform duration-300

    ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}

    lg:translate-x-0
  `}
      >
        {/* Logo */}
        <div className="p-6 text-3xl font-bold text-emerald-600">
          Urban Harvest
        </div>

        {/* Navigation */}
        <nav className="flex flex-col gap-2 p-4">
          <NavLink
            to="/dashboard"
            onClick={() => setSidebarOpen(false)}
            className={({ isActive }) =>
              `flex items-center gap-3 p-3 rounded-xl transition
    ${
      isActive
        ? "bg-emerald-500 text-white"
        : "hover:bg-emerald-50 text-gray-700"
    }`
            }
          >
            <MdDashboard size={22} />
            Dashboard
          </NavLink>

          <NavLink
            to="/products"
            onClick={() => setSidebarOpen(false)}
            className={({ isActive }) =>
              `flex items-center gap-3 p-3 rounded-xl transition
    ${
      isActive
        ? "bg-emerald-500 text-white"
        : "hover:bg-emerald-50 text-gray-700"
    }`
            }
          >
            <MdInventory size={22} />
            Products
          </NavLink>

          <NavLink
            to="/orders"
            onClick={() => setSidebarOpen(false)}
            className={({ isActive }) =>
              `flex items-center gap-3 p-3 rounded-xl transition
    ${
      isActive
        ? "bg-emerald-500 text-white"
        : "hover:bg-emerald-50 text-gray-700"
    }`
            }
          >
            <MdShoppingCart size={22} />
            Orders
          </NavLink>

          <NavLink
            to="/settings"
            onClick={() => setSidebarOpen(false)}
            className={({ isActive }) =>
              `flex items-center gap-3 p-3 rounded-xl transition
    ${
      isActive
        ? "bg-emerald-500 text-white"
        : "hover:bg-emerald-50 text-gray-700"
    }`
            }
          >
            <MdSettings size={22} />
            Settings
          </NavLink>
        </nav>
      </aside>
      {sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 bg-black/40 z-40 lg:hidden"
        />
      )}
    </>
  );
};

export default Sidebar;
