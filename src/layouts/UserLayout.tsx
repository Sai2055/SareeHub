import { Outlet } from "react-router-dom";
import UserNavBar from "../modules/user/components/UserNavBar";

export default function UserLayout() {
  return (
    <div className="flex flex-col">
      <UserNavBar />
      <div>
        <Outlet />
      </div>
    </div>
  );
}
