import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

const timezones = [
  "Africa/Lagos",
  "America/New_York",
  "Europe/London",
  "Europe/Paris",
  "Asia/Tokyo",
  "Asia/Dubai",
  "Australia/Sydney",
  "America/Los_Angeles",
  "America/Sao_Paulo",
];

export default function LocalTime() {
  const [selectedZone, setSelectedZone] = useState("");
  const [time, setTime] = useState("");
  const [showList, setShowList] = useState(false);

  // ✅ Detect and set local timezone by default
  useEffect(() => {
    const localZone = Intl.DateTimeFormat().resolvedOptions().timeZone;
    setSelectedZone(localZone);
  }, []);

  // ✅ Update time every second (24-hour format)
  useEffect(() => {
    if (!selectedZone) return;

    const updateTime = () => {
      const now = new Date().toLocaleTimeString("en-GB", {
        timeZone: selectedZone,
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false, // 👈 24-hour format
      });
      setTime(now);
    };

    updateTime(); // Initialize immediately
    const interval = setInterval(updateTime, 1000);

    return () => clearInterval(interval);
  }, [selectedZone]);

  const handleZoneChange = (zone) => {
    setSelectedZone(zone);
    setShowList(false);
  };

  return (
    <div className="w-full max-w-sm text-center">
      <h2 className="text-2xl font-semibold mb-2">Current Time</h2>

      {/* Time display */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="text-4xl font-bold mb-2"
      >
        {time || "--:--:--"}
      </motion.div>

      {/* Timezone Display + Dropdown */}
      <div className="relative inline-block">
        <button
          onClick={() => setShowList((prev) => !prev)}
          className="text-slate-600 dark:text-slate-300 text-sm flex items-center justify-center gap-1 mx-auto hover:underline"
        >
          {selectedZone || "Detecting..."}
          <ChevronDown
            size={16}
            className={`transition-transform ${
              showList ? "rotate-180" : "rotate-0"
            }`}
          />
        </button>

        {/* Dropdown list */}
        <AnimatePresence>
          {showList && (
            <motion.ul
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="absolute left-1/2 transform -translate-x-1/2 mt-2 bg-white dark:bg-slate-800 shadow-lg rounded-xl p-2 z-50 w-56 max-h-60 overflow-y-auto text-left"
            >
              {timezones.map((zone) => (
                <li
                  key={zone}
                  onClick={() => handleZoneChange(zone)}
                  className={`px-3 py-2 rounded-lg cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors ${
                    zone === selectedZone
                      ? "bg-slate-200 dark:bg-slate-700 font-medium"
                      : ""
                  }`}
                >
                  {zone}
                </li>
              ))}
            </motion.ul>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
