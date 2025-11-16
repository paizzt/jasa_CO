#  Marketplace Perbandingan Harga & Jasa Checkout

Ini adalah proyek aplikasi web *full-stack* yang berfungsi sebagai *aggregator* harga dari marketplace lain (seperti Tokopedia, Shopee) dan menyediakan layanan internal "Jasa Checkout" (Jastip).

Aplikasi ini dibangun menggunakan **Django** untuk backend (API) dan **React** untuk frontend (Tampilan).

---

## Core Fitur 🚀

* **Sistem 3 Peran:** Pengguna dibagi menjadi 3 peran: **Admin**, **Pembeli**, dan **Jasa Checkout (Tim CO)**.
* **Perbandingan Harga:** Admin dapat menambahkan link produk dari marketplace lain. Sebuah *scraper* (Selenium) akan mengambil harga secara otomatis.
* **Alur Jasa Checkout:**
    1.  **Pembeli** dapat membuat pesanan dan memilih "Jasa Checkout".
    2.  **Tim CO** dapat melihat daftar pekerjaan yang tersedia, "Mengambil" pekerjaan, dan "Menyelesaikan" pekerjaan.
    3.  Saat menyelesaikan, Tim CO memasukkan harga asli (harga promo), dan sistem otomatis menghitung profit (gaji) mereka.
* **Dashboard Admin:** Admin dapat melihat laporan lengkap performa semua Tim CO, termasuk total order yang diselesaikan dan total profit yang didapat.
* **API Aman:** Menggunakan JSON Web Tokens (JWT) untuk autentikasi, dengan data *role* disuntikkan ke dalam token.
* **Tampilan Modern:** Frontend dibangun dengan React dan Tailwind CSS, menampilkan data secara dinamis berdasarkan peran pengguna.

---

## Tumpukan Teknologi (Tech Stack)

* **Backend:**
    * Python
    * Django & Django Rest Framework
    * Django Simple JWT (dengan kustomisasi token)
    * Selenium & Webdriver-Manager (Untuk Web Scraping)
    * Django Filter (Untuk filter produk)
    * WhiteNoise (Untuk *deployment* file statis)
* **Frontend:**
    * React.js (Vite)
    * React Router (Untuk *routing* halaman)
    * Tailwind CSS (Untuk *styling* profesional)
    * Axios (Untuk memanggil API)
    * JWT-Decode (Untuk membaca data token)
* **Database:**
    * SQLite3 (Development)
    * PostgreSQL (Disarankan untuk Produksi)

---

##  Instalasi & Setup (Lokal)

Untuk menjalankan proyek ini di komputer Anda, ikuti langkah-langkah ini.

### Prasyarat

* Python (3.10+)
* Node.js (v18+) & NPM
* Browser Chrome (untuk Selenium)

### 1. Setup Backend (Server Django)

1.  **Clone repositori ini:**
    ```bash
    git clone [URL_GITHUB_ANDA]
    cd [NAMA_FOLDER_PROYEK]
    ```

2.  **Masuk ke folder backend** (sesuai nama folder Anda, misal `dppl`):
    ```bash
    cd dppl
    ```

3.  **Buat & aktifkan virtual environment:**
    ```bash
    python -m venv venv
    .\venv\Scripts\activate 
    ```

4.  **Install semua paket Python:**
    ```bash
    pip install -r requirements.txt
    ```

5.  **Buat file `.env`:**
    Buat file baru bernama `.env` di dalam folder `dppl`. Salin `SECRET_KEY` dari `config/settings.py` ke dalamnya:
    ```.env
    SECRET_KEY='django-insecure-kunci-rahasia-anda-yang-panjang-itu'
    ```

6.  **Jalankan migrasi database:**
    ```bash
    python manage.py migrate
    ```

7.  **Buat Superuser (Admin):**
    ```bash
    python manage.py createsuperuser
    ```

### 2. Setup Frontend (Tampilan React)

1.  **Buka terminal baru.**
2.  **Masuk ke folder frontend:**
    ```bash
    cd frontend
    ```

3.  **Install semua paket JavaScript:**
    ```bash
    npm install
    ```

---

## 🏁 Menjalankan Proyek

Anda perlu **dua terminal** untuk menjalankan proyek ini.

* **Terminal 1 (Backend):**
    ```bash
    # Di dalam folder /dppl
    python manage.py runserver
    ```
    *Server backend akan berjalan di `http://127.0.0.1:8000`*

* **Terminal 2 (Frontend):**
    ```bash
    # Di dalam folder /frontend
    npm run dev
    ```
    *Server frontend akan berjalan di `http://localhost:5173`*

---

## ⚙️ Alur Penggunaan (Penting)

1.  **Login sebagai Admin** di `http://127.0.0.1:8000/admin/`.
2.  Tambahkan beberapa **Kategori** (misal: "Elektronik", "Makanan").
3.  Login sebagai Admin di frontend (`http://localhost:5173/login`).
4.  Klik **"+ Tambah Produk"**. Buat produk baru (misal: "Indomie").
5.  Masuk ke Admin Panel (`/admin/`), cari produk "Indomie", dan di bagian "Product Links", tambahkan **URL Tokopedia** untuk produk tersebut.
6.  **Jalankan Scraper:** Di terminal backend (sambil server berjalan atau di terminal baru), jalankan:
    ```bash
    python manage.py scrapeprices
    ```
    (Ini akan mengisi harga perbandingan).
7.  **Daftar sebagai Pembeli Baru** (`/register`).
8.  **Login sebagai Pembeli**. Klik produk "Indomie" dan **checkout menggunakan Jasa Admin**.
9.  **Login sebagai Jasa CO** (buat akun dulu via `/admin/`).
10. Buka halaman **"Pekerjaan Jasa CO"**, **Ambil** order, lalu **Selesaikan** order dengan memasukkan harga asli.
11. **Login sebagai Admin** dan cek **"Dashboard Admin"** untuk melihat laporan profit.