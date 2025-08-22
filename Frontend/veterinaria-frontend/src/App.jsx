
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
// import Asidebar from "./Components/asidebar/asidebar.jsx";
import TopNavbar from "./Components/TopNavbar.jsx";
import Home from "./Page/home/home";
import Personas from "./Page/personas/personas";
import Usuarios from "./Page/usuarios/Usuarios";
import Tipos from "./Page/tipos/tipos";
import Login from "./Page/login/login";
import Header from "./Components/header/Header.jsx";
import Footer from "./Components/foother/foother.jsx";




function Layout() {
  const location = useLocation();
  const isLogin = location.pathname === "/login";
  const isHome = location.pathname === "/";
  if (isLogin) {
    return (
      <Routes>
        <Route path="/login" element={<Login />} />
      </Routes>
    );
  }
  // Navbar horizontal en todas menos login
  return (
    <div style={{display: "flex", flexDirection: "column", minHeight: "100vh"}}>
      <Header />
      <TopNavbar />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/personas" element={<Personas />} />
          <Route path="/usuarios" element={<Usuarios />} />
          <Route path="/tipos" element={<Tipos />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

function App() {
  return (
    <Router>
      <Layout />
    </Router>
  );
}

export default App;
