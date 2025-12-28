// Di dalam file: frontend/src/HomePage.jsx
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

function HomePage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('');
  const [searchTerm, setSearchTerm] = useState('');

  // --- LOGIC FETCH DATA ---
  const fetchProducts = async (categoryId, search) => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (categoryId) params.append('category', categoryId);
      if (search) params.append('search', search);
      const url = `http://127.0.0.1:8000/api/store/products/?${params.toString()}`;
      const response = await axios.get(url);
      setProducts(response.data);
    } catch (error) {
      console.error("Gagal mengambil data produk:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await axios.get('http://127.0.0.1:8000/api/store/categories/');
        setCategories(response.data);
      } catch (error) {
        console.error("Gagal mengambil kategori:", error);
      }
    };
    fetchCategories();
    fetchProducts('', '');
  }, []);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    fetchProducts(selectedCategory, searchTerm);
  };

  const selectCategory = (id) => {
    setSelectedCategory(id);
    fetchProducts(id, searchTerm);
  };

  return (
    <div className="space-y-20 pb-20">
      
      {/*Section 1: HERO UTAMA */}
      <section className="relative bg-gray-900 text-white rounded-3xl overflow-hidden shadow-2xl mx-2 md:mx-0">
        {/* Background Image Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-black via-gray-900 to-transparent z-10"></div>
        <img 
          src="https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?ixlib=rb-1.2.1&auto=format&fit=crop&w=1920&q=80" 
          alt="Shopping Banner" 
          className="absolute inset-0 w-full h-full object-cover opacity-40"
        />
        
        <div className="relative z-20 px-8 py-20 md:py-32 md:px-16 max-w-3xl">
          <span className="inline-block py-1 px-3 rounded-full bg-yellow-500 text-yellow-900 text-xs font-bold tracking-wider mb-4">
            PLATFORM NO. 1 DI INDONESIA
          </span>
          <h1 className="text-5xl md:text-7xl font-black mb-6 leading-tight tracking-tight">
            Belanja Hemat <br/> <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-teal-400">Tanpa Ribet.</span>
          </h1>
          <p className="text-lg text-gray-300 mb-8 leading-relaxed max-w-xl">
            Kami membandingkan harga termurah dari seluruh marketplace dan menyediakan Jasa Checkout profesional untuk Anda.
          </p>
          <div className="flex gap-4">
            <a href="#shop" className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-xl font-bold transition-all shadow-lg hover:shadow-blue-500/30 transform hover:-translate-y-1">
              Mulai Belanja
            </a>
            <Link to="/about" className="bg-white/10 hover:bg-white/20 backdrop-blur-md text-white px-8 py-4 rounded-xl font-bold transition-all border border-white/20">
              Pelajari Cara Kerja
            </Link>
          </div>
        </div>
      </section>

      {/* Section 2: STATISTIK (TRUST STRIP) */}
      <section className="grid grid-cols-2 md:grid-cols-4 gap-6 px-4">
        {[
          { label: 'Pengguna Aktif', val: '10.000+', icon: 'Users' },
          { label: 'Produk Terdaftar', val: '5.000+', icon: 'Box' },
          { label: 'Transaksi Sukses', val: '99.9%', icon: 'CheckCircle' },
          { label: 'Support 24/7', val: 'Ready', icon: 'Headphones' },
        ].map((stat, idx) => (
          <div key={idx} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center text-center hover:shadow-md transition-shadow">
            <h3 className="text-3xl font-black text-gray-800 mb-1">{stat.val}</h3>
            <p className="text-sm text-gray-500 font-medium">{stat.label}</p>
          </div>
        ))}
      </section>

      {/* Section 3: SEARCH & FILTERS (Bagian Fungsional) */}
      <section id="shop" className="bg-white p-8 rounded-3xl shadow-lg border border-gray-100 mx-2 md:mx-0">
        <div className="flex flex-col md:flex-row gap-6 items-center justify-between mb-8">
          <div className="w-full md:w-1/2">
            <h2 className="text-2xl font-bold text-gray-800">Cari Barang Impian</h2>
            <p className="text-gray-500 text-sm">Temukan harga terbaik dalam hitungan detik.</p>
          </div>
          <form onSubmit={handleSearchSubmit} className="w-full md:w-1/2 relative">
            <input 
              type="text" 
              placeholder="Ketik nama produk..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-6 pr-14 py-4 rounded-xl bg-gray-50 border-transparent focus:bg-white focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all font-medium"
            />
            <button type="submit" className="absolute right-2 top-2 bottom-2 bg-blue-600 text-white px-4 rounded-lg hover:bg-blue-700 transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
            </button>
          </form>
        </div>

        {/* Category Tags */}
        <div className="flex flex-wrap gap-2">
          <button onClick={() => selectCategory('')} className={`px-5 py-2 rounded-lg text-sm font-bold transition-all ${selectedCategory === '' ? 'bg-gray-900 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}>
            Semua
          </button>
          {categories.map(cat => (
            <button key={cat.id} onClick={() => selectCategory(cat.id)} className={`px-5 py-2 rounded-lg text-sm font-bold transition-all ${selectedCategory == cat.id ? 'bg-gray-900 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}>
              {cat.name}
            </button>
          ))}
        </div>
      </section>

      {/* Section 4: PRODUCT GRID */}
      <section>
        <div className="flex items-center justify-between mb-8 px-2">
          <h2 className="text-3xl font-bold text-gray-900">Rekomendasi Produk</h2>
          <Link to="#" className="text-blue-600 font-bold hover:underline">Lihat Semua &rarr;</Link>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center py-20">Memuat produk terbaik...</div>
        ) : products.length === 0 ? (
          <div className="text-center py-20 bg-gray-50 rounded-3xl border border-dashed border-gray-300">
            <p className="text-gray-500 text-lg">Produk tidak ditemukan.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {products.map(product => (
              <div key={product.id} className="group bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 overflow-hidden flex flex-col">
                <div className="relative h-64 overflow-hidden bg-gray-100">
                  <Link to={`/products/${product.id}`}>
                    <img 
                      src={product.image_url || 'https://via.placeholder.com/400'} 
                      alt={product.name} 
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                  </Link>
                  {/* Badge */}
                  <div className="absolute top-3 right-3 bg-white/90 backdrop-blur text-xs font-bold px-3 py-1 rounded-full shadow-sm">
                    Termurah
                  </div>
                </div>
                
                <div className="p-5 flex-grow flex flex-col">
                  <div className="mb-2">
                     <span className="text-xs font-bold text-blue-600 uppercase tracking-wide">
                        {categories.find(c => c.id === product.category)?.name || 'Produk'}
                     </span>
                  </div>
                  <Link to={`/products/${product.id}`} className="block text-lg font-bold text-gray-900 mb-2 hover:text-blue-600 line-clamp-2">
                    {product.name}
                  </Link>
                  <div className="mt-auto">
                    <p className="text-xl font-black text-gray-900">
                      Rp {parseFloat(product.base_price).toLocaleString('id-ID')}
                    </p>
                    
                    {/* Mini Comparison */}
                    {product.links && product.links.length > 0 && (
                      <div className="mt-3 pt-3 border-t border-gray-100 text-xs text-gray-500 space-y-1">
                        <p>Bandingkan dengan:</p>
                        {product.links.slice(0, 2).map(link => (
                          <div key={link.id} className="flex justify-between">
                            <span>{link.marketplace}</span>
                            <span className="font-semibold text-red-500 line-through">
                                Rp {parseFloat(link.scraped_price).toLocaleString('id-ID')}
                            </span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                  <Link to={`/products/${product.id}`} className="mt-4 w-full bg-gray-900 hover:bg-blue-600 text-white font-bold py-3 rounded-xl text-center transition-colors">
                    Detail & Beli
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Section 5: PROMO BANNER (Baru) */}
      <section className="bg-blue-600 rounded-3xl p-8 md:p-16 text-center text-white relative overflow-hidden mx-2 md:mx-0">
        <div className="relative z-10">
          <h2 className="text-3xl md:text-5xl font-black mb-6">Diskon Jasa Checkout 50%!</h2>
          <p className="text-blue-100 text-lg mb-8 max-w-2xl mx-auto">
            Khusus untuk pengguna baru bulan ini. Biarkan kami yang mengurus transaksi ribet Anda, sementara Anda duduk santai.
          </p>
          <Link to="/register" className="inline-block bg-yellow-400 text-yellow-900 px-10 py-4 rounded-full font-bold text-lg hover:bg-yellow-300 transition-transform hover:scale-105 shadow-xl">
            Daftar Sekarang
          </Link>
        </div>
        {/* Decorative Circles */}
        <div className="absolute top-0 left-0 w-64 h-64 bg-white opacity-10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 right-0 w-80 h-80 bg-blue-900 opacity-20 rounded-full blur-3xl translate-x-1/3 translate-y-1/3"></div>
      </section>

      {/* Section 6: TESTIMONI (Social Proof) */}
      <section className="py-10">
        <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Kata Mereka Tentang Kami</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            { name: 'pajo', role: 'Pembeli Gadget', text: 'Gila sih, nemu harga HP beda 500rb dari toko sebelah berkat web ini. Jasa CO-nya juga cepet banget!' },
            { name: 'yayat', role: 'Ibu Rumah Tangga', text: 'Sangat terbantu buat cari harga susu termurah. Adminnya ramah dan transparan soal harga.' },
            { name: 'vadel', role: 'Reseller', text: 'Fitur perbandingan harganya real-time. Sangat membantu bisnis dropship saya. Mantap!' },
          ].map((testi, idx) => (
            <div key={idx} className="bg-white p-8 rounded-2xl shadow-md border border-gray-100 relative">
              <div className="text-yellow-400 text-4xl absolute top-4 left-6">"</div>
              <p className="text-gray-600 italic mb-6 mt-4 relative z-10">{testi.text}</p>
              <div className="flex items-center">
                <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center font-bold text-gray-500 mr-3">
                  {testi.name[0]}
                </div>
                <div>
                  <h4 className="font-bold text-gray-900">{testi.name}</h4>
                  <p className="text-xs text-gray-500">{testi.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Section 7: SUPPORTED MARKETPLACE LOGOS */}
      <section className="text-center border-t border-gray-200 pt-16">
        <p className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-8">Kami Membandingkan Harga Dari</p>
        <div className="flex flex-wrap justify-center gap-8 md:gap-16 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
            {/* Logo Placeholder Text dengan Font Tebal */}
            <span className="text-2xl font-black text-green-600">TOKOPEDIA</span>
            <span className="text-2xl font-black text-orange-500">SHOPEE</span>
            <span className="text-2xl font-black text-purple-600">LAZADA</span>
            <span className="text-2xl font-black text-red-600">TIKTOK</span>
        </div>
      </section>

    </div>
  );
}

export default HomePage;