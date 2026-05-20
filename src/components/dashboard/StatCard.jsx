import { motion } from "framer-motion";

const StatCard = ({ title, value, icon, color }) => {
  return (
    <motion.div
      whileHover={{ scale: 1.03 }}
      className="bg-white rounded-2xl p-6 shadow-sm flex items-center justify-between"
    >

      <div>

        <p className="text-gray-500 text-sm mb-2">
          {title}
        </p>

        <h2 className="text-3xl font-bold text-gray-800">
          {value}
        </h2>

      </div>

      <div className={`${color} p-4 rounded-xl text-white text-3xl`}>
        {icon}
      </div>

    </motion.div>
  );
};

export default StatCard;