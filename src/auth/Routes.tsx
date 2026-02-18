import { Navigate, Route, Routes } from "react-router-dom";
import Login from "./Login";
import SignUp from "./SignUp";
import AdminLayout from "../layouts/AdminLayout";
import UserLayout from "../layouts/UserLayout";
import ProtectedRoute from "./ProtectedRoute";
import Products from "../modules/admin/pages/Products";
import Categories from "../modules/admin/pages/Categories";

export default function AppRoutes() {
  return (
    <Routes>
      {/* Auth Routes */}
      <Route path="/" element={<Navigate to="/login" />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<SignUp />} />

      {/* Admin Routes */}

      <Route
        path="/admin"
        element={
          <ProtectedRoute role="ADMIN">
            <AdminLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<Products />} />

        <Route path="products" element={<Products />} />
        <Route path="categories" element={<Categories />} />
      </Route>

      {/* User Routes */}
      <Route
        path="/user"
        element={
          <ProtectedRoute role="USER">
            <UserLayout />
          </ProtectedRoute>
        }
      >
        {/* <Route index element={<AdminDashboard />} /> */}
      </Route>
    </Routes>
  );
}
