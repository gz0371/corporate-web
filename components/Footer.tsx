import Link from 'next/link';

export default function Footer() {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="bg-[#0f172a] text-white py-8 sm:py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 5k:px-24">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Company Info */}
          <div>
            <h3 className="text-lg font-bold mb-4">河南盖文电子商务有限公司</h3>
            <p className="text-gray-400 text-sm mb-2">
              商标：中己
            </p>
            <p className="text-gray-400 text-sm">
              专注于为客户提供优质的产品和服务，致力于成为行业领军企业。
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-4">快速链接</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/products" className="text-gray-400 hover:text-[#3b82f6] transition-colors">
                  产品中心
                </Link>
              </li>
              <li>
                <Link href="/news" className="text-gray-400 hover:text-[#3b82f6] transition-colors">
                  新闻动态
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-gray-400 hover:text-[#3b82f6] transition-colors">
                  联系我们
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-bold mb-4">联系方式</h3>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li>邮箱: gz0371@126.com</li>
              <li>电话: 4000-8000-62</li>
              <li>地址: 河南省郑州市惠济区英才街惠达金苑3号楼4楼422室</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400 text-sm">
          <p>© {currentYear} 企业官网. All rights reserved.</p>
          <Link href="/admin" className="text-gray-500 hover:text-gray-400 mt-2 inline-block">
            管理后台
          </Link>
        </div>
      </div>
    </footer>
  );
}
