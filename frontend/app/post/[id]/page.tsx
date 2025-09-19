"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Image from "next/image";
import { getPostById } from "../../services/postService";

interface Post {
  _id: string;
  title: string;
  content: string;
  author?: string;
  category?: string;
  tags?: string[];
  image?: string;
  createdAt?: string;
  views: number;
}

export default function PostDetail() {
  const { id } = useParams();
  const [post, setPost] = useState<Post | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;

    const fetchData = async () => {
      try {
        const data = await getPostById(id as string);
        setPost(data);
      } catch (error) {
        console.error("❌ Error:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [id]);

  if (loading) return <p className="text-center">Đang tải...</p>;
  if (!post) return <p className="text-center">Không tìm thấy bài viết</p>;

  return (
    <div className="max-w-3xl mx-auto p-6 bg-white rounded-xl shadow-md">
      {post.image && (
        <div className="relative w-full h-80 mb-6">
          <Image
            src={`http://localhost:3000${post.image}`}
            alt={post.title}
            fill
            className="object-cover rounded-lg"
          />
        </div>
      )}

      <h1 className="text-3xl font-bold mb-4">{post.title}</h1>
      <div className="text-gray-500 text-sm mb-6">
        <span>Tác giả: {post.author || "Unknown"}</span> |{" "}
        <span>Danh mục: {post.category || "General"}</span> |{" "}
        <span>Lượt xem: {post.views}</span> |{" "}
        <span>
          Ngày đăng:{" "}
          {post.createdAt
            ? new Date(post.createdAt).toLocaleDateString()
            : "N/A"}
        </span>
      </div>

      <div className="prose max-w-none mb-6">{post.content}</div>

      {post.tags && post.tags.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-2">
          {post.tags.map((tag, idx) => (
            <span
              key={idx}
              className="bg-blue-100 text-blue-700 text-xs px-2 py-1 rounded"
            >
              #{tag}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}
