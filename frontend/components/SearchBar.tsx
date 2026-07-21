'use client';

import { useState } from 'react';

interface SearchBarProps {
  onSearch: (params: {
    city: string;
    type: string;
    checkIn: string;
    checkOut: string;
  }) => void;
}

export default function SearchBar({ onSearch }: SearchBarProps) {
  const [city, setCity] = useState('');
  const [type, setType] = useState('');
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch({ city, type, checkIn, checkOut });
  };

  return (
    <div className="container-custom -mt-8 relative z-10 mb-12">
      <div className="card shadow-lg">
        <form onSubmit={handleSearch} className="grid grid-cols-1 md:grid-cols-5 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              المدينة
            </label>
            <select
              value={city}
              onChange={(e) => setCity(e.target.value)}
              className="input-field w-full"
            >
              <option value="">اختر المدينة</option>
              <option value="algiers">الجزائر العاصمة</option>
              <option value="oran">وهران</option>
              <option value="constantine">قسنطينة</option>
              <option value="tlemcen">تلمسان</option>
              <option value="bejaia">بجاية</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              نوع المكان
            </label>
            <select
              value={type}
              onChange={(e) => setType(e.target.value)}
              className="input-field w-full"
            >
              <option value="">الكل</option>
              <option value="hotel">فندق</option>
              <option value="mreqed">مرقد</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              تاريخ الوصول
            </label>
            <input
              type="date"
              value={checkIn}
              onChange={(e) => setCheckIn(e.target.value)}
              className="input-field w-full"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              تاريخ المغادرة
            </label>
            <input
              type="date"
              value={checkOut}
              onChange={(e) => setCheckOut(e.target.value)}
              className="input-field w-full"
            />
          </div>

          <div className="flex items-end">
            <button
              type="submit"
              className="btn-primary w-full"
            >
              بحث
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
