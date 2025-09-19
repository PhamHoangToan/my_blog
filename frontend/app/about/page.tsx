"use client";

export default function AboutPage() {
  return (
    <div className="max-w-3xl mx-auto p-6 bg-white rounded-xl shadow-md">
      <h1 className="text-3xl font-bold mb-4">About This Blog</h1>
      <p className="text-gray-600 mb-6">
        Chào mừng bạn đến với <span className="font-semibold">My Blog</span>! 🚀
        Đây là nơi mình chia sẻ những bài viết, tin tức và kiến thức về công
        nghệ, lập trình và các chủ đề mà mình quan tâm.
      </p>

      <h2 className="text-2xl font-semibold mb-3">👨‍💻 Tác giả</h2>
      <div className="p-4 border rounded-lg bg-gray-50 mb-6">
        <p><span className="font-medium">Tên:</span> Hoàng Toàn</p>
        <p><span className="font-medium">Nghề nghiệp:</span> Developer</p>
        <p><span className="font-medium">Email:</span> <a href="mailto:your@email.com" className="text-blue-600 hover:underline">your@email.com</a></p>
      </div>

      <h2 className="text-2xl font-semibold mb-3">🎯 Mục tiêu của Blog</h2>
      <ul className="list-disc list-inside space-y-2 text-gray-700">
        <li>Chia sẻ kiến thức lập trình và công nghệ.</li>
        <li>Cập nhật tin tức mới nhất về IT.</li>
        <li>Kết nối cộng đồng yêu thích công nghệ.</li>
      </ul>

      <h2 className="text-2xl font-semibold mb-3 mt-6">📌 Liên hệ</h2>
      <p className="text-gray-600">
        Nếu bạn có câu hỏi hoặc muốn hợp tác, đừng ngần ngại liên hệ qua email
        hoặc mạng xã hội.
      </p>
    </div>
  );
}
