'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function AdminDashboard() {
  const router = useRouter();
  const [stats, setStats] = useState({ products: 0, news: 0, contacts: 0 });
  const [contacts, setContacts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = async () => {
    try {
      const res = await fetch('/api/auth');
      const data = await res.json();
      if (!data.authenticated) {
        router.push('/admin/login');
      } else {
        loadData();
      }
    } catch {
      router.push('/admin/login');
    }
  };

  const loadData = async () => {
    try {
      const [productsRes, newsRes, contactsRes] = await Promise.all([
        fetch('/api/products'),
        fetch('/api/news'),
        fetch('/api/contact'),
      ]);
      const products = await productsRes.json();
      const news = await newsRes.json();
      const contacts = await contactsRes.json();
      setStats({
        products: products.length,
        news: news.length,
        contacts: contacts.length,
      });
      setContacts(contacts.slice(0, 5));
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    await fetch('/api/auth', { method: 'DELETE' });
    router.push('/admin/login');
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-xl">加载中...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <header className="bg-white shadow">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-xl font-bold">管理后台</h1>
          <button
            onClick={handleLogout}
            className="text-red-600 hover:underline"
          >
            退出登录
          </button>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow p-6">
            <div className="text-3xl font-bold text-[#e94560]">{stats.products}</div>
            <div className="text-gray-500">产品数量</div>
          </div>
          <div className="bg-white rounded-xl shadow p-6">
            <div className="text-3xl font-bold text-[#e94560]">{stats.news}</div>
            <div className="text-gray-500">新闻数量</div>
          </div>
          <div className="bg-white rounded-xl shadow p-6">
            <div className="text-3xl font-bold text-[#e94560]">{stats.contacts}</div>
            <div className="text-gray-500">留言数量</div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 mb-8">
          <Link href="/admin/products/new" className="bg-white rounded-xl shadow p-6 hover:shadow-lg transition-shadow">
            <div className="text-2xl mb-2">➕</div>
            <div className="font-semibold">添加产品</div>
          </Link>
          <Link href="/admin/products" className="bg-white rounded-xl shadow p-6 hover:shadow-lg transition-shadow">
            <div className="text-2xl mb-2">📦</div>
            <div className="font-semibold">管理产品</div>
          </Link>
          <Link href="/admin/categories" className="bg-white rounded-xl shadow p-6 hover:shadow-lg transition-shadow">
            <div className="text-2xl mb-2">📂</div>
            <div className="font-semibold">分类管理</div>
          </Link>
          <Link href="/admin/news/new" className="bg-white rounded-xl shadow p-6 hover:shadow-lg transition-shadow">
            <div className="text-2xl mb-2">📰</div>
            <div className="font-semibold">添加新闻</div>
          </Link>
          <Link href="/admin/news" className="bg-white rounded-xl shadow p-6 hover:shadow-lg transition-shadow">
            <div className="text-2xl mb-2">📋</div>
            <div className="font-semibold">管理新闻</div>
          </Link>
        </div>

        {/* Recent Contacts */}
        <div className="bg-white rounded-xl shadow">
          <div className="px-6 py-4 border-b">
            <h2 className="text-lg font-semibold">最近留言</h2>
          </div>
          <div className="p-6">
            {contacts.length === 0 ? (
              <p className="text-gray-500">暂无留言</p>
            ) : (
              <div className="space-y-4">
                {contacts.map((contact) => (
                  <div key={contact.id} className="border-b pb-4 last:border-0">
                    <div className="flex justify-between items-start">
                      <div>
                        <div className="font-medium">{contact.name}</div>
                        <div className="text-sm text-gray-500">{contact.email}</div>
                        {contact.subject && (
                          <div className="text-sm text-gray-600 mt-1">主题: {contact.subject}</div>
                        )}
                        <div className="text-sm text-gray-600 mt-1">{contact.message}</div>
                      </div>
                      <div className="text-xs text-gray-400">
                        {new Date(contact.created_at).toLocaleString('zh-CN')}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Back to site */}
        <div className="mt-8 text-center">
          <Link href="/" className="text-[#e94560] hover:underline">
            ← 返回网站
          </Link>
        </div>
      </div>
    </div>
  );
}
