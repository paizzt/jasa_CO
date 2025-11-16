// Di dalam file: frontend/src/DashboardPage.jsx
import React, { useState, useEffect } from 'react';
import axiosInstance from './utils/axiosInstance'; 
import { useAuth } from './AuthContext';

function DashboardPage() {
  const [summary, setSummary] = useState(null);
  const [performance, setPerformance] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const { user } = useAuth();

  useEffect(() => {
    if (user?.role !== 'ADMIN') {
      setError('Anda tidak punya hak akses ke halaman ini.');
      setLoading(false);
      return;
    }

    const fetchData = async () => {
      try {
        setLoading(true);
        setError('');
        
        // Ambil data secara bersamaan
        const [summaryRes, performanceRes] = await Promise.all([
          axiosInstance.get('/reports/summary/'),
          axiosInstance.get('/reports/tim-co-performance/')
        ]);
        
        setSummary(summaryRes.data);
        setPerformance(performanceRes.data);
        
      } catch (err) {
        console.error("Gagal mengambil data dashboard:", err);
        setError('Gagal mengambil data. Mungkin token Anda kedaluwarsa?');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [user]);

  if (loading) {
    return <div className="text-center p-10">Memuat data dashboard...</div>;
  }
  if (error) {
    return <div className="text-center p-10 text-red-500">{error}</div>;
  }
  if (user?.role !== 'ADMIN') {
    return <div className="text-center p-10 text-red-500">Akses Ditolak.</div>;
  }

  // Komponen Kartu Statistik
  const StatCard = ({ title, value }) => (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h3 className="text-sm font-medium text-gray-500 truncate">{title}</h3>
      <p className="mt-1 text-3xl font-semibold text-gray-900">{value}</p>
    </div>
  );

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Dashboard Admin</h1>
      
      {/* 3. Tampilkan Data Rangkuman (Kartu Statistik) */}
      {summary && (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4 mb-8">
          <StatCard 
            title="Total Order Selesai" 
            value={summary.total_orders_completed} 
          />
          <StatCard 
            title="Order Jasa CO Selesai" 
            value={summary.total_jasa_co_orders_completed} 
          />
          <StatCard 
            title="Total Profit Tim CO" 
            value={`Rp ${parseFloat(summary.total_profit_paid_to_tim_co).toLocaleString('id-ID')}`}
          />
          <StatCard 
            title="Total User Pembeli" 
            value={summary.total_pembeli_users} 
          />
        </div>
      )}
      
      {/* 4. Tampilkan Data Performa Tim CO (Tabel) */}
      <h2 className="text-2xl font-semibold text-gray-700 mb-4">Performa Tim Jasa Checkout</h2>
      <div className="bg-white shadow-md rounded-lg overflow-hidden">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Email</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Nama Lengkap</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Total Order Selesai</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Total Profit (Gaji)</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {performance.length > 0 ? (
              performance.map((tim) => (
                <tr key={tim.id}>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{tim.email}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{tim.nama_lengkap}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{tim.total_orders_completed}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    Rp {parseFloat(tim.total_profit_earned).toLocaleString('id-ID')}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="4" className="text-center text-gray-500 py-6">Belum ada data performa.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default DashboardPage;