// "use client";
// import { createContext, useContext, useEffect, useState } from "react";

// const ThemeContext = createContext({ theme: "dark", toggleTheme: () => {} });

// export function ThemeProvider({ children }: { children: React.ReactNode }) {
//   const [theme, setTheme] = useState("dark");

//   const toggleTheme = () => {
//     const newTheme = theme === "dark" ? "light" : "dark";
//     setTheme(newTheme);
//     document.documentElement.className = newTheme;
//   };

//   useEffect(() => {
//     // Set initial class on mount
//     document.documentElement.className = theme;
//   }, [theme]);

//   return (
//     <ThemeContext.Provider value={{ theme, toggleTheme }}>
//       <div
//         className={`${
//           theme === "dark"
//             ? "bg-[#0B0B0F] text-white"
//             : "bg-[#FFFFFF] text-[#0B0B0F]"
//         } transition-colors duration-500 min-h-screen flex flex-col`}
//       >
//         {children}
//       </div>
//     </ThemeContext.Provider>
//   );
// }

// export const useTheme = () => useContext(ThemeContext);

"use client";
import { createContext, useContext, useEffect, useState } from "react";

const ThemeContext = createContext({ theme: "dark", toggleTheme: () => {} });

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState("dark");

  const toggleTheme = () => {
    const newTheme = theme === "dark" ? "light" : "dark";
    setTheme(newTheme);
  };

  useEffect(() => {
    // 1. Update root element's class for Tailwind's "dark:" selector
    const root = document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
      root.classList.remove("light");
    } else {
      root.classList.add("light");
      root.classList.remove("dark");
    }
  }, [theme]);

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      <div
        className={`${
          theme === "dark"
            ? "bg-[#0B0B0F] text-white"
            : "bg-[#FFFFFF] text-[#0B0B0F]"
        } transition-colors duration-500 min-h-screen flex flex-col`}
      >
        {children}
      </div>
    </ThemeContext.Provider>
  );
}

export const useTheme = () => useContext(ThemeContext);
