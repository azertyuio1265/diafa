'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';

interface Establishment {
  id: number;
  name: string;
  type: string;
  city: string;
  address: string;
  description: string;
  rating: number;
  reviews: number;
  image?: string;
}

interface EstablishmentsListProps {
  searchParams: {
    city: string;
    type: string;
    checkIn: string;
    checkOut: string;
  };
}

export default function EstablishmentsList({ searchParams }: EstablishmentsListProps) {
  const [establishments, setEstablishments] = useState<Establishment[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchEstablishments = async () => {
      setLoading(true);
      try {
        const params = new URLSearchParams();
        if (searchParams.city) params.append('city', searchParams.city);
        if (searchParams.type) params.append('type', searchParams.type);

        const response = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/establishments?${params.toString()}`
        );
        if (response.ok) {
          const data = await response.json();
          setEstablishments(data);
        }
      } catch (error) {
        console.error('Error fetching establishments:', error);
        // Mock data for demo
        setEstablishments([
          {
            id: 1,
            name: 'فندق القصر',
            type: 'hotel',
            city: 'الجزائر',
            address: 'شارع ديدوش مراد',
            description: 'فندق فاخر في قلب العاصمة',
            rating: 4.5,
            reviews: 120,
          },
          {
            id: 2,
            name: 'مرقد النرجس',
            type: 'mreqed',
            city: 'وهران',
            address: 'حي الزيبان',
            description: 'مرقد هادئ وسط الطبيعة',
            rating: 4.2,
            reviews: 85,
          },
        ]);
      } finally {
        setLoading(false);
      }
    };

    fetchEstablishments();
  }, [searchParams]);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {establishments.map((establishment) => (
        <Link
          key={establishment.id}
          href={`/establishment/${establishment.id}`}
        >
          <div className="card hover:shadow-lg transition cursor-pointer h-full overflow-hidden">
            <div className="relative h-48 bg-gradient-to-r from-blue-400 to-blue-600 rounded-lg mb-4 flex items-center justify-center">
              <div className="text-white text-4xl">🏨</div>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">
              {establishment.name}
            </h3>
            <p className="text-sm text-gray-600 mb-2">
              📍 {establishment.address}
            </p>
            <p className="text-gray-700 mb-4 line-clamp-2">
              {establishment.description}
            </p>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center">
                <span className="text-yellow-400">⭐</span>
                <span className="ms-1 font-semibold text-gray-900">
                  {establishment.rating}
                </span>
                <span className="text-gray-600 text-sm ms-2">
                  ({establishment.reviews} تقييم)
                </span>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <span className="inline-block bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">
                {establishment.type === 'hotel' ? 'فندق' : 'مرقد'}
              </span>
              <button className="btn-primary text-sm">
                احجز الآن
              </button>
            </div>
          </div>
        </Link>
      ))}
    </div>
  );
}
