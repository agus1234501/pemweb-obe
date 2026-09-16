import requests
import time
import random

# ==============================
# ACCESS TOKEN DEVICE
# ==============================

TOKEN = "a702lDkK0xDr3MNzm6cG"

URL = f"https://thingsboard.cloud/api/v1/a702lDkK0xDr3MNzm6cG/telemetry"

# ==============================
# KIRIM 10 DATA
# ==============================

for i in range(10):

    temperature = round(random.uniform(24, 32), 1)
    humidity = round(random.uniform(50, 80), 1)

    data = {
        "temperature": temperature,
        "humidity": humidity
    }

    response = requests.post(
        URL,
        json=data
    )

    print(f"Data ke-{i + 1}")
    print(f"Temperature : {temperature} °C")
    print(f"Humidity    : {humidity} %")
    print(f"Status      : {response.status_code}")
    print("-" * 40)

    # Tunggu 10 detik sebelum mengirim data berikutnya
    if i < 9:
        time.sleep(10)

print("Selesai mengirim 10 data.")