'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';

interface AdminStats {
  totalUsers: number;
  totalEstablishments: number;
  totalReservations: number;
  totalRevenue: number;
  pendingEstablishments: number;
}

interface PendingEstablishment {
  id: number;
  name: string;
  ownerName: string;
  type: string;
  city: string;
  createdAt: string;
}

export default function AdminDashboard() {
  const [stats, setStats] = useState<AdminStats | null>(null);
  const [pendingEstablishments, setPendingEstablishments] = useState<PendingEstablishment[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const token = localStorage.getItem('token');
        if (!token) {
          window.location.href = '/login';
          return;
        }

        // Mock data for demo
        setStats({
          totalUsers: 150,
          totalEstablishments: 25,
          totalReservations: 350,
          totalRevenue: 125000,
          pendingEstablishments: 5,
        });

        setPendingEstablishments([
          {
            id: 1,
            name: 'فندق البحر الأبيض',
            ownerName: 'محمد علي',
            type: 'hotel',
            city: 'الجزائر',
            createdAt: '2026-07-20',
          },
          {
            id: 2,
            name: 'مرقد الجبل',
            ownerName: 'فاطمة حسن',
            type: 'mreqed',
            city: 'وهران',
            createdAt: '2026-07-18',
          },
        ]);
      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return (
      <main className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="container-custom py-12 flex items-center justify-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="container-custom py-12">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">لوحة إدارة النظام</h1>
          <p className="text-gray-600 mt-2">إدارة المنصة والمستخدمين والمؤسسات</p>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-8">
          <div className="card">
            <div className="text-gray-600 text-sm mb-2">إجمالي المستخدمين</div>
            <div className="text-3xl font-bold text-gray-900">{stats?.totalUsers}</div>
          </div>
          <div className="card">
            <div className="text-gray-600 text-sm mb-2">إجمالي المؤسسات</div>
            <div className="text-3xl font-bold text-gray-900">{stats?.totalEstablishments}</div>
          </div>
          <div className="card">
            <div className="text-gray-600 text-sm mb-2">المؤسسات المعلقة</div>
            <div className="text-3xl font-bold text-yellow-600">{stats?.pendingEstablishments}</div>
          </div>
          <div className="card">
            <div className="text-gray-600 text-sm mb-2">إجمالي الحجوزات</div>
            <div className="text-3xl font-bold text-green-600">{stats?.totalReservations}</div>
          </div>
          <div className="card">
            <div className="text-gray-600 text-sm mb-2">إجمالي الإيرادات</div>
            <div className="text-3xl font-bold text-blue-600">{stats?.totalRevenue} دج</div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <div className="card">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-gray-900">المؤسسات المعلقة التحقق</h2>
                <Link href="/admin/establishments" className="text-blue-600 hover:underline">
                  عرض الكل
                </Link>
              </div>

              {pendingEstablishments.length === 0 ? (
                <p className="text-gray-600">لا توجد مؤسسات معلقة</p>
              ) : (
                <div className="space-y-4">
                  {pendingEstablishments.map((establishment) => (
                    <div key={establishment.id} className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50 transition">
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <h3 className="font-semibold text-gray-900">{establishment.name}</h3>
                          <p className="text-sm text-gray-600">المالك: {establishment.ownerName}</p>
                          <p className="text-sm text-gray-600 mt-1">
                            📍 {establishment.city} • {establishment.type === 'hotel' ? 'فندق' : 'مرقد'}
                          </p>
                        </div>
                        <span className="inline-block bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full text-sm font-medium">
                          قيد الانتظار
                        </span>
                      </div>
                      <p className="text-sm text-gray-600 mb-3">
                        تاريخ الإنشاء: {new Date(establishment.createdAt).toLocaleDateString('ar-DZ')}
                      </p>
                      <div className="flex gap-2">
                        <button className="flex-1 btn-primary text-sm">
                          الموافقة
                        </button>
                        <button className="flex-1 btn-secondary text-sm">
                          الرفض
                        </button>
                        <button className="flex-1 btn-secondary text-sm">
                          عرض التفاصيل
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div>
            <div className="card mb-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">الإجراءات الإدارية</h2>
              <div className="space-y-2">
                <Link href="/admin/establishments" className="block w-full btn-secondary text-center">
                  إدارة المؤسسات
                </Link>
                <Link href="/admin/users" className="block w-full btn-secondary text-center">
                  إدارة المستخدمين
                </Link>
                <Link href="/admin/reservations" className="block w-full btn-secondary text-center">
                  عرض الحجوزات
                </Link>
                <Link href="/admin/reports" className="block w-full btn-secondary text-center">
                  التقارير
                </Link>
              </div>
            </div>

            <div className="card">
              <h2 className="text-xl font-bold text-gray-900 mb-4">آخر النشاطات</h2>
              <ul className="space-y-3 text-sm">
                <li className="flex items-start gap-2">
                  <span className="text-green-600 font-bold">✓</span>
                  <div>
                    <p className="text-gray-900 font-medium">3 مؤسسات جديدة</p>
                    <p className="text-gray-600 text-xs">قبل ساعة</p>
                  </div>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 font-bold">✓</span>
                  <div>
                    <p className="text-gray-900 font-medium">15 حجز جديد</p>
                    <p className="text-gray-600 text-xs">قبل يومين</p>
                  </div>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-yellow-600 font-bold">⚠</span>
                  <div>
                    <p className="text-gray-900 font-medium">5 مستخدمين جدد</p>
                    <p className="text-gray-600 text-xs">قبل 3 أيام</p>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
