import { Link } from "react-router-dom";
import ThemeToggle from "./ThemeToggle";

export default function Navbar() {
  return (
    <nav className="bg-gray-100 dark:bg-gray-800 px-6 py-4 flex justify-between items-center">
      <h1 className="text-xl font-bold">AI Fitness</h1>

      <div className="flex gap-6 items-center">
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/generate">Generate Plan</Link>
        <ThemeToggle />
      </div>
    </nav>
  );
}
