import requests
from datetime import datetime
import time

# ==============================
# LOGIN THINGSBOARD
# ==============================

login_url = "https://thingsboard.cloud/api/auth/login"

login_data = {
    "username": "wennyleader@gmail.com",
    "password": "Agus2008200524"
}

login_response = requests.post(
    login_url,
    json=login_data
)

print("Login Status:", login_response.status_code)

if login_response.status_code != 200:
    print("Login gagal!")
    print(login_response.text)
    exit()

jwt_token = login_response.json()["token"]

print("Login berhasil.")

# ==============================
# DEVICE ID
# ==============================

device_id = "10a77f00-ab4d-11f1-8553-d97f9e4a8828"

# ==============================
# WAKTU PENCARIAN DATA
# ==============================

end_ts = int(time.time() * 1000)

# Ambil data 24 jam terakhir
start_ts = end_ts - (24 * 60 * 60 * 1000)

# ==============================
# AMBIL DATA TELEMETRI
# ==============================

telemetry_url = (
    f"https://thingsboard.cloud/api/plugins/telemetry/"
    f"DEVICE/{device_id}/values/timeseries"
    f"?keys=temperature,humidity"
    f"&startTs={start_ts}"
    f"&endTs={end_ts}"
    f"&limit=5"
    f"&agg=NONE"
    f"&orderBy=DESC"
)

headers = {
    "X-Authorization": f"Bearer {jwt_token}"
}

response = requests.get(
    telemetry_url,
    headers=headers
)

print("Telemetry Status:", response.status_code)

if response.status_code != 200:
    print("Gagal mengambil data!")
    print(response.text)
    exit()

data = response.json()

# ==============================
# AMBIL TEMPERATURE & HUMIDITY
# ==============================

temperatures = data.get("temperature", [])
humidities = data.get("humidity", [])

# ==============================
# TABEL 5 DATA TERAKHIR
# ==============================

print("\n" + "=" * 70)
print("              5 DATA TELEMETRI TERAKHIR")
print("=" * 70)

print(
    f"{'No':<5}"
    f"{'Waktu':<25}"
    f"{'Temperature':<18}"
    f"{'Humidity':<15}"
)

print("-" * 70)

# Gunakan timestamp sebagai kunci
humidity_data = {}

for h in humidities:
    humidity_data[h["ts"]] = h["value"]

for i, temp in enumerate(temperatures[:5], start=1):

    timestamp = int(temp["ts"])

    waktu = datetime.fromtimestamp(timestamp / 1000)

    temperature = temp["value"]

    humidity = humidity_data.get(timestamp, "-")

    print(
        f"{i:<5}"
        f"{waktu.strftime('%d-%m-%Y %H:%M:%S'):<25}"
        f"{temperature:<18}"
        f"{humidity:<15}"
    )

print("=" * 70)