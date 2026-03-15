import Link from 'next/link';

export default function Header() {
  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 5k:px-24">
        <div className="flex justify-between items-center h-16 sm:h-20">
          <Link href="/" className="flex items-center gap-3">
            <img 
              src="/logo.jpg" 
              alt="中己" 
              className="w-10 h-10 rounded-lg"
            />
            <span className="text-xl sm:text-2xl font-bold text-[#0f172a] hidden sm:block">
              中己
            </span>
          </Link>
          
          <nav className="hidden md:flex space-x-8">
            <Link href="/" className="hover:text-[#3b82f6] transition-colors">
              首页
            </Link>
            <Link href="/products" className="hover:text-[#3b82f6] transition-colors">
              产品中心
            </Link>
            <Link href="/news" className="hover:text-[#3b82f6] transition-colors">
              新闻动态
            </Link>
            <Link href="/contact" className="hover:text-[#3b82f6] transition-colors">
              联系我们
            </Link>
          </nav>

          {/* Mobile menu button */}
          <button className="md:hidden p-2" id="mobile-menu-btn">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div className="md:hidden hidden" id="mobile-menu">
        <div className="px-4 py-2 space-y-2 bg-white border-t">
          <Link href="/" className="block py-2 hover:text-[#3b82f6]">
            首页
          </Link>
          <Link href="/products" className="block py-2 hover:text-[#3b82f6]">
            产品中心
          </Link>
          <Link href="/news" className="block py-2 hover:text-[#3b82f6]">
            新闻动态
          </Link>
          <Link href="/contact" className="block py-2 hover:text-[#3b82f6]">
            联系我们
          </Link>
        </div>
      </div>
    </header>
  );
}
