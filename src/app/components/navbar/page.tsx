"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { name: "Home", path: "/#home" },
    { name: "About", path: "/#blog" },
    { name: "Unit", path: "/#unit" },
    { name: "Gallery", path: "/#galery" },
    { name: "Information", path: "/#information" },
  ];

  return (
    <div>
      <nav className="fixed top-0 left-0 w-full flex justify-between items-center h-16 bg-[#B5C18E] px-6 rounded-lg mb-8 z-50">
        {/* Logo */}
        <Image
          src="/navbar/logo.png"
          alt="logo"
          width={80}
          height={75}
          className="object-contain"
        />

        {/* Menu Desktop */}
        <ul className="hidden md:flex space-x-6 text-lg font-medium text-[#665A48]">
          {navItems.map((item) => (
            <li key={item.path}>
              <Link
                href={item.path}
                className={`${
                  pathname === item.path
                    ? "text-black font-bold underline"
                    : "text-[#665A48] hover:text-black"
                }`}
              >
                {item.name}
              </Link>
            </li>
          ))}
        </ul>

        <button
          className="md:hidden text-[#665A48] focus:outline-none"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </nav>

      {isOpen && (
        <div className="md:hidden fixed top-16 left-0 w-full bg-[#B5C18E] shadow-lg z-40">
          <ul className="flex flex-col space-y-4 py-4 px-6 text-lg font-medium text-[#665A48]">
            {navItems.map((item) => (
              <li key={item.path}>
                <Link
                  href={item.path}
                  className={`block ${
                    pathname === item.path
                      ? "text-black font-bold underline"
                      : "text-[#665A48] hover:text-black"
                  }`}
                  onClick={() => setIsOpen(false)}
                >
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
