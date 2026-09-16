import requests
import time
import random

# Access Token device ThingsBoard
TOKEN = "a702lDkK0xDr3MNzm6cG"

# URL REST API ThingsBoard
URL = f"https://thingsboard.cloud/api/v1/{TOKEN}/telemetry"

# Mengirim 10 data telemetry
for i in range(10):

    temperature = round(random.uniform(24, 32), 1)
    humidity = round(random.uniform(50, 80), 1)

    data = {
        "temperature": temperature,
        "humidity": humidity
    }

    response = requests.post(URL, json=data)

    print(f"Data ke-{i+1}")
    print(f"Temperature : {temperature} °C")
    print(f"Humidity    : {humidity} %")
    print(f"Status      : {response.status_code}")
    print("-" * 30)

    time.sleep(10)