import Link from 'next/link';

export default function Home() {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-[#0f172a] to-[#1e3a8a] text-white py-16 sm:py-24 5k:py-40">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 5k:px-24">
          <div className="max-w-3xl">
            <div className="flex items-center gap-4 mb-4 sm:mb-6">
              <img 
                src="/logo.jpg" 
                alt="中己" 
                className="w-20 h-20 sm:w-24 sm:h-24 rounded-xl"
              />
              <div>
                <h1 className="text-3xl sm:text-4xl lg:text-5xl 5k:text-7xl font-bold">
                  中己
                </h1>
                <p className="text-gray-400 text-sm sm:text-base">河南盖文电子商务有限公司</p>
              </div>
            </div>
            <p className="text-lg sm:text-xl text-gray-300 mb-6 sm:mb-8">
              专注于为客户提供优质的产品和服务，以创新求发展，以质量求生存。
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                href="/products"
                className="bg-[#3b82f6] hover:bg-[#2563eb] px-6 sm:px-8 py-3 sm:py-4 rounded-lg font-semibold transition-colors"
              >
                查看产品
              </Link>
              <Link
                href="/contact"
                className="border-2 border-white hover:bg-white hover:text-[#0f172a] px-6 sm:px-8 py-3 sm:py-4 rounded-lg font-semibold transition-colors"
              >
                联系我们
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-12 sm:py-16 5k:py-24 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 5k:px-24">
          <h2 className="text-2xl sm:text-3xl 5k:text-4xl font-bold text-center mb-8 sm:mb-12">
            为什么选择我们
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            <div className="bg-white p-6 sm:p-8 rounded-xl shadow-lg">
              <div className="w-12 h-12 sm:w-16 sm:h-16 bg-[#3b82f6] rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6 sm:w-8 sm:h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h3 className="text-lg sm:text-xl font-bold mb-2">品质保证</h3>
              <p className="text-gray-600">严格的质量控制体系，确保每一款产品都符合标准。</p>
            </div>

            <div className="bg-white p-6 sm:p-8 rounded-xl shadow-lg">
              <div className="w-12 h-12 sm:w-16 sm:h-16 bg-[#3b82f6] rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6 sm:w-8 sm:h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-lg sm:text-xl font-bold mb-2">创新驱动</h3>
              <p className="text-gray-600">持续投入研发创新，为客户提供最前沿的解决方案。</p>
            </div>

            <div className="bg-white p-6 sm:p-8 rounded-xl shadow-lg">
              <div className="w-12 h-12 sm:w-16 sm:h-16 bg-[#3b82f6] rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6 sm:w-8 sm:h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <h3 className="text-lg sm:text-xl font-bold mb-2">服务至上</h3>
              <p className="text-gray-600">7×24小时服务支持，快速响应客户需求。</p>
            </div>
          </div>
        </div>
      </section>

      {/* Qualifications Section */}
      <section className="py-12 sm:py-16 5k:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 5k:px-24">
          <h2 className="text-2xl sm:text-3xl 5k:text-4xl font-bold text-center mb-8 sm:mb-12">
            企业资质
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6">
            {[
              { icon: '📄', title: '营业执照' },
              { icon: '🏆', title: '质量认证' },
              { icon: '✅', title: '行业许可' },
              { icon: '🌟', title: '信用认证' },
            ].map((item, i) => (
              <div key={i} className="bg-white p-4 sm:p-6 rounded-xl shadow-lg text-center hover:shadow-xl transition-shadow">
                <div className="text-3xl sm:text-4xl mb-3">{item.icon}</div>
                <div className="font-semibold text-sm sm:text-base">{item.title}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Products Preview */}
      <section className="py-12 sm:py-16 5k:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 5k:px-24">
          <div className="flex justify-between items-center mb-8 sm:mb-12">
            <h2 className="text-2xl sm:text-3xl 5k:text-4xl font-bold">热门产品</h2>
            <Link href="/products" className="text-[#3b82f6] hover:underline">
              查看全部 →
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {[1, 2, 3].map((i) => (
              <div key={i} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
                <div className="h-48 sm:h-64 bg-gradient-to-br from-[#0f172a] to-[#1e3a8a] flex items-center justify-center">
                  <span className="text-white text-4xl sm:text-6xl">📦</span>
                </div>
                <div className="p-4 sm:p-6">
                  <h3 className="text-lg sm:text-xl font-bold mb-2">产品 {i}</h3>
                  <p className="text-gray-600 text-sm mb-4">高质量产品，品质保证，值得信赖。</p>
                  <Link href="/products" className="text-[#3b82f6] font-semibold hover:underline">
                    了解更多 →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* News Preview */}
      <section className="py-12 sm:py-16 5k:py-24 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 5k:px-24">
          <div className="flex justify-between items-center mb-8 sm:mb-12">
            <h2 className="text-2xl sm:text-3xl 5k:text-4xl font-bold">新闻动态</h2>
            <Link href="/news" className="text-[#3b82f6] hover:underline">
              查看全部 →
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            {[1, 2].map((i) => (
              <div key={i} className="bg-white rounded-xl shadow-lg p-4 sm:p-6 hover:shadow-xl transition-shadow">
                <div className="text-sm text-[#3b82f6] mb-2">2024年{i}月{i}日</div>
                <h3 className="text-lg sm:text-xl font-bold mb-2">企业新闻标题 {i}</h3>
                <p className="text-gray-600 text-sm">
                  这里显示新闻的摘要内容，简要介绍新闻的主要信息...
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 sm:py-16 5k:py-24 bg-[#0f172a] text-white text-center">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 5k:px-24">
          <h2 className="text-2xl sm:text-3xl 5k:text-4xl font-bold mb-4">
            准备好与我们合作了吗？
          </h2>
          <p className="text-gray-300 mb-6 sm:mb-8 max-w-2xl mx-auto">
            联系我们的专业团队，获取专属解决方案。
          </p>
          <Link
            href="/contact"
            className="inline-block bg-[#3b82f6] hover:bg-[#2563eb] px-8 sm:px-12 py-3 sm:py-4 rounded-lg font-semibold transition-colors"
          >
            立即咨询
          </Link>
        </div>
      </section>
    </div>
  );
}
