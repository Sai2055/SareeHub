import { Search, ShoppingCart, User } from "lucide-react";

export const navBarElements = [
  {
    name: "Home",
    path: "/user/home",
  },
  {
    name: "Products",
    path: "/user/allproducts",
  },
];

export const rightMenuItems = [
  {
    name: "Search",
    icon: Search,
    path: "/user/search",
  },
  {
    name: "Account",
    icon: User,
    path: "/user/account",
  },
  {
    name: "Cart",
    icon: ShoppingCart,
    path: "/user/Cart",
  },
];
