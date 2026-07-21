'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userRole, setUserRole] = useState<'client' | 'owner' | 'admin' | null>(null);

  return (
    <nav className="sticky top-0 z-50 border-b border-gray-200 bg-white shadow-sm">
      <div className="container-custom">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center space-x-2 rtl:space-x-reverse">
            <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold">D</span>
            </div>
            <span className="text-xl font-bold text-gray-900">Diyafa</span>
          </Link>

          <div className="hidden md:flex items-center space-x-6 rtl:space-x-reverse">
            <Link href="/" className="text-gray-700 hover:text-blue-600 font-medium">
              الرئيسية
            </Link>
            <Link href="/search" className="text-gray-700 hover:text-blue-600 font-medium">
              البحث
            </Link>
            <Link href="/about" className="text-gray-700 hover:text-blue-600 font-medium">
              عن Diyafa
            </Link>
          </div>

          <div className="flex items-center space-x-4 rtl:space-x-reverse">
            {!isLoggedIn ? (
              <>
                <Link href="/login" className="text-gray-700 hover:text-blue-600 font-medium">
                  دخول
                </Link>
                <Link href="/register" className="btn-primary text-sm">
                  إنشاء حساب
                </Link>
              </>
            ) : (
              <div className="flex items-center space-x-4 rtl:space-x-reverse">
                {userRole === 'client' && (
                  <Link href="/reservations" className="text-gray-700 hover:text-blue-600">
                    حجوزاتي
                  </Link>
                )}
                {userRole === 'owner' && (
                  <Link href="/owner/dashboard" className="text-gray-700 hover:text-blue-600">
                    لوحة التحكم
                  </Link>
                )}
                {userRole === 'admin' && (
                  <Link href="/admin/dashboard" className="text-gray-700 hover:text-blue-600">
                    إدارة النظام
                  </Link>
                )}
                <button
                  onClick={() => {
                    setIsLoggedIn(false);
                    setUserRole(null);
                  }}
                  className="text-gray-700 hover:text-red-600"
                >
                  خروج
                </button>
              </div>
            )}
          </div>

          <button
            className="md:hidden"
            onClick={() => setIsOpen(!isOpen)}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={isOpen ? 'M6 18L18 6M6 6l12 12' : 'M4 6h16M4 12h16M4 18h16'} />
            </svg>
          </button>
        </div>
      </div>
    </nav>
  );
}
