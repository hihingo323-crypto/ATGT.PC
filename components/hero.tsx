"use client"

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 py-20 sm:py-32">
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-0 left-0 w-96 h-96 bg-red-500 rounded-full mix-blend-multiply filter blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-orange-500 rounded-full mix-blend-multiply filter blur-3xl"></div>
      </div>

      <div className="container relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-8 items-center">
          <div className="space-y-6">
            <div className="inline-block bg-red-100 text-red-700 px-4 py-2 rounded-full text-sm font-semibold">
              ⚠️ An Toàn Trên Đường
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight">
              An Toàn Giao Thông Là Trách Nhiệm Của Chúng Ta
            </h1>
            <p className="text-xl text-gray-300 leading-relaxed">
              Tìm hiểu các mẹo lái xe an toàn, quy luật giao thông và hướng dẫn để bảo vệ bản thân và những người khác
              trên đường.
            </p>
            <div className="flex gap-4 pt-4">
              <button className="bg-red-500 hover:bg-red-600 text-white font-semibold py-3 px-8 rounded-lg transition duration-200">
                Tìm Hiểu Thêm
              </button>
              <button className="border border-white text-white hover:bg-white hover:text-slate-900 font-semibold py-3 px-8 rounded-lg transition duration-200">
                Liên Hệ
              </button>
            </div>
          </div>

          <div className="relative h-96">
            <img
              src="/traffic-safety-driving-car-road.jpg"
              alt="An toàn giao thông"
              className="w-full h-full object-cover rounded-2xl shadow-2xl"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
