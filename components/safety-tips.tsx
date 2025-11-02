"use client"

const tips = [
  {
    id: 1,
    title: "Đội Mũ Bảo Hiểm",
    description:
      "Luôn đội mũ bảo hiểm được chuẩn hóa khi lái xe máy hoặc xe đạp. Nó có thể cứu sống bạn trong trường hợp xảy ra tai nạn.",
    icon: "🛡️",
    image: "/motorcycle-helmet-safety.jpg",
  },
  {
    id: 2,
    title: "Giảm Tốc Độ",
    description:
      "Tuân thủ giới hạn tốc độ. Lái xe với tốc độ an toàn giúp bạn có thêm thời gian phản ứng khi cần thiết.",
    icon: "⏱️",
    image: "/speed-limit-road-safety.jpg",
  },
  {
    id: 3,
    title: "Chú Ý Tập Trung",
    description:
      "Tập trung vào đường. Đừng sử dụng điện thoại di động khi lái xe. Điều này là nguyên nhân hàng đầu gây tai nạn.",
    icon: "📱",
    image: "/driver-focus-concentration.jpg",
  },
  {
    id: 4,
    title: "Kiểm Tra Xe Thường Xuyên",
    description:
      "Kiểm tra phanh, lốp xe và hệ thống chiếu sáng thường xuyên. Xe được bảo dưỡng tốt là chìa khóa an toàn.",
    icon: "🔧",
    image: "/car-maintenance-check.jpg",
  },
  {
    id: 5,
    title: "Không Uống Rượu Và Lái Xe",
    description: "Không bao giờ lái xe sau khi uống rượu hoặc sử dụng chất gây mê. Hãy gọi taxi hoặc nhờ bạn bè.",
    icon: "🚫",
    image: "/drunk-driving-prevention.jpg",
  },
  {
    id: 6,
    title: "Khoảng Cách An Toàn",
    description:
      "Luôn giữ khoảng cách an toàn với xe phía trước. Điều này giúp bạn có đủ thời gian để dừng xe trong trường hợp khẩn cấp.",
    icon: "📏",
    image: "/safe-distance-between-cars.jpg",
  },
]

export default function SafetyTips() {
  return (
    <section id="safety" className="py-16 sm:py-24 bg-background">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">Mẹo An Toàn Giao Thông</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Những mẹo thiết yếu để giữ bạn và gia đình an toàn trên đường
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {tips.map((tip) => (
            <div
              key={tip.id}
              className="group rounded-xl overflow-hidden bg-card border border-border hover:shadow-lg transition-shadow"
            >
              <div className="relative h-48 overflow-hidden bg-muted">
                <img
                  src={tip.image || "/placeholder.svg"}
                  alt={tip.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-6">
                <div className="text-4xl mb-3">{tip.icon}</div>
                <h3 className="text-xl font-semibold text-foreground mb-3">{tip.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{tip.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
