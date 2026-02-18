import AdminSidebar from "../modules/admin/components/AdminSidebar";
import { Outlet } from "react-router-dom";

export default function AdminLayout() {
  return (
    <div className="flex">
      <AdminSidebar />  
      <div className="flex-1">
        <Outlet />
      </div>
    </div>
  );
}
