import { Link } from "react-router-dom";
import PersonIcon from "@mui/icons-material/Person";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import LoginIcon from "@mui/icons-material/Login";
import SearchIcon from "@mui/icons-material/Search";
import { Assignment, Person } from "@mui/icons-material";
export default function Navbar() {
    return (
        <nav className="bg-blue-400 text-white p-4 shadow-lg">
            <div className="container mx-auto flex justify-between items-center">

                <Link to="/" className="text-2xl font-bold">📚 Anu Book</Link>

                <div className="flex items-center space-x-6">
                    <Link to="/" className="hover:underline">Home</Link>
                    <Link to="/about" className="hover:underline">About Us</Link>
                    <Link to="/company" className="hover:underline">Company</Link>
                    <Link to="/orders">
                        <Assignment />
                    </Link>
                    {/* <Link to="/profile">
                        <Person fontSize="medium" />
                    </Link> */}

                    <div className="relative">
                        <input
                            type="text"
                            placeholder="Search books..."
                            className="px-3 py-1 rounded-md text-black w-100"
                        />
                        <SearchIcon className="absolute right-2 top-1.5 text-gray-600 cursor-pointer" />
                    </div>
                </div>

                <div className="flex items-center space-x-4">
                    <Link to="/profile" className="hover:text-gray-200">
                        <PersonIcon fontSize="medium" />
                    </Link>
                    <Link to="/cart" className="hover:text-gray-200">
                        <ShoppingCartIcon fontSize="medium" />
                    </Link>
                    <Link to="/signin" className="hover:text-gray-200">
                        <LoginIcon fontSize="medium" />
                    </Link>
                </div>
            </div>
        </nav>
    );
}
