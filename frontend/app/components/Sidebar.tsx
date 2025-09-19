"use client";

import Link from "next/link";
import { Facebook, Twitter, Linkedin } from "lucide-react";
import { useEffect, useState } from "react";
import { getCategory, getPopularPosts } from "../services/postService";

interface SidebarProps {
  onSelectCategory: (category: string | null) => void;
}

interface Post {
  _id: string;
  title: string;
}

export default function Sidebar({ onSelectCategory }: SidebarProps) {
  const [categories, setCategories] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [popularPosts, setPopularPosts] = useState<Post[]>([]);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const data = await getCategory();
        setCategories(data);
      } catch (error) {
        console.error("Error fetching categories:", error);
      } finally {
        setLoading(false);
      }
    };

    const fetchPopular = async () => {
      try {
        const data = await getPopularPosts();
        setPopularPosts(data);
      } catch (error) {
        console.error("Error fetching popular posts:", error);
      }
    };

    fetchCategories();
    fetchPopular();
  }, []);

  const handleSelect = (cat: string) => {
    setSelectedCategory(cat);
    onSelectCategory(cat);
  };

  return (
    <aside className="space-y-10">
      {/* Danh mục */}
      <div>
        <h3 className="font-bold mb-4 text-lg border-b pb-2">Danh mục</h3>
        {loading ? (
          <p className="text-sm text-gray-500">Đang tải...</p>
        ) : (
          <ul className="space-y-2 text-base">
            {categories.length > 0 ? (
              categories.map((cat) => (
                <li key={cat} className="flex justify-center">
                  <button
                    onClick={() => handleSelect(cat)}
                    className={`px-4 py-2 rounded transition font-semibold
                      ${
                        selectedCategory === cat
                          ? "bg-gray-800 text-red-500"
                          : "hover:bg-gray-100 text-gray-700"
                      }`}
                  >
                    {cat}
                  </button>
                </li>
              ))
            ) : (
              <p className="text-sm text-gray-500 text-center">
                Không có danh mục
              </p>
            )}
          </ul>
        )}
      </div>

      {/* Bài viết nổi bật */}
      <div>
        <h3 className="font-bold mb-4 text-lg border-b pb-2">
          Bài viết nổi bật
        </h3>
        <ul className="space-y-3 text-sm">
          {popularPosts.length > 0 ? (
            popularPosts.map((post) => (
              <li key={post._id}>
                <Link
                  href={`/post/${post._id}`}
                  className="text-blue-600 hover:underline hover:text-blue-800"
                >
                  {post.title}
                </Link>
              </li>
            ))
          ) : (
            <p className="text-sm text-gray-500">Không có bài viết</p>
          )}
        </ul>
      </div>

      {/* Newsletter */}
      <div className="p-4 border rounded-lg bg-gray-50">
        <h3 className="font-bold mb-3 text-lg">Đăng ký nhận tin</h3>
        <input
          type="email"
          placeholder="Nhập email..."
          className="w-full border border-gray-300 px-3 py-2 rounded-lg mb-2 text-sm focus:outline-none focus:ring-2 focus:ring-yellow-400"
        />
        <button className="w-full bg-yellow-400 text-black px-3 py-2 rounded-lg text-sm font-medium hover:bg-yellow-500 transition">
          Subscribe
        </button>
      </div>

      {/* Quảng cáo */}
      <div className="p-4 border rounded-lg bg-white shadow-sm">
        <h3 className="font-bold mb-3 text-lg">Quảng cáo</h3>
        <div className="bg-gray-200 text-center p-10 rounded-lg text-gray-500 text-sm font-medium">
          Banner 300x250
        </div>
      </div>

      {/* Mạng xã hội */}
      <div>
        <h3 className="font-bold mb-4 text-lg border-b pb-2">Theo dõi tôi</h3>
        <div className="flex space-x-4">
          <Link
            href="https://facebook.com"
            target="_blank"
            className="p-2 rounded-full bg-blue-600 text-white hover:bg-blue-700 transition"
          >
            <Facebook size={18} />
          </Link>
          <Link
            href="https://twitter.com"
            target="_blank"
            className="p-2 rounded-full bg-sky-500 text-white hover:bg-sky-600 transition"
          >
            <Twitter size={18} />
          </Link>
          <Link
            href="https://linkedin.com"
            target="_blank"
            className="p-2 rounded-full bg-blue-800 text-white hover:bg-blue-900 transition"
          >
            <Linkedin size={18} />
          </Link>
        </div>
      </div>
    </aside>
  );
}
