import { Routes, Route } from "react-router-dom";

import Home from "../home";
import Admin from "../Admin";
import Blog from "../blog";

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/admin" element={<Admin />} />
      <Route path="/blog" element={<Blog />} />
    </Routes>
  );
}

export default AppRoutes;