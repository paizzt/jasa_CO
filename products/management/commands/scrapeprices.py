# Di dalam file: products/management/commands/scrapeprices.py

import re
import time
from bs4 import BeautifulSoup
from django.core.management.base import BaseCommand
from products.models import ProductLink

# Import Selenium
from selenium import webdriver
from selenium.webdriver.chrome.service import Service
from selenium.webdriver.chrome.options import Options
from webdriver_manager.chrome import ChromeDriverManager # Ini akan mengelola driver secara otomatis

class Command(BaseCommand):
    help = 'Mengambil harga produk menggunakan Selenium'

    def clean_price(self, price_text):
        """ Membersihkan teks harga menjadi angka. """
        if price_text is None:
            return None
        price_text = re.sub(r'[Rp.\s]', '', price_text)
        price_digits = re.search(r'\d+', price_text)
        if price_digits:
            return int(price_digits.group(0))
        return None

    def handle(self, *args, **options):
        self.stdout.write(self.style.NOTICE('Memulai proses scraping harga dengan Selenium...'))

        # --- Setup Selenium ---
        # Ini akan mengunduh dan mengelola chromedriver secara otomatis
        # Jauh lebih mudah daripada cara manual
        try:
            # Hapus instalasi chromedriver lama jika ada
            # pip uninstall chromedriver-binary-auto
            # Instal yang baru
            # pip install webdriver-manager
            
            # Opsi agar browser tidak terlihat (headless)
            chrome_options = Options()
            chrome_options.add_argument("--headless") # Jalankan di background
            chrome_options.add_argument("--disable-gpu")
            chrome_options.add_argument("--no-sandbox")
            chrome_options.add_argument("user-agent=Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/119.0.0.0 Safari/537.36")

            # Menggunakan WebDriverManager untuk otomatisasi
            # Pastikan Anda sudah 'pip install webdriver-manager'
            service = Service(ChromeDriverManager().install())
            driver = webdriver.Chrome(service=service, options=chrome_options)
            
            self.stdout.write(self.style.SUCCESS('WebDriver berhasil dijalankan.'))
            
        except Exception as e:
            self.stdout.write(self.style.ERROR(f'Gagal memulai WebDriver: {e}'))
            self.stdout.write(self.style.WARNING('Pastikan Anda sudah menjalankan: pip install webdriver-manager'))
            return
        # ----------------------

        links_to_scrape = ProductLink.objects.all()
        if not links_to_scrape.exists():
            self.stdout.write(self.style.WARNING('Tidak ada link produk di database.'))
            driver.quit()
            return

        for link in links_to_scrape:
            self.stdout.write(f'  -> Scraping: {link.product.name} ({link.marketplace})')
            
            try:
                # 1. Buka URL dengan Selenium
                driver.get(link.url)
                
                # 2. Tunggu beberapa detik agar JavaScript dimuat
                # Ini penting! Tanpa ini, harga mungkin belum muncul.
                time.sleep(5) # Tunggu 5 detik

                # 3. Ambil HTML setelah JavaScript berjalan
                html_content = driver.page_source
                soup = BeautifulSoup(html_content, 'html.parser')

                # 4. Cari harga (GANTI CLASS JIKA PERLU)
                price_element = soup.find('div', class_='price') 
                
                if not price_element:
                    # Coba cari elemen lain yang Anda tahu
                    price_element = soup.find('h3', {'data-testid': 'lblProductPrice'}) # Contoh lain
                
                if price_element:
                    price_text = price_element.get_text()
                    cleaned_price = self.clean_price(price_text)
                    
                    if cleaned_price:
                        link.scraped_price = cleaned_price
                        link.save()
                        self.stdout.write(self.style.SUCCESS(f'    Sukses! Harga: {cleaned_price}'))
                    else:
                        self.stdout.write(self.style.WARNING(f'    Gagal membersihkan teks harga: {price_text}'))
                else:
                    self.stdout.write(self.style.ERROR('    Gagal! Elemen harga tidak ditemukan di HTML.'))

            except Exception as e:
                self.stdout.write(self.style.ERROR(f'    Gagal! Error: {e}'))

        # Jangan lupa matikan browser-nya!
        driver.quit()
        self.stdout.write(self.style.SUCCESS('Proses scraping selesai.'))