"use client";

import { useEffect, useState } from "react";
import BlogItem from "../components/BlogItem";

interface Post {
  _id: string;
  title: string;
  content: string;
  author?: string;
  category?: string;
  tags?: string[];
  image?: string;
  createdAt?: string;
}

export default function NewsPage() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchNews = async () => {
      try {
        const res = await fetch("http://localhost:3000/posts?sort=desc");
        const data = await res.json();
        setPosts(data);
      } catch (error) {
        console.error("Error fetching news:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchNews();
  }, []);

  if (loading) return <p className="text-center">Đang tải...</p>;
  if (!posts.length) return <p className="text-center">Không có bài viết</p>;

  return (
    <div className="max-w-5xl mx-auto p-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {posts.map((post) => (
        <BlogItem key={post._id} {...post} />
      ))}
    </div>
  );
}
