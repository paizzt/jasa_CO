# Di dalam file: test_scraper.py
import requests
from bs4 import BeautifulSoup

# --- GANTI URL INI ---
URL = "https://www.tokopedia.com/ellipses/ellipsesinc-kaos-oversize-pria-wanita-polos-putih?source=homepage.top_carousel.0.39123" 
# Contoh: "https://www.tokopedia.com/..."

# Header ini PENTING agar Anda terlihat seperti browser sungguhan
HEADERS = {
    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36',
    'Accept-Language': 'en-US,en;q=0.9,id;q=0.8',
    'Accept-Encoding': 'gzip, deflate, br',
    'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,image/apng,*/*;q=0.8',
    'Connection': 'keep-alive'
}

print(f"Mencoba mengambil data dari: {URL}")

try:
    # 1. Mengunduh halaman web
    page = requests.get(URL, headers=HEADERS)

    # 2. "Membaca" HTML
    soup = BeautifulSoup(page.content, 'html.parser')

    # 3. Mencari harga
    # Ini adalah bagian tersulit. Class ini BISA BERUBAH.
    # Saya akan berikan contoh class yang mungkin berhasil untuk Tokopedia
    price_element = soup.find('div', class_='price')

    if not price_element:
        # Jika tidak ketemu, coba cari class lain
        price_element = soup.find('h3', class_='Typography') 
        # Ini hanya tebakan, Anda harus cari sendiri

    if price_element:
        price_text = price_element.get_text()
        print(f"--- SUKSES! ---")
        print(f"Teks harga yang ditemukan: {price_text}")
    else:
        print(f"--- GAGAL ---")
        print("Tidak bisa menemukan elemen harga.")
        print("Kemungkinan: Anda diblokir atau class HTML-nya sudah berubah.")

        # Uncomment baris di bawah ini untuk melihat HTML mentah (jika Anda diblokir)
        # print(soup.prettify())

except Exception as e:
    print(f"Terjadi error saat request: {e}")