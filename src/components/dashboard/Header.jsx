import { MdNotifications } from "react-icons/md";
import { MdMenu } from "react-icons/md";

import { useDispatch } from "react-redux";
import { logout } from "../../redux/slices/authSlice";
import { useNavigate } from "react-router-dom";

const Header = ({ setSidebarOpen }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logout());
    navigate("/");
  };
  return (
    <header className="bg-white p-6  flex items-center justify-between lg:justify-end shadow-sm">
      {/* Title */}
      <button
        onClick={() => setSidebarOpen(true)}
        className="lg:hidden text-3xl text-gray-700"
      >
        <MdMenu />
      </button>

      {/* Right Section */}
      <div className="flex items-center gap-4">
        {/* Notification */}
        <button className="relative">
          <MdNotifications size={26} className="text-gray-600 cursor-pointer" />

          <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full"></span>
        </button>

        {/* Profile */}
        <div className="flex items-center gap-3">
          <img
            src="https://images.unsplash.com/photo-1633332755192-727a05c4013d?q=80&w=200"
            alt="profile"
            className="w-10 h-10 rounded-full"
          />

          <div>
            <p className="font-medium text-sm">Aman</p>
            <p className="text-xs text-gray-500">Admin</p>
          </div>
        </div>
        <button
          onClick={handleLogout}
          className="rounded-2xl bg-red-100 p-1 px-2 text-sm text-red-500 hover:text-red-600 mt-1 cursor-pointer"
        >
          Logout
        </button>
      </div>
    </header>
  );
};

export default Header;
