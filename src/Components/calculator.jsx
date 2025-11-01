import { useState } from "react";

export default function Calculator() {
  const [input, setInput] = useState("");

  const handleClick = (value) => {
    if (value === "=") {
      try {
        setInput(eval(input).toString());
      } catch {
        setInput("Error");
      }
    } else if (value === "C") {
      setInput("");
    } else {
      setInput(input + value);
    }
  };

  const buttons = [
    "7", "8", "9", "/",
    "4", "5", "6", "*",
    "1", "2", "3", "-",
    "0", ".", "C", "+",
    "=",
  ];

  return (
    <div className="w-full">
      <div className="mb-4 bg-slate-100 dark:bg-slate-700 p-3 rounded text-right 
        text-xl font-semibold text-slate-800 dark:text-white">
        {input || "0"}
      </div>
      <div className="grid grid-cols-4 gap-2">
        {buttons.map((btn, i) => (
          <button
            key={i}
            onClick={() => handleClick(btn)}
            className={`p-3 rounded-lg font-medium transition-all duration-300 
              ${btn === "=" 
                ? "col-span-4 bg-slate-900 text-white dark:bg-slate-200 dark:text-slate-900" 
                : "bg-slate-200 dark:bg-slate-700 text-slate-800 dark:text-white hover:bg-slate-300 dark:hover:bg-slate-600"
              }`}
          >
            {btn}
          </button>
        ))}
      </div>
    </div>
  );
}
