// Di dalam file: frontend/src/JasaCoPage.jsx
import React, { useState, useEffect } from 'react';
import axiosInstance from './utils/axiosInstance';
import { useAuth } from './AuthContext';

function JasaCoPage() {
  const [availableOrders, setAvailableOrders] = useState([]);
  const [assignedOrders, setAssignedOrders] = useState([]);
  const [actualPrices, setActualPrices] = useState({}); 
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const { user } = useAuth();

  const fetchAllData = async () => {
    setLoading(true);
    setError('');
    try {
      const [availableRes, assignedRes] = await Promise.all([
        axiosInstance.get('/orders/jasa-co/available/'),
        axiosInstance.get('/orders/jasa-co/assigned/')
      ]);
      setAvailableOrders(availableRes.data);
      setAssignedOrders(assignedRes.data);
    } catch (err) {
      console.error("Gagal mengambil data order:", err);
      setError('Gagal mengambil data. Coba refresh halaman.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user?.role === 'JASA_CHECKOUT') {
      fetchAllData();
    }
  }, [user]);

  const handleTakeOrder = async (orderId) => {
    if (!window.confirm("Apakah Anda yakin ingin mengambil pekerjaan ini?")) return;
    try {
      await axiosInstance.post(`/orders/jasa-co/${orderId}/take/`);
      alert("Pekerjaan berhasil diambil!");
      fetchAllData(); 
    } catch (err) {
      alert("Gagal mengambil pekerjaan. Mungkin sudah diambil orang lain.");
    }
  };

  const handleCompleteOrder = async (orderId) => {
    const actualPrice = actualPrices[orderId];
    if (!actualPrice || actualPrice <= 0) {
      alert("Harap masukkan harga checkout asli yang valid.");
      return;
    }
    if (!window.confirm(`Anda akan menyelesaikan order ini dengan harga asli Rp ${actualPrice}. Lanjutkan?`)) return;
    try {
      await axiosInstance.patch(`/orders/jasa-co/${orderId}/complete/`, {
        actual_checkout_price: actualPrice
      });
      alert("Pekerjaan berhasil diselesaikan!");
      fetchAllData();
    } catch (err) {
      console.error("Gagal menyelesaikan order:", err);
      alert("Gagal menyelesaikan pekerjaan.");
    }
  };
  
  const handlePriceChange = (orderId, value) => {
    setActualPrices(prev => ({ ...prev, [orderId]: value }));
  };

  if (loading) return <div className="text-center p-10">Memuat pekerjaan...</div>;
  if (error) return <div className="text-center p-10 text-red-500">{error}</div>;
  if (user?.role !== 'JASA_CHECKOUT') {
    return <div className="text-center p-10 text-red-500">Akses Ditolak.</div>;
  }

  // Fungsi render tabel (agar tidak duplikat kode)
  const renderTable = (title, orders, isAssignedTable = false) => (
    <div className="mb-10">
      <h2 className="text-2xl font-semibold text-gray-700 mb-4">{title}</h2>
      <div className="bg-white shadow-md rounded-lg overflow-hidden">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Order ID</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Pembeli</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Item</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Total Bayar</th>
              {isAssignedTable && <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Input Harga Asli</th>}
              <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">Aksi</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {orders.length > 0 ? (
              orders.map((order) => (
                <tr key={order.id}>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{order.id}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{order.buyer_email}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {order.items.map((item, index) => <div key={index}>{item.quantity}x {item.product_name}</div>)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    Rp {parseFloat(order.total_order_price).toLocaleString('id-ID')}
                  </td>
                  
                  {isAssignedTable && (
                    <td className="px-6 py-4 whitespace-nowrap text-sm">
                      <input
                        type="number"
                        placeholder="Contoh: 15000"
                        value={actualPrices[order.id] || ''}
                        onChange={(e) => handlePriceChange(order.id, e.target.value)}
                        className="w-32 px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                      />
                    </td>
                  )}
                  
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-center">
                    {isAssignedTable ? (
                      <button 
                        onClick={() => handleCompleteOrder(order.id)}
                        className="bg-green-600 hover:bg-green-700 text-white font-medium py-2 px-4 rounded-md text-sm"
                      >
                        Selesaikan
                      </button>
                    ) : (
                      <button 
                        onClick={() => handleTakeOrder(order.id)}
                        className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-md text-sm"
                      >
                        Ambil
                      </button>
                    )}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={isAssignedTable ? 6 : 5} className="text-center text-gray-500 py-6">
                  Tidak ada pekerjaan.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Pekerjaan Jasa CO</h1>
      
      {/* Render Tabel 1 */}
      {renderTable("Pekerjaan Tersedia (Pending)", availableOrders, false)}
      
      {/* Render Tabel 2 */}
      {renderTable("Pekerjaan Saya (Sedang Dikerjakan)", assignedOrders, true)}
    </div>
  );
}

export default JasaCoPage;