import Link from 'next/link';
import { notFound } from 'next/navigation';
import ImageCarousel from './ImageCarousel';

async function getProduct(slug: string) {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000'}/api/products?all=1`, { 
      cache: 'no-store' 
    });
    const products = await res.json();
    return products.find((p: any) => p.slug === slug) || null;
  } catch {
    return null;
  }
}

export default async function ProductDetailPage({ params }: { params: { slug: string } }) {
  const product = await getProduct(params.slug);

  if (!product || !product.published) {
    notFound();
  }

  // 解析多张图片
  const images = product.image_url 
    ? product.image_url.split(',').filter(Boolean) 
    : [];

  return (
    <div className="py-8 sm:py-12 5k:py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 5k:px-24">
        <Link href="/products" className="text-[#e94560] hover:underline mb-6 inline-block">
          ← 返回产品列表
        </Link>

        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          <div className="grid md:grid-cols-2 gap-0">
            {/* 图片轮播 */}
            <div className="relative bg-gradient-to-br from-[#1a1a2e] to-[#16213e] min-h-[300px] md:min-h-[400px] flex items-center justify-center">
              {images.length > 0 ? (
                <ImageCarousel images={images} />
              ) : (
                <span className="text-8xl">📦</span>
              )}
            </div>
            
            <div className="p-6 sm:p-8 5k:p-12">
              {product.category && (
                <span className="inline-block bg-gray-100 text-gray-600 px-3 py-1 rounded-full text-sm mb-4">
                  {product.category}
                </span>
              )}
              
              <h1 className="text-2xl sm:text-3xl 5k:text-4xl font-bold mb-4">
                {product.title}
              </h1>

              {product.price && (
                <p className="text-[#e94560] text-2xl sm:text-3xl font-bold mb-6">
                  ¥{product.price}
                </p>
              )}

              {product.description && (
                <div className="mb-6">
                  <h2 className="text-lg font-semibold mb-2">产品简介</h2>
                  <p className="text-gray-600">{product.description}</p>
                </div>
              )}

              {product.content && (
                <div>
                  <h2 className="text-lg font-semibold mb-2">详细介绍</h2>
                  <div 
                    className="prose max-w-none text-gray-600"
                    dangerouslySetInnerHTML={{ __html: product.content }}
                  />
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
