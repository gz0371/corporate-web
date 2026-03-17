import Link from 'next/link';

async function getProducts() {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000'}/api/products`, { 
      cache: 'no-store' 
    });
    if (!res.ok) return [];
    return res.json();
  } catch {
    return [];
  }
}

export default async function ProductsPage() {
  const products = await getProducts();

  return (
    <div className="py-8 sm:py-12 5k:py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 5k:px-24">
        <h1 className="text-3xl sm:text-4xl 5k:text-5xl font-bold mb-8 sm:mb-12">产品中心</h1>
        
        {products.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">暂无产品</p>
            <p className="text-gray-400 mt-2">请登录后台添加产品</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 sm:gap-8">
            {products.map((product: any) => {
              // 解析多张图片，取第一张作为缩略图
              const images = product.image_url ? product.image_url.split(',').filter(Boolean) : [];
              const thumbnail = images[0] || null;
              
              return (
                <Link 
                  href={`/products/${product.slug}`} 
                  key={product.id}
                  className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow group"
                >
                  <div className="h-48 sm:h-56 lg:h-64 bg-gradient-to-br from-[#1a1a2e] to-[#16213e] flex items-center justify-center group-hover:scale-105 transition-transform overflow-hidden">
                    {thumbnail ? (
                      <img 
                        src={thumbnail} 
                        alt={product.title}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <span className="text-5xl sm:text-6xl">📦</span>
                    )}
                  </div>
                  <div className="p-4 sm:p-6">
                    <h3 className="text-lg sm:text-xl font-bold mb-2 group-hover:text-[#e94560] transition-colors">
                      {product.title}
                    </h3>
                    {product.description && (
                      <p className="text-gray-600 text-sm line-clamp-2">{product.description}</p>
                    )}
                    <div className="flex justify-between items-center mt-3">
                      {product.price && (
                        <p className="text-[#e94560] font-bold">¥{product.price}</p>
                      )}
                      {product.category && (
                        <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">
                          {product.category}
                        </span>
                      )}
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
