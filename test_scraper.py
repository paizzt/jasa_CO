import time
from selenium import webdriver
from selenium.webdriver.chrome.service import Service
from selenium.webdriver.chrome.options import Options
from selenium.webdriver.common.by import By
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC
from webdriver_manager.chrome import ChromeDriverManager

def get_driver():
    """Konfigurasi browser Chrome agar tidak mudah terdeteksi bot"""
    chrome_options = Options()
    # chrome_options.add_argument("--headless") # Hapus komentar ini jika ingin berjalan tanpa membuka jendela browser
    chrome_options.add_argument("--disable-blink-features=AutomationControlled")
    chrome_options.add_argument("user-agent=Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36")
    chrome_options.add_argument("--start-maximized")
    
    
    service = Service("chromedriver.exe")
    driver = webdriver.Chrome(service=service, options=chrome_options)
    return driver

def scrape_marketplace(url):
    driver = get_driver()
    price_text = "Tidak ditemukan"
    marketplace = "Unknown"

    try:
        print(f"Sedang membuka: {url} ...")
        driver.get(url)

        # Tunggu loading awal
        time.sleep(3) 

        wait = WebDriverWait(driver, 15) # Waktu tunggu maksimal 15 detik

        if "tokopedia.com" in url:
            marketplace = "Tokopedia"
            # Tokopedia biasanya menggunakan attribut data-testid yang stabil
            # Mencari elemen harga
            try:
                element = wait.until(EC.presence_of_element_located((By.CSS_SELECTOR, 'div[data-testid="lblPDPDetailProductPrice"]')))
                price_text = element.text
            except:
                # Fallback jika layout beda
                element = driver.find_element(By.CLASS_NAME, 'price') 
                price_text = element.text

        elif "shopee" in url:
            marketplace = "Shopee"
            # Shopee SANGAT SULIT karena sering meminta login dan class acak.
            # Class ini (.pqTWkA) sering berubah, Anda mungkin perlu inspect element manual jika gagal.
            try:
                # Mencoba beberapa kemungkinan selector Shopee
                selectors = ['.pqTWkA', '.G27QLf', 'div.flex.items-center > div.flex.items-center']
                
                for sel in selectors:
                    try:
                        element = wait.until(EC.presence_of_element_located((By.CSS_SELECTOR, sel)))
                        price_text = element.text
                        if price_text: break
                    except:
                        continue
            except Exception as e:
                print(f"Gagal selector Shopee: {e}")

        elif "lazada" in url:
            marketplace = "Lazada"
            # Lazada relatif lebih stabil class-nya
            try:
                element = wait.until(EC.presence_of_element_located((By.CSS_SELECTOR, '.pdp-price_type_normal')))
                price_text = element.text
            except:
                try:
                    element = driver.find_element(By.CSS_SELECTOR, '.pdp-price')
                    price_text = element.text
                except:
                    pass

        else:
            print("Marketplace tidak dikenali (Bukan Tokopedia/Shopee/Lazada)")

    except Exception as e:
        print(f"Terjadi Error: {e}")
    
    finally:
        # Tutup browser
        driver.quit()

    return marketplace, price_text

# --- TESTING ---
# Masukkan URL produk di sini
target_urls = [
    "https://www.tokopedia.com/collinsofficial/apple-iphone-17-pro-256gb-512gb-1tb-a19-pro-6-3-oled-120hz-resmi-ibox-gdn-digimap-1733307932381381831?t_id=1766323380299&t_st=1&t_pp=homepage&t_efo=pure_goods_card&t_ef=homepage&t_sm=rec_homepage_outer_flow&t_spt=homepage", 
    # Masukkan link Shopee atau Lazada lain di sini untuk tes
]

if __name__ == "__main__":
    # Jika ingin input manual:
    # input_url = input("Masukkan URL Produk: ")
    # m, p = scrape_marketplace(input_url)
    
    # Menggunakan list di atas
    for url in target_urls:
        print("-" * 30)
        marketplace, price = scrape_marketplace(url)
        print(f"Platform : {marketplace}")
        print(f"Harga    : {price}")
        print("-" * 30)