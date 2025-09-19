"use client";

import { useState } from "react";
import BlogList from "./components/BlogList";
import Sidebar from "./components/Sidebar";

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  return (
    <>
      {/* Sidebar bên trái */}
      <aside className="w-full lg:w-1/4 bg-white border border-gray-200 p-6 rounded shadow-sm">
        <Sidebar onSelectCategory={setSelectedCategory} />
      </aside>

      {/* Danh sách blog */}
      <div className="flex-1">
        <BlogList selectedCategory={selectedCategory} />
      </div>
    </>
  );
}
