/* eslint-disable @typescript-eslint/no-explicit-any */
import axios from "axios";

const API_URL = "http://localhost:3000/posts";

export const getPosts = async () => {
  try {
    const res = await axios.get(API_URL);
    return res.data;
  } catch (error) {
    console.error("Fetch posts error:", error);
    throw error;
  }
};
export const getCategory = async (): Promise<string[]> => {
  try {
    const res = await axios.get<string[]>(`${API_URL}/categories`);
    return res.data;
  } catch (error) {
    console.error("Fetch categories error:", error);
    throw error;
  }
};

export async function getPopularPosts(): Promise<any[]> {
  const res = await fetch("http://localhost:3000/posts/popular");
  if (!res.ok) throw new Error("Failed to fetch popular posts");
  return res.json();
}

export async function getPostById(id: string) {
  try {
    const res = await fetch(`http://localhost:3000/posts/${id}`);
    if (!res.ok) throw new Error("Failed to fetch post");
    return await res.json();
  } catch (error) {
    console.error("Error fetching post:", error);
    throw error;
  }
}
// services/postService.ts
export async function likePost(postId: string) {
  const res = await fetch(`/api/posts/${postId}/like`, {
    method: "PATCH",
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Failed to like post: ${res.status} ${text}`);
  }

  return res.json();
}
