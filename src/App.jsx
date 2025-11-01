import { useState, useEffect } from "react";
import LocalTime from "./Components/localTime";
import Calendar from "./Components/calender";
import Calculator from "./Components/calculator";
import { Calculator as CalculatorIcon, Moon, Sun } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

function App() {
  const [showCalculator, setShowCalculator] = useState(false);
  const [theme, setTheme] = useState("light");

  // Load theme from localStorage or default to light
  useEffect(() => {
    const saved = localStorage.getItem("theme") || "light";
    setTheme(saved);
    document.documentElement.classList.toggle("dark", saved === "dark");
  }, []);

  // Toggle theme
  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);
    localStorage.setItem("theme", newTheme);
    document.documentElement.classList.toggle("dark", newTheme === "dark");
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 py-10 
      bg-slate-100 dark:bg-slate-900 transition-colors duration-500">

      {/* 🌗 Theme Toggle Button */}
      <motion.button
        onClick={toggleTheme}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        className="absolute top-6 right-6 p-3 rounded-full 
          bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-100 
          shadow-md hover:shadow-lg transition-all"
        aria-label="Toggle theme"
      >
        {theme === "light" ? (
          <Moon className="transition-transform duration-300" size={20} />
        ) : (
          <Sun className="transition-transform duration-300 rotate-180" size={20} />
        )}
      </motion.button>

      {/* 📅 Main Section */}
      <div className="flex flex-col md:flex-row gap-6 w-full max-w-6xl mt-16">
        {/* Local Time */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex-1 bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 
            shadow-md rounded-2xl p-6 flex items-center justify-center 
            transition-colors duration-500"
        >
          <LocalTime />
        </motion.div>

        {/* Calendar */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex-1 bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 
            shadow-md rounded-2xl p-6 flex items-center justify-center 
            transition-colors duration-500"
        >
          <Calendar />
        </motion.div>
      </div>

      {/* 🔢 Calculator Button */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="mt-10"
      >
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setShowCalculator(!showCalculator)}
          className="bg-slate-900 dark:bg-slate-200 text-white dark:text-slate-900 
            p-4 rounded-full hover:bg-slate-700 dark:hover:bg-slate-300 
            transition-all duration-300 shadow-lg"
        >
          <CalculatorIcon size={28} />
        </motion.button>
      </motion.div>

      {/* 🧮 Calculator Modal */}
      <AnimatePresence>
        {showCalculator && (
          <motion.div
            key="calc-modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/40 flex items-center justify-center z-50"
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0, y: 40 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.8, opacity: 0, y: 40 }}
              transition={{ duration: 0.3 }}
              className="bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 
                p-6 rounded-2xl shadow-2xl w-80 relative transition-colors duration-500"
            >
              <button
                onClick={() => setShowCalculator(false)}
                className="absolute top-2 right-3 text-slate-500 dark:text-slate-300 
                  hover:text-slate-900 dark:hover:text-white text-xl transition"
              >
                ✕
              </button>
              <Calculator theme={theme} />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
