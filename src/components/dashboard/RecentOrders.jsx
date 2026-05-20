const orders = [
  {
    id: "#1024",
    customer: "Aman Sharma",
    product: "Fresh Salad Bowl",
    amount: "₹240",
    status: "Delivered",
  },
  {
    id: "#1025",
    customer: "Rahul Verma",
    product: "Organic Juice",
    amount: "₹180",
    status: "Pending",
  },
  {
    id: "#1026",
    customer: "Priya Singh",
    product: "Veggie Pizza",
    amount: "₹320",
    status: "Cancelled",
  },
  {
    id: "#1027",
    customer: "Karan Mehta",
    product: "Healthy Wrap",
    amount: "₹210",
    status: "Delivered",
  },
];

const RecentOrders = () => {
  return (
    <div className="bg-white rounded-2xl shadow-sm p-4 sm:p-4 mt-8 w-full max-w-full">

      {/* Heading */}
      <div className="flex items-center justify-between mb-6">

        <div>
          <h2 className="text-xl font-bold text-gray-800">
            Recent Orders
          </h2>

          <p className="text-gray-500 text-sm mt-1">
            Latest customer transactions
          </p>
        </div>

        <button className="text-sm bg-emerald-500 hover:bg-emerald-600 transition text-white px-4 py-2 rounded-lg">
          View All
        </button>

      </div>

      {/* Responsive Table Wrapper */}
      <div className="w-full  overflow-x-auto">

        <table className=" w-full">

          {/* Table Head */}
          <thead>

            <tr className="text-left border-b">

              <th className="pb-4 text-sm font-semibold text-gray-600">
                Order ID
              </th>

              <th className="pb-4 text-sm font-semibold text-gray-600">
                Customer
              </th>

              <th className="pb-4 text-sm font-semibold text-gray-600">
                Product
              </th>

              <th className="pb-4 text-sm font-semibold text-gray-600">
                Amount
              </th>

              <th className="pb-4 text-sm font-semibold text-gray-600">
                Status
              </th>

            </tr>

          </thead>

          {/* Table Body */}
          <tbody>

            {orders.map((order, index) => (

              <tr
                key={index}
                className="border-b last:border-none hover:bg-gray-50 transition"
              >

                <td className="py-4 font-medium text-gray-700">
                  {order.id}
                </td>

                <td className="py-4 text-gray-600">
                  {order.customer}
                </td>

                <td className="py-4 text-gray-600">
                  {order.product}
                </td>

                <td className="py-4 text-gray-700 font-medium">
                  {order.amount}
                </td>

                <td className="py-4">

                  <span
                    className={`px-3 py-1 rounded-full text-xs font-medium
                    ${
                      order.status === "Delivered"
                        ? "bg-green-100 text-green-700"
                        : order.status === "Pending"
                        ? "bg-yellow-100 text-yellow-700"
                        : "bg-red-100 text-red-700"
                    }`}
                  >
                    {order.status}
                  </span>

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </div>
  );
};

export default RecentOrders;