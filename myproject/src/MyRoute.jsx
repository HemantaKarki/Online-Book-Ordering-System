import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Cart from "./pages/Cart";
import BookDetails from "./pages/BookDetails";
import SignIn from "./pages/SignIn";
import SignUp from "./pages/SignUp";
import Orders from "./pages/Orders";
import Profile from "./pages/Profile";
import Layout from "./components/Latout";
import About from "./pages/About";
import Company from "./pages/Company";
import EditProfile from "./pages/EditProfile";

export default function MyRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/book/:id" element={<BookDetails />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/orders" element={<Orders />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/about" element={<About />} />
          <Route path="/company" element={<Company />} />
          <Route path="/edit-profile" element={<EditProfile />} />


        </Route>
        <Route path="/signin" element={<SignIn />} />
        <Route path="/signup" element={<SignUp />} />
      </Routes>
    </BrowserRouter>
  );
}
