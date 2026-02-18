import { Outlet } from "react-router-dom";
import UserNavBar from "../modules/user/components/UserNavBar";

export default function UserLayout() {
  return (
    <>
      <UserNavBar />
      <Outlet />
    </>
  );
}
