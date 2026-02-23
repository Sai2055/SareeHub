import { useEffect, useState } from "react";
import getCategories from "../../admin/services/Categories.services";
import { navBarElements, rightMenuItems } from "../constants/UserNavItems";
import { useLocation, useNavigate } from "react-router-dom";
import { Divide } from "lucide-react";

export default function UserNavBar() {
  const [navItemCategories, setNavItemCaterogies] = useState([]);
  const navigate = useNavigate();
  useEffect(() => {
    async function fetchNavItemCategories() {
      const data = await getCategories();
      console.log("daya," + data);
      setNavItemCaterogies(data);
    }
    fetchNavItemCategories();
  }, []);

  const location = useLocation();

  const isActive = (path) => location.pathname === path;
  return (
    <div className="w-full h-[81px] shadow-xl flex gap-34 bg-white items-center px-10 fixed">
      <div className="flex gap-14 ">
        <div className="flex gap-14  ">
          {navBarElements.map((item, index) => (
            <div
              key={index}
              className={`border-b-2 ${
                isActive(item.path)
                  ? "border-black"
                  : "border-transparent hover:border-black"
              } cursor-pointer`}
              onClick={() => navigate(item.path)}
            >
              {item.name}
            </div>
          ))}
        </div>
        {navItemCategories.map((item) => {
          const path = `/user/${item.name.toLowerCase()}`;

          return (
            <div
              key={item.id}
              className={`border-b-2 ${
                isActive(path)
                  ? "border-black"
                  : "border-transparent hover:border-black"
              } cursor-pointer`}
              onClick={() => navigate(path)}
            >
              {item.name}
            </div>
          );
        })}
      </div>
      <div className="text-[40px] font-bold">SareeHub</div>
      <div className="flex gap-14 pl-24">
        {rightMenuItems.map((item, index) => {
          const Icon = item.icon;
          return (
            <div className=" flex gap-2 " onClick={() => navigate(item.path)}>
              <Icon />
              <p
                className={`border-b-2 ${
                  isActive(item.path)
                    ? "border-black"
                    : "border-transparent hover:border-black"
                } cursor-pointer`}
              >
                {item.name}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
