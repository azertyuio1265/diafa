'use client';

import { useState } from 'react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import SearchBar from '@/components/SearchBar';
import EstablishmentsList from '@/components/EstablishmentsList';

export default function Home() {
  const [searchParams, setSearchParams] = useState({
    city: '',
    type: '',
    checkIn: '',
    checkOut: '',
  });

  return (
    <main className="min-h-screen bg-gray-50">
      <Navbar />
      <Hero />
      <SearchBar onSearch={setSearchParams} />
      
      <div className="container-custom py-12">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900">
            الفنادق والمرقد المتاحة
          </h2>
          <p className="mt-2 text-gray-600">
            اختر من بين أفضل الفنادق والمرقد في الجزائر
          </p>
        </div>
        
        <EstablishmentsList searchParams={searchParams} />
      </div>

      <footer className="border-t border-gray-200 bg-white py-8 mt-12">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="font-bold text-gray-900 mb-4">Diyafa</h3>
              <p className="text-sm text-gray-600">
                منصة حجز الفنادق والمرقد الموثوقة في الجزائر
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-gray-900 mb-4">للعملاء</h4>
              <ul className="space-y-2 text-sm">
                <li><Link href="/search" className="text-gray-600 hover:text-blue-600">البحث</Link></li>
                <li><Link href="/reservations" className="text-gray-600 hover:text-blue-600">حجوزاتي</Link></li>
                <li><Link href="/profile" className="text-gray-600 hover:text-blue-600">ملفي الشخصي</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-gray-900 mb-4">للمالكين</h4>
              <ul className="space-y-2 text-sm">
                <li><Link href="/owner/dashboard" className="text-gray-600 hover:text-blue-600">لوحة التحكم</Link></li>
                <li><Link href="/owner/listings" className="text-gray-600 hover:text-blue-600">إدارة الفنادق</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-gray-900 mb-4">آخر</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="text-gray-600 hover:text-blue-600">عن Diyafa</a></li>
                <li><a href="#" className="text-gray-600 hover:text-blue-600">الشروط والأحكام</a></li>
                <li><a href="#" className="text-gray-600 hover:text-blue-600">سياسة الخصوصية</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-200 pt-8 text-center text-sm text-gray-600">
            <p>&copy; 2026 Diyafa. جميع الحقوق محفوظة.</p>
          </div>
        </div>
      </footer>
    </main>
  );
}
