"use client"
import Image from "next/image";
import { signOut } from "next-auth/react";

const Navbar = () => {

  return (
    <nav className="bg-white shadow-md fixed w-full z-10 top-0 left-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <Image
                    src={"/next.svg"}
                    alt="Rasmi"
                    width={96}
                    height={96}
                    priority  
                    className="w-24 h-24"
                />
          <div className="flex items-center gap-6">
            <div className="text-gray-700 hover:text-blue-600 transition cursor-pointer">Bosh sahifa</div>
            <div className="text-gray-700 hover:text-blue-600 transition cursor-pointer">Dashboard</div>
            <div className="text-gray-700 hover:text-blue-600 transition cursor-pointer">Biz haqimizda</div>
          </div>
          <div className="flex items-center gap-4">
            <button
              onClick={() => signOut({ callbackUrl: "/" })}
              className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600 transition"
            >
              Chiqish
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;