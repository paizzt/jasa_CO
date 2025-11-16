// Di dalam file: frontend/src/AboutPage.jsx
import React from 'react';
import { Link } from 'react-router-dom'; // Kita akan butuh Link untuk CTA

function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto space-y-12">
      
      {/* --- 1. HERO UNIT (BANNER) --- */}
      <div className="bg-white rounded-lg shadow-md p-10 text-center">
        <h1 className="text-4xl md:text-5xl font-bold text-blue-600 mb-4">
          Misi Kami
        </h1>
        <p className="text-lg text-gray-700 max-w-2xl mx-auto">
          Menyederhanakan pengalaman belanja online Anda dengan transparansi harga total dan layanan checkout yang superior.
        </p>
      </div>

      {/* --- 2. FITUR UTAMA (DENGAN IKON) --- */}
      <div className="bg-white rounded-lg shadow-md p-8">
        <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">Apa yang Kami Tawarkan?</h2>
        <div className="grid md:grid-cols-2 gap-8">
          
          {/* Fitur 1: Perbandingan Harga */}
          <div className="flex items-start space-x-4">
            <div className="flex-shrink-0 bg-blue-100 text-blue-600 p-3 rounded-full">
              {/* Ikon Tag Harga (SVG) */}
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5l7 7-7 7H7V3z" />
              </svg>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Perbandingan Harga Otomatis</h3>
              <p className="text-gray-600">
                Kami memantau harga di Tokopedia, Shopee, & lainnya sehingga Anda tidak perlu repot. Hemat uang dengan data *real-time* yang kami kumpulkan.
              </p>
            </div>
          </div>
          
          {/* Fitur 2: Jasa Checkout */}
          <div className="flex items-start space-x-4">
            <div className="flex-shrink-0 bg-blue-100 text-blue-600 p-3 rounded-full">
              {/* Ikon Keranjang Belanja (SVG) */}
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4z" />
              </svg>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Layanan Jasa Checkout (Jastip)</h3>
              <p className="text-gray-600">
                Tim Jasa CO kami yang ahli akan mengurus checkout Anda, memanfaatkan promo tersembunyi untuk penghematan maksimal.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* --- 3. KARTU PERAN PENGGUNA --- */}
      <div>
        <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">Platform Kami Didesain untuk Anda</h2>
        <div className="grid md:grid-cols-3 gap-6">
          
          {/* Kartu 1: Pembeli */}
          <div className="bg-white rounded-lg shadow-md p-6 text-center">
            <div className="flex-shrink-0 bg-blue-100 text-blue-600 p-3 rounded-full w-12 h-12 mx-auto mb-4 flex items-center justify-center">
              {/* Ikon User */}
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Pembeli</h3>
            <p className="text-gray-600 text-sm">Anda! Nikmati perbandingan harga dan gunakan layanan Jasa CO untuk hemat waktu dan uang.</p>
          </div>
          
          {/* Kartu 2: Jasa CO */}
          <div className="bg-white rounded-lg shadow-md p-6 text-center">
            <div className="flex-shrink-0 bg-blue-100 text-blue-600 p-3 rounded-full w-12 h-12 mx-auto mb-4 flex items-center justify-center">
              {/* Ikon Briefcase */}
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.031 23.031 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m10 0h-2M4 6h2m6-4v2m0 8v.01M12 12v.01" /></svg>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Tim Jasa CO</h3>
            <p className="text-gray-600 text-sm">Mitra freelance kami yang berburu promo dan membantu Anda melakukan checkout.</p>
          </div>
          
          {/* Kartu 3: Admin */}
          <div className="bg-white rounded-lg shadow-md p-6 text-center">
            <div className="flex-shrink-0 bg-blue-100 text-blue-600 p-3 rounded-full w-12 h-12 mx-auto mb-4 flex items-center justify-center">
              {/* Ikon Cog/Setting */}
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.096 2.572-1.065z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Admin</h3>
            <p className="text-gray-600 text-sm">Tim kami yang mengelola produk dan memastikan semua berjalan lancar.</p>
          </div>
        </div>
      </div>

      {/* --- 4. CALL TO ACTION (CTA) --- */}
      <div className="bg-blue-600 text-white rounded-lg shadow-md p-10 text-center">
        <h2 className="text-3xl font-bold mb-4">Siap untuk Mulai?</h2>
        <p className="text-lg text-blue-100 mb-6 max-w-lg mx-auto">
          Daftar hari ini sebagai pembeli dan mulailah berbelanja dengan lebih cerdas.
        </p>
        <Link 
          to="/register" 
          className="bg-white text-blue-600 font-bold py-3 px-6 rounded-md text-lg hover:bg-gray-100 transition-colors"
        >
          Daftar Sekarang
        </Link>
      </div>

    </div>
  );
}

export default AboutPage;