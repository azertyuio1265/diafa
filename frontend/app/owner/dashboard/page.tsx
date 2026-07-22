'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';

interface OwnerStats {
  totalEstablishments: number;
  totalRooms: number;
  pendingReservations: number;
  acceptedReservations: number;
  totalRevenue: number;
}

interface PendingReservation {
  id: number;
  clientName: string;
  roomName: string;
  checkIn: string;
  checkOut: string;
  status: string;
}

export default function OwnerDashboard() {
  const [stats, setStats] = useState<OwnerStats | null>(null);
  const [reservations, setReservations] = useState<PendingReservation[]>([]);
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
          totalEstablishments: 2,
          totalRooms: 8,
          pendingReservations: 3,
          acceptedReservations: 15,
          totalRevenue: 5200,
        });

        setReservations([
          {
            id: 1,
            clientName: 'أحمد محمد',
            roomName: 'غرفة مزدوجة',
            checkIn: '2026-08-01',
            checkOut: '2026-08-05',
            status: 'pending',
          },
          {
            id: 2,
            clientName: 'فاطمة علي',
            roomName: 'جناح فاخر',
            checkIn: '2026-08-10',
            checkOut: '2026-08-15',
            status: 'pending',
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
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">لوحة التحكم - المالك</h1>
            <p className="text-gray-600 mt-2">مرحبا بك في لوحة التحكم الخاصة بك</p>
          </div>
          <Link href="/owner/new-establishment" className="btn-primary">
            + إضافة فندق/مرقد جديد
          </Link>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-8">
          <div className="card">
            <div className="text-gray-600 text-sm mb-2">إجمالي الفنادق</div>
            <div className="text-3xl font-bold text-gray-900">{stats?.totalEstablishments}</div>
          </div>
          <div className="card">
            <div className="text-gray-600 text-sm mb-2">إجمالي الغرف</div>
            <div className="text-3xl font-bold text-gray-900">{stats?.totalRooms}</div>
          </div>
          <div className="card">
            <div className="text-gray-600 text-sm mb-2">الحجوزات المعلقة</div>
            <div className="text-3xl font-bold text-yellow-600">{stats?.pendingReservations}</div>
          </div>
          <div className="card">
            <div className="text-gray-600 text-sm mb-2">الحجوزات المقبولة</div>
            <div className="text-3xl font-bold text-green-600">{stats?.acceptedReservations}</div>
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
                <h2 className="text-2xl font-bold text-gray-900">الحجوزات المعلقة</h2>
                <Link href="/owner/reservations" className="text-blue-600 hover:underline">
                  عرض الكل
                </Link>
              </div>

              {reservations.length === 0 ? (
                <p className="text-gray-600">لا توجد حجوزات معلقة</p>
              ) : (
                <div className="space-y-4">
                  {reservations.map((reservation) => (
                    <div key={reservation.id} className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50 transition">
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <h3 className="font-semibold text-gray-900">{reservation.clientName}</h3>
                          <p className="text-sm text-gray-600">{reservation.roomName}</p>
                        </div>
                        <span className="inline-block bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full text-sm font-medium">
                          قيد الانتظار
                        </span>
                      </div>
                      <p className="text-sm text-gray-600 mb-3">
                        📅 {new Date(reservation.checkIn).toLocaleDateString('ar-DZ')} - {new Date(reservation.checkOut).toLocaleDateString('ar-DZ')}
                      </p>
                      <div className="flex gap-2">
                        <button className="flex-1 btn-primary text-sm">
                          قبول
                        </button>
                        <button className="flex-1 btn-secondary text-sm">
                          رفض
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
              <h2 className="text-xl font-bold text-gray-900 mb-4">الإجراءات السريعة</h2>
              <div className="space-y-2">
                <Link href="/owner/establishments" className="block w-full btn-secondary text-center">
                  إدارة الفنادق
                </Link>
                <Link href="/owner/rooms" className="block w-full btn-secondary text-center">
                  إدارة الغرف
                </Link>
                <Link href="/owner/profile" className="block w-full btn-secondary text-center">
                  تحديث الملف الشخصي
                </Link>
              </div>
            </div>

            <div className="card">
              <h2 className="text-xl font-bold text-gray-900 mb-4">معلومات إضافية</h2>
              <ul className="space-y-3 text-sm text-gray-600">
                <li className="flex items-start gap-2">
                  <span className="text-blue-600">✓</span>
                  <span>استجب للحجوزات في أسرع وقت</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-600">✓</span>
                  <span>حدّث معلومات الغرف بانتظام</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-600">✓</span>
                  <span>تواصل مع العملاء بوضوح</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
