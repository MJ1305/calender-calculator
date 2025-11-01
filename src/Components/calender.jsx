import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

export default function Calendar() {
  const [date, setDate] = useState(new Date());

  const month = date.toLocaleString("default", { month: "long" });
  const year = date.getFullYear();

  const daysInMonth = new Date(year, date.getMonth() + 1, 0).getDate();
  const firstDay = new Date(year, date.getMonth(), 1).getDay();

  const days = [];
  for (let i = 0; i < firstDay; i++) days.push(null);
  for (let i = 1; i <= daysInMonth; i++) days.push(i);

  const handleMonthChange = (direction) => {
    const newDate = new Date(date);
    newDate.setMonth(date.getMonth() + direction);
    setDate(newDate);
  };

  return (
    <div className="w-full max-w-sm mx-auto text-center">
      <div className="flex items-center justify-between mb-4">
        <button
          onClick={() => handleMonthChange(-1)}
          className="p-2 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-700"
        >
          <ChevronLeft />
        </button>
        <h2 className="text-xl font-semibold">
          {month} {year}
        </h2>
        <button
          onClick={() => handleMonthChange(1)}
          className="p-2 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-700"
        >
          <ChevronRight />
        </button>
      </div>

      <div className="grid grid-cols-7 gap-2 text-sm font-medium text-slate-600 dark:text-slate-300 mb-2">
        {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => (
          <div key={d}>{d}</div>
        ))}
      </div>

      {/* ✅ Calendar grid with fixed height to prevent layout jump */}
      <div
        className="grid grid-cols-7 gap-2 text-slate-800 dark:text-slate-100 transition-all duration-300"
        style={{ minHeight: "320px" }} // 👈 Keeps height consistent
      >
        <AnimatePresence mode="wait">
          {days.map((day, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className={`p-2 text-center rounded-lg ${
                day
                  ? "hover:bg-slate-200 dark:hover:bg-slate-700 cursor-pointer"
                  : "opacity-0 pointer-events-none"
              }`}
            >
              {day}
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
