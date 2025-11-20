import { Link } from "react-router";
import { useTheme } from "../context/theme-provider";
import { Moon, Sun } from "lucide-react";
import { CitySearch } from "./city-search";

const Header = () => {
  const { theme, setTheme } = useTheme();
  const isDark = theme === "dark";
  return (
    <header className=" w-full sticky top-0 z-50  border-b bg-background/95 backdrop-blur py-2 supports-backdrop-filter:bg-background/60 ">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link to="/">
          <img
            src={isDark ? "/HavaX1.png" : "HavaX.png"}
            alt="HavaX logo"
            className="h-22"
          />
        </Link>
        <div className="flex gap-4 flex-row-reverse sm:flex-row">
          {/* Search */}
          <CitySearch />
          {/* theme toggle */}
          <div
            onClick={() => setTheme(isDark ? "light" : "dark")}
            className={`flex items-center cursor-pointer transtion-transform duration-500 ${
              isDark ? "rotate-180" : "rotate-0"
            }`}
          >
            {isDark ? (
              <Sun className="h-6 w-6 text-yellow-500 rotate-0 transition-all" />
            ) : (
              <Moon className="w-6 h-6 text-blue-500 rotate-0 transition-all" />
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
