"use client"

const tips = [
  {
    number: "01",
    title: "Lái Xe Ban Đêm An Toàn",
    content:
      "Khi lái xe ban đêm, hãy bật đèn pha và chỉ sử dụng ánh sáng cao khi cần thiết. Hãy thận trọng vì tầm nhìn giảm đáng kể và các chướng ngại vật khó thấy hơn.",
    tips: ["Bật đèn trước khi trời tối", "Giảm tốc độ", "Tăng khoảng cách an toàn", "Không lái quá lâu"],
  },
  {
    number: "02",
    title: "Lái Xe Trong Thời Tiết Xấu",
    content:
      "Mưa, tuyết và sương mù làm giảm khả năng nhìn thấy và lực kéo. Lái xe chậm hơn bình thường và giữ khoảng cách an toàn lớn hơn từ các phương tiện khác.",
    tips: ["Bật đèn phía trước", "Giảm tốc độ 50%", "Tăng khoảng cách tới 10 giây", "Kiểm tra lốp và gạt mưa"],
  },
  {
    number: "03",
    title: "Lái Xe Trên Đường Cao Tốc",
    content:
      "Trên đường cao tốc, luôn tuân thủ giới hạn tốc độ, không thay đổi làn đường bất thình lình, và luôn để ý đến phương tiện khác.",
    tips: [
      "Giữ làn đường ổn định",
      "Đừng thay đổi làn liên tục",
      "Không sử dụng điện thoại",
      "Giữ khoảng cách an toàn",
    ],
  },
  {
    number: "04",
    title: "Lái Xe Trong Giao Thông Dày Đặc",
    content:
      "Trong giao thông dày đặc, hãy kiên nhẫn, không sao nhất và tập trung hoàn toàn. Tránh gây gổ với tài xế khác và giữ bình tĩnh.",
    tips: ["Kiên nhẫn và bình tĩnh", "Tập trung cao độ", "Không nút sừng", "Tuân thủ tín hiệu giao thông"],
  },
]

export default function DrivingTips() {
  return (
    <section id="tips" className="py-16 sm:py-24 bg-gradient-to-b from-slate-50 to-background">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">Mẹo Lái Xe Chuyên Nghiệp</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Hướng dẫn chi tiết cho những tình huống lái xe đặc biệt
          </p>
        </div>

        <div className="space-y-8">
          {tips.map((tip) => (
            <div key={tip.number} className="grid lg:grid-cols-2 gap-8 items-center">
              <div className={tip.number === "02" || tip.number === "04" ? "lg:order-2" : ""}>
                <img
                  src={`/.jpg?height=400&width=400&query=${tip.title.toLowerCase()}`}
                  alt={tip.title}
                  className="w-full rounded-xl shadow-lg"
                />
              </div>
              <div>
                <div className="text-6xl font-bold text-red-500/20 mb-2">{tip.number}</div>
                <h3 className="text-2xl sm:text-3xl font-bold text-foreground mb-4">{tip.title}</h3>
                <p className="text-muted-foreground mb-6 leading-relaxed">{tip.content}</p>
                <div className="space-y-3">
                  <h4 className="font-semibold text-foreground">Những điều cần nhớ:</h4>
                  <ul className="space-y-2">
                    {tip.tips.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <span className="text-red-500 font-bold mt-1">✓</span>
                        <span className="text-muted-foreground">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
