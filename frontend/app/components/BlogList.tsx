"use client";
import { useEffect, useState, useMemo } from "react";
import BlogItem from "./BlogItem";
import { getPosts } from "../services/postService";

interface Post {
  _id: string;
  title: string;
  content: string;
  image?: string;
  createdAt?: string;
  author?: string;
  category?: string;
  tags?: string[];
}

interface BlogListProps {
  selectedCategory: string | null;
}

export default function BlogList({ selectedCategory }: BlogListProps) {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getPosts()
      .then((data) => setPosts(data))
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  // Lọc theo danh mục
  const filteredPosts = useMemo(() => {
    if (!selectedCategory) return posts;
    return posts.filter(
      (post) => post.category?.toLowerCase() === selectedCategory.toLowerCase()
    );
  }, [posts, selectedCategory]);

  // Sắp xếp theo ngày tạo mới nhất
  const sortedPosts = useMemo(() => {
    return [...filteredPosts].sort(
      (a, b) =>
        new Date(b.createdAt || "").getTime() -
        new Date(a.createdAt || "").getTime()
    );
  }, [filteredPosts]);

  if (loading) return <p className="text-center mt-10">Loading posts...</p>;
  if (sortedPosts.length === 0)
    return <p className="text-center mt-10">No posts found.</p>;

  return (
    <div className="container mx-auto mt-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {sortedPosts.map((post) => (
          <BlogItem
            key={post._id}
            _id={post._id}
            title={post.title}
            content={post.content}
            image={post.image}
            author={post.author}
            category={post.category}
            tags={post.tags}
          />
        ))}
      </div>
    </div>
  );
}
