import DashboardLayout from "../layouts/DashboardLayout";
import StatCard from "../components/dashboard/StatCard";
import RecentOrders from "../components/dashboard/RecentOrders";
import {
  MdShoppingCart,
  MdAttachMoney,
  MdPeople,
  MdLocalShipping,
} from "react-icons/md";

const Dashboard = () => {
  const stats = [
    {
      title: "Total Orders",
      value: "1,245",
      icon: <MdShoppingCart />,
      color: "bg-blue-500",
    },
    {
      title: "Revenue",
      value: "₹18,750",
      icon: <MdAttachMoney />,
      color: "bg-emerald-500",
    },
    {
      title: "Active Users",
      value: "892",
      icon: <MdPeople />,
      color: "bg-orange-500",
    },
    {
      title: "Pending Deliveries",
      value: "76",
      icon: <MdLocalShipping />,
      color: "bg-red-500",
    },
  ];

  return (
    <DashboardLayout>
      {/* Heading */}
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-gray-800">Dashboard Overview</h2>

        <p className="text-gray-500 mt-2">Welcome back, Aman 👋</p>
      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
        {stats.map((item, index) => (
          <StatCard
            key={index}
            title={item.title}
            value={item.value}
            icon={item.icon}
            color={item.color}
          />
        ))}
      </div>
      <div className="min-w-0">
        <RecentOrders />
      </div>
    </DashboardLayout>
  );
};

export default Dashboard;
