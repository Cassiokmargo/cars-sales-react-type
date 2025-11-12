import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./pages/home";
import Login from "./pages/login";
import Register from "./pages/register";
import CarDetail from "./pages/Car";
import Dashboard from "./pages/dashboard";
import New from "./pages/dashboard/new";
import Layout from "./components/Layout";
import NotFound from "./pages/notfount";
import Private from "./routes/Private";

const AppRoutes = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/car/:id" element={<CarDetail />} />
          <Route path="/dashboard" element={<Private><Dashboard /></Private>} />
          <Route path="/dashboard/new" element={<Private><New /></Private>} />
        </Route>

        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
};

export default AppRoutes;
