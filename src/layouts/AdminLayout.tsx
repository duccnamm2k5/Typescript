import { Outlet } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import AdminHeader from "../components/AdminHeader";


export default function AdminLayout() {
  return (
    <div className="admin-layout d-flex" style={{ minHeight: "100vh" }}>
      <Sidebar />

      <div className="flex-grow-1">
        <AdminHeader />
        <main className="p-4">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
