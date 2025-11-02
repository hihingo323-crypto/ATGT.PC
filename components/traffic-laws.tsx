"use client"

const laws = [
  {
    category: "Giới Hạn Tốc Độ",
    icon: "🚗",
    items: [
      { label: "Khu vực dân cư", limit: "40 km/h" },
      { label: "Đường thường", limit: "50-60 km/h" },
      { label: "Đường cao tốc", limit: "80-100 km/h" },
      { label: "Khu trường học", limit: "20-30 km/h" },
    ],
  },
  {
    category: "Tín Hiệu Giao Thông",
    icon: "🚦",
    items: [
      { label: "Đèn xanh", desc: "Được phép đi" },
      { label: "Đèn vàng", desc: "Chuẩn bị dừng" },
      { label: "Đèn đỏ", desc: "Phải dừng hoàn toàn" },
      { label: "Mũi tên", desc: "Cho phép quẹo theo hướng" },
    ],
  },
  {
    category: "Yêu Cầu Bắt Buộc",
    icon: "⚖️",
    items: [
      { label: "Mũ bảo hiểm", desc: "Bắt buộc trên xe máy" },
      { label: "Đai an toàn", desc: "Bắt buộc trên ô tô" },
      { label: "Giấy phép lái xe", desc: "Phải mang theo khi lái" },
      { label: "Bảo hiểm bắt buộc", desc: "Xe phải có BHXH bắt buộc" },
    ],
  },
  {
    category: "Hành Vi Bị Cấm",
    icon: "🚫",
    items: [
      { label: "Uống rượu khi lái", desc: "Tuyệt đối cấm" },
      { label: "Sử dụng điện thoại", desc: "Cấm khi đang lái" },
      { label: "Vượt ẩu", desc: "Cấm trong điều kiện nguy hiểm" },
      { label: "Không tuân tín hiệu", desc: "Cấm, có phạt tiền" },
    ],
  },
]

export default function TrafficLaws() {
  return (
    <section id="laws" className="py-16 sm:py-24 bg-background">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">Luật Giao Thông Cần Biết</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Những quy tắc và luật lệ quan trọng để tuân thủ trên đường
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {laws.map((law) => (
            <div
              key={law.category}
              className="bg-card rounded-xl border border-border overflow-hidden hover:shadow-lg transition-shadow"
            >
              <div className="bg-gradient-to-r from-red-500 to-orange-500 px-6 py-4 flex items-center gap-3">
                <span className="text-3xl">{law.icon}</span>
                <h3 className="text-xl font-bold text-white">{law.category}</h3>
              </div>
              <div className="p-6 space-y-4">
                {law.items.map((item, idx) => (
                  <div key={idx} className="pb-4 border-b border-border last:border-0 last:pb-0">
                    <p className="font-semibold text-foreground text-sm">{item.label}</p>
                    <p className="text-muted-foreground text-sm mt-1">{item.limit || item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 bg-red-50 border-l-4 border-red-500 rounded-r-lg p-6">
          <h4 className="font-bold text-red-900 mb-3 flex items-center gap-2">
            <span className="text-2xl">⚠️</span> Lưu Ý Quan Trọng
          </h4>
          <ul className="space-y-2 text-red-800 text-sm">
            <li>• Các luật có thể khác nhau tùy theo từng tỉnh/thành phố</li>
            <li>• Luôn tuân thủ quy định giao thông cụ thể của khu vực bạn đang lái</li>
            <li>• Cập nhật kiến thức về luật giao thông mới nhất</li>
            <li>• Vi phạm luật có thể bị phạt tiền hoặc tước bằng lái</li>
          </ul>
        </div>
      </div>
    </section>
  )
}
