// components/MenuCards.tsx
import React from "react";
import Image from "next/image";
import Link from "next/link";

const menus = [
  {
    title: "NCT U",
    description: "Lorem, ipsum dolor sit amet consectetur adipisicing elit.",
    icon: "/unit/nctu.png",
    link: "/components/member/u",
  },
  {
    title: "NCT 127",
    description: "Lorem ipsum dolor sit amet consectetur adipisicing elit.",
    icon: "/unit/127.png",
    link: "/components/member/127",
  },
  {
    title: "NCT Dream",
    description: "Lorem ipsum dolor sit amet consectetur adipisicing elit.",
    icon: "/unit/dream.png",
    link: "/components/member/dream",
  },
  {
    title: "WayV",
    description: "Lorem ipsum dolor sit amet consectetur adipisicing elit.",
    icon: "/unit/wayv.png",
    link: "/components/member/wayv",
  },
  {
    title: "DoJaeJung",
    description: "Lorem ipsum dolor sit amet consectetur adipisicing elit.",
    icon: "/unit/djj.png",
    link: "/components/member/djj",
  },
  {
    title: "NCT 2020",
    description: "Lorem ipsum dolor sit amet consectetur adipisicing elit.",
    icon: "/unit/2020.png",
    link: "/components/member/2020",
  },
  {
    title: "NCT 2021",
    description: "Lorem ipsum dolor sit amet consectetur adipisicing elit.",
    icon: "/unit/2021.png",
    link: "/components/member/2021", 
  },
  {
    title: "NCT Wish",
    description: "Lorem ipsum dolor sit amet consectetur adipisicing elit.",
    icon: "/unit/wish.png",
    link: "/components/member/wish",
  },
];

export default function Unit() {
  return (
    <div className="p-4 sm:p-6 md:p-8">
      <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-center md:text-left">
        Sub - Unit NCT
      </h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 justify-items-center mt-6 sm:mt-8 md:mt-10">
        {menus.map((menu, index) => (
          <div
            key={index}
            className="bg-white shadow-md rounded-xl p-4 sm:p-5 md:p-6 w-full sm:w-80 text-center hover:shadow-xl transition-shadow"
          >
            <div className="flex justify-center mb-3 sm:mb-4">
              <Image src={menu.icon} alt={menu.title} width={60} height={60} />
            </div>
            <h3 className="text-[#665A48] font-semibold text-base sm:text-lg mb-2">
              {menu.title}
            </h3>
            <p className="text-gray-400 text-xs sm:text-sm mb-4">
              {menu.description}
            </p>

            <Link
              href={menu.link}
              className="border border-[#685752] text-[#665A48] px-3 sm:px-4 py-2 rounded hover:bg-[#EBE5C2] transition inline-block text-sm sm:text-base"
            >
              Lihat Menu
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
