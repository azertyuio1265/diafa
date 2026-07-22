'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import Navbar from '@/components/Navbar';

interface Room {
  id: number;
  name: string;
  type: string;
  capacity: number;
  price: number;
  available: boolean;
}

interface Establishment {
  id: number;
  name: string;
  type: string;
  city: string;
  address: string;
  description: string;
  rating: number;
  reviews: number;
  rooms: Room[];
}

export default function EstablishmentPage() {
  const params = useParams();
  const id = params.id as string;
  const [establishment, setEstablishment] = useState<Establishment | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedRoom, setSelectedRoom] = useState<Room | null>(null);

  useEffect(() => {
    const fetchEstablishment = async () => {
      try {
        const response = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/establishments/${id}`
        );
        if (response.ok) {
          const data = await response.json();
          setEstablishment(data);
        }
      } catch (error) {
        console.error('Error fetching establishment:', error);
        // Mock data for demo
        setEstablishment({
          id: 1,
          name: 'فندق القصر',
          type: 'hotel',
          city: 'الجزائر',
          address: 'شارع ديدوش مراد، الجزائر العاصمة',
          description: 'فندق فاخر يقدم أفضل الخدمات في قلب العاصمة الجزائرية',
          rating: 4.5,
          reviews: 120,
          rooms: [
            {
              id: 1,
              name: 'غرفة مفردة',
              type: 'single',
              capacity: 1,
              price: 50,
              available: true,
            },
            {
              id: 2,
              name: 'غرفة مزدوجة',
              type: 'double',
              capacity: 2,
              price: 80,
              available: true,
            },
            {
              id: 3,
              name: 'جناح فاخر',
              type: 'suite',
              capacity: 4,
              price: 150,
              available: false,
            },
          ],
        });
      } finally {
        setLoading(false);
      }
    };

    fetchEstablishment();
  }, [id]);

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

  if (!establishment) {
    return (
      <main className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="container-custom py-12">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-gray-900">لم يتم العثور على المؤسسة</h1>
            <Link href="/" className="mt-4 inline-block btn-primary">
              العودة للرئيسية
            </Link>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="container-custom py-12">
        <button
          onClick={() => window.history.back()}
          className="mb-6 text-blue-600 hover:text-blue-800 flex items-center gap-2"
        >
          ← العودة
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <div className="card mb-6">
              <div className="relative h-80 bg-gradient-to-r from-blue-400 to-blue-600 rounded-lg mb-6 flex items-center justify-center">
                <div className="text-white text-8xl">🏨</div>
              </div>

              <h1 className="text-4xl font-bold text-gray-900 mb-4">
                {establishment.name}
              </h1>

              <div className="flex items-center gap-4 mb-6">
                <div className="flex items-center">
                  <span className="text-yellow-400 text-xl">⭐</span>
                  <span className="ms-2 font-bold text-lg text-gray-900">
                    {establishment.rating}
                  </span>
                  <span className="text-gray-600 ms-2">
                    ({establishment.reviews} تقييم)
                  </span>
                </div>
                <span className="inline-block bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">
                  {establishment.type === 'hotel' ? 'فندق' : 'مرقد'}
                </span>
              </div>

              <div className="mb-6">
                <p className="text-gray-600 mb-2">📍 {establishment.address}</p>
              </div>

              <div className="mb-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">عن المكان</h2>
                <p className="text-gray-700 leading-relaxed">
                  {establishment.description}
                </p>
              </div>

              <div className="mb-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">الخدمات</h2>
                <ul className="grid grid-cols-2 gap-4">
                  <li className="flex items-center gap-2">
                    <span>✓</span> WiFi مجاني
                  </li>
                  <li className="flex items-center gap-2">
                    <span>✓</span> موقف سيارات
                  </li>
                  <li className="flex items-center gap-2">
                    <span>✓</span> مطعم
                  </li>
                  <li className="flex items-center gap-2">
                    <span>✓</span> حمام سباحة
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div>
            <div className="card mb-6 sticky top-24">
              <h3 className="text-xl font-bold text-gray-900 mb-4">الغرف المتاحة</h3>
              <div className="space-y-3 max-h-96 overflow-y-auto">
                {establishment.rooms.map((room) => (
                  <button
                    key={room.id}
                    onClick={() => setSelectedRoom(room)}
                    className={`w-full p-4 rounded-lg border-2 transition ${
                      selectedRoom?.id === room.id
                        ? 'border-blue-600 bg-blue-50'
                        : room.available
                        ? 'border-gray-200 hover:border-blue-400'
                        : 'border-gray-200 opacity-50 cursor-not-allowed'
                    }`}
                    disabled={!room.available}
                  >
                    <div className="text-right">
                      <h4 className="font-semibold text-gray-900">{room.name}</h4>
                      <p className="text-sm text-gray-600">
                        السعة: {room.capacity} أشخاص
                      </p>
                      <p className="text-lg font-bold text-blue-600 mt-2">
                        {room.price} دج/ليلة
                      </p>
                      {!room.available && (
                        <p className="text-sm text-red-600 mt-2">غير متاح</p>
                      )}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {selectedRoom && (
              <div className="card">
                <h3 className="text-xl font-bold text-gray-900 mb-4">ملخص الحجز</h3>
                <div className="space-y-3 mb-6">
                  <div className="flex justify-between">
                    <span className="text-gray-700">الغرفة:</span>
                    <span className="font-semibold text-gray-900">{selectedRoom.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-700">السعر:</span>
                    <span className="font-semibold text-gray-900">{selectedRoom.price} دج</span>
                  </div>
                </div>
                <Link
                  href={`/reservation/${establishment.id}/${selectedRoom.id}`}
                  className="btn-primary w-full text-center"
                >
                  احجز الآن
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
