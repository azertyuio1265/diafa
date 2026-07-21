'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';

interface Reservation {
  id: number;
  establishmentName: string;
  roomName: string;
  checkIn: string;
  checkOut: string;
  status: 'pending' | 'accepted' | 'rejected' | 'cancelled';
  totalPrice: number;
}

export default function ReservationsPage() {
  const [reservations, setReservations] = useState<Reservation[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<'all' | 'pending' | 'accepted' | 'rejected'>('all');

  useEffect(() => {
    const fetchReservations = async () => {
      try {
        const token = localStorage.getItem('token');
        if (!token) {
          window.location.href = '/login';
          return;
        }

        const response = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/reservations/me`,
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );

        if (response.ok) {
          const data = await response.json();
          setReservations(data);
        }
      } catch (error) {
        console.error('Error fetching reservations:', error);
        // Mock data for demo
        setReservations([
          {
            id: 1,
            establishmentName: 'فندق القصر',
            roomName: 'غرفة مزدوجة',
            checkIn: '2026-08-01',
            checkOut: '2026-08-05',
            status: 'accepted',
            totalPrice: 400,
          },
          {
            id: 2,
            establishmentName: 'مرقد النرجس',
            roomName: 'جناح فاخر',
            checkIn: '2026-09-10',
            checkOut: '2026-09-15',
            status: 'pending',
            totalPrice: 750,
          },
        ]);
      } finally {
        setLoading(false);
      }
    };

    fetchReservations();
  }, []);

  const filteredReservations = filter === 'all' 
    ? reservations 
    : reservations.filter(r => r.status === filter);

  const getStatusBadge = (status: string) => {
    const badges = {
      pending: 'bg-yellow-100 text-yellow-800',
      accepted: 'bg-green-100 text-green-800',
      rejected: 'bg-red-100 text-red-800',
      cancelled: 'bg-gray-100 text-gray-800',
    };
    return badges[status as keyof typeof badges] || 'bg-gray-100';
  };

  const getStatusText = (status: string) => {
    const texts = {
      pending: 'قيد الانتظار',
      accepted: 'مقبولة',
      rejected: 'مرفوضة',
      cancelled: 'ملغاة',
    };
    return texts[status as keyof typeof texts] || status;
  };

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
          <h1 className="text-3xl font-bold text-gray-900 mb-2">حجوزاتي</h1>
          <p className="text-gray-600">إدارة وتتبع جميع حجوزاتك</p>
        </div>

        <div className="mb-6 flex gap-2 flex-wrap">
          {(['all', 'pending', 'accepted', 'rejected'] as const).map((status) => (
            <button
              key={status}
              onClick={() => setFilter(status)}
              className={`px-4 py-2 rounded-lg font-medium transition ${
                filter === status
                  ? 'bg-blue-600 text-white'
                  : 'bg-white border border-gray-200 text-gray-700 hover:bg-gray-50'
              }`}
            >
              {status === 'all' ? 'الكل' : getStatusText(status)}
            </button>
          ))}
        </div>

        {filteredReservations.length === 0 ? (
          <div className="card text-center py-12">
            <p className="text-gray-600 mb-4">لا توجد حجوزات</p>
            <Link href="/" className="btn-primary inline-block">
              ابدأ الحجز الآن
            </Link>
          </div>
        ) : (
          <div className="grid gap-4">
            {filteredReservations.map((reservation) => (
              <div key={reservation.id} className="card">
                <div className="grid grid-cols-1 md:grid-cols-5 gap-4 items-center">
                  <div>
                    <p className="text-sm text-gray-600">المؤسسة</p>
                    <p className="font-semibold text-gray-900">{reservation.establishmentName}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">الغرفة</p>
                    <p className="font-semibold text-gray-900">{reservation.roomName}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">التاريخ</p>
                    <p className="font-semibold text-gray-900">
                      {new Date(reservation.checkIn).toLocaleDateString('ar-DZ')} - {new Date(reservation.checkOut).toLocaleDateString('ar-DZ')}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">الحالة</p>
                    <span className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${getStatusBadge(reservation.status)}`}>
                      {getStatusText(reservation.status)}
                    </span>
                  </div>
                  <div className="text-left">
                    <p className="text-lg font-bold text-blue-600">
                      {reservation.totalPrice} دج
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
