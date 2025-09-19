"use client";

import Image from "next/image";
import Link from "next/link";
import { MessageCircle, Heart } from "lucide-react";
import { useState } from "react";
import { likePost } from "../services/postService"; 

interface BlogItemProps {
  _id: string;
  title: string;
  content: string;
  image?: string;
  createdAt?: string;
  author?: string;
  category?: string;
  tags?: string[];
  likes?: number;
  commentsCount?: number;
}

export default function BlogItem({
  _id,
  title,
  content,
  image,
  author,
  category,
  tags,
  likes = 0,
  commentsCount = 0,
}: BlogItemProps) {
  const imageUrl = image ? `http://localhost:3000${image}` : null;
  const previewContent =
    content.length > 150 ? content.slice(0, 150) + "..." : content;

  const [likeCount, setLikeCount] = useState(likes);
  const [liked, setLiked] = useState(false);

const handleLike = async () => {
  if (liked) return;
  setLiked(true);
  setLikeCount((c) => c + 1); // optimistic

  try {
    const data = await likePost(_id);
    setLikeCount(data.likes); // dùng giá trị server trả nếu khác
  } catch (error) {
    console.error("Error liking post:", error);
    // rollback
    setLiked(false);
    setLikeCount((c) => c - 1);
    alert("Không thể like bài viết. Thử lại sau.");
  }
};

  return (
    <div className="bg-white border rounded-xl overflow-hidden shadow-md hover:shadow-lg transition">
      {/* Image */}
      {imageUrl && (
        <div className="relative w-full h-56">
          <Link href={`/post/${_id}`}>
            <Image
              src={imageUrl}
              alt={title}
              fill
              className="object-cover cursor-pointer rounded-md"
            />
          </Link>
        </div>
      )}

      {/* Content */}
      <div className="p-6">
        <h2 className="text-2xl font-semibold mb-2">{title}</h2>
        <p className="text-gray-600 mb-4">{previewContent}</p>
        {content.length > 150 && (
          <Link
            href={`/post/${_id}`}
            className="text-blue-600 hover:underline font-medium"
          >
            Xem thêm
          </Link>
        )}

        {/* Meta info */}
        <div className="flex flex-col items-start mt-4 gap-1">
          <p className="text-sm text-gray-500">
            <span className="font-medium">Author:</span> {author || "Unknown"}
          </p>
          <p className="text-sm text-gray-500">
            <span className="font-medium">Category:</span>{" "}
            {category || "General"}
          </p>
        </div>

        {/* Stats */}
        <div className="flex items-center justify-between mt-4 text-gray-600">
          <button
            onClick={handleLike}
            disabled={liked}
            className="flex items-center gap-2"
          >
            <Heart
              className={`w-5 h-5 ${
                liked ? "text-red-500 fill-red-500" : "text-gray-400"
              }`}
            />
            <span>{likeCount}</span>
          </button>

          <div className="flex items-center gap-2">
            <MessageCircle className="w-5 h-5 text-blue-500" />
            <span>{commentsCount}</span>
          </div>
        </div>

        {/* Tags */}
        {tags && tags.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-2">
            {tags.map((tag, idx) => (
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
    </div>
  );
}
