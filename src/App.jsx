  import { Toaster } from "react-hot-toast";
  import { Routes, Route } from "react-router-dom";

  import Navbar from "./navbar.jsx";
  import Home from "./home.jsx";
  import Admin from "./Admin.jsx";
  import Blog from "./blog.jsx";
  import BlogDetails from "./BlogDetails.jsx";

  function App() {
    return (
      <>
        <Routes>
          {/* Landing Page */}
          <Route
            path="/"
            element={
              <>
                <Navbar />
                <Home />
              </>
            }
          />

          <Route
            path="/blogs/news/:id"
            element={
              <>
                <Navbar />
                <BlogDetails />
              </>
            }
          />

          {/* Blog Page */}
          <Route
            path="/blogs/news"
            element={
              <>
                <Navbar />
                <Blog />
              </>
            }
          />

          {/* Admin Panel */}
          <Route path="/admin" element={<Admin />} />
        </Routes>

        <Toaster position="top-right" />
      </>
    );
  }

  export default App;
