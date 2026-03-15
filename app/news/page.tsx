async function getNews() {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000'}/api/news`, { 
      cache: 'no-store' 
    });
    if (!res.ok) return [];
    return res.json();
  } catch {
    return [];
  }
}

export default async function NewsPage() {
  const news = await getNews();

  return (
    <div className="py-8 sm:py-12 5k:py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 5k:px-24">
        <h1 className="text-3xl sm:text-4xl 5k:text-5xl font-bold mb-8 sm:mb-12">新闻动态</h1>
        
        {news.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">暂无新闻</p>
            <p className="text-gray-400 mt-2">请登录后台添加新闻</p>
          </div>
        ) : (
          <div className="space-y-6 sm:space-y-8">
            {news.map((item: any) => (
              <div key={item.id} className="bg-white rounded-xl shadow-lg p-4 sm:p-6 lg:p-8 hover:shadow-xl transition-shadow">
                <div className="flex flex-col lg:flex-row gap-4 lg:items-center">
                  <div className="lg:w-48 lg:h-32 bg-gradient-to-br from-[#1a1a2e] to-[#16213e] rounded-lg flex items-center justify-center flex-shrink-0">
                    <span className="text-4xl sm:text-5xl">📰</span>
                  </div>
                  <div className="flex-1">
                    <div className="text-sm text-[#e94560] mb-2">
                      {item.published_at ? new Date(item.published_at).toLocaleDateString('zh-CN') : ''}
                    </div>
                    <h2 className="text-xl sm:text-2xl font-bold mb-2 hover:text-[#e94560] transition-colors">
                      {item.title}
                    </h2>
                    {item.excerpt && (
                      <p className="text-gray-600">{item.excerpt}</p>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
