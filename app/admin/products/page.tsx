'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

export default function AdminProductsPage() {
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/products?all=1')
      .then((res) => res.json())
      .then((data) => {
        setProducts(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const handleDelete = async (id: number, title: string) => {
    if (!confirm(`确定要删除产品「${title}」吗？`)) return;
    
    try {
      const res = await fetch(`/api/products/${id}`, { method: 'DELETE' });
      if (res.ok) {
        setProducts(products.filter(p => p.id !== id));
      } else {
        alert('删除失败');
      }
    } catch {
      alert('删除失败');
    }
  };

  if (loading) return <div className="p-8 text-center">加载中...</div>;

  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-white shadow">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-xl font-bold">产品管理</h1>
          <Link href="/admin" className="text-[#3b82f6] hover:underline">
            返回后台
          </Link>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <Link
          href="/admin/products/new"
          className="inline-block bg-[#3b82f6] text-white px-6 py-3 rounded-lg mb-6 hover:bg-[#2563eb]"
        >
          + 添加产品
        </Link>

        {products.length === 0 ? (
          <div className="bg-white rounded-xl shadow p-8 text-center text-gray-500">
            暂无产品，点击上方按钮添加
          </div>
        ) : (
          <div className="bg-white rounded-xl shadow overflow-hidden">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-sm font-medium text-gray-500">ID</th>
                  <th className="px-6 py-3 text-left text-sm font-medium text-gray-500">名称</th>
                  <th className="px-6 py-3 text-left text-sm font-medium text-gray-500">分类</th>
                  <th className="px-6 py-3 text-left text-sm font-medium text-gray-500">价格</th>
                  <th className="px-6 py-3 text-left text-sm font-medium text-gray-500">状态</th>
                  <th className="px-6 py-3 text-left text-sm font-medium text-gray-500">操作</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {products.map((product) => (
                  <tr key={product.id}>
                    <td className="px-6 py-4">{product.id}</td>
                    <td className="px-6 py-4 font-medium">{product.title}</td>
                    <td className="px-6 py-4 text-gray-500">{product.category || '-'}</td>
                    <td className="px-6 py-4">{product.price || '-'}</td>
                    <td className="px-6 py-4">
                      <span className={product.published ? 'text-green-600' : 'text-gray-400'}>
                        {product.published ? '已发布' : '未发布'}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex gap-3">
                        <Link 
                          href={`/products/${product.slug}`}
                          target="_blank"
                          className="text-blue-600 hover:text-blue-800"
                        >
                          查看
                        </Link>
                        <Link 
                          href={`/admin/products/${product.id}/edit`}
                          className="text-[#e94560] hover:text-[#d63d56]"
                        >
                          编辑
                        </Link>
                        <button
                          onClick={() => handleDelete(product.id, product.title)}
                          className="text-red-600 hover:text-red-800"
                        >
                          删除
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
