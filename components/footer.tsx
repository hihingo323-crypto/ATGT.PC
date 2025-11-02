"use client"

export default function Footer() {
  return (
    <footer className="bg-gradient-to-b from-slate-900 to-slate-950 text-gray-300 py-12">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <h4 className="text-white font-bold mb-4 flex items-center gap-2">
              <span>🚗</span> An Toàn Giao Thông
            </h4>
            <p className="text-sm text-gray-400">Mục đích của chúng tôi là giúp mọi người lái xe an toàn hơn.</p>
          </div>

          <div>
            <h5 className="text-white font-semibold mb-4">Nhanh Chóng</h5>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#safety" className="hover:text-white transition">
                  An Toàn
                </a>
              </li>
              <li>
                <a href="#tips" className="hover:text-white transition">
                  Mẹo Lái Xe
                </a>
              </li>
              <li>
                <a href="#laws" className="hover:text-white transition">
                  Luật Giao Thông
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h5 className="text-white font-semibold mb-4">Hỗ Trợ</h5>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#" className="hover:text-white transition">
                  Câu Hỏi Thường Gặp
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition">
                  Liên Hệ
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition">
                  Điều Khoản
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h5 className="text-white font-semibold mb-4">Theo Dõi</h5>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#" className="hover:text-white transition">
                  Facebook
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition">
                  Twitter
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition">
                  Instagram
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 pt-8">
          <p className="text-center text-sm text-gray-400">© 2025 An Toàn Giao Thông. Tất cả quyền được bảo lưu.</p>
        </div>
      </div>
    </footer>
  )
}
