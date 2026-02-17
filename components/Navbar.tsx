"use client";
import Link from "next/link";
import { ShoppingCartOutlined } from "@ant-design/icons";
import { useSelector } from "react-redux";
import { RootState } from "@/redux/store";

export default function Navbar() {
  const cartCount = useSelector((state: RootState) => state?.cart?.items?.length);

  return (
    <nav className="fixed top-0 w-full bg-white shadow-md z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center p-4">

        <Link
          href="/"
          className="text-2xl font-bold text-blue-600 hover:text-blue-700"
        >
          Store
        </Link>
        <Link
          href="/cart"
          className="flex items-center gap-2 text-blue-600 font-semibold hover:text-blue-700"
        >
          <ShoppingCartOutlined className="text-3xl" />
          {cartCount}
        </Link>
      </div>
    </nav>
  );
}
