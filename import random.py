import random
import time
import requests

# Access Token dari device ThingsBoard
token = "a702lDkK0xDr3MNzm6cG"

# URL REST API ThingsBoard
url = f"https://thingsboard.cloud/api/v1/{token}/telemetry"

# Mengirim 5 data telemetri dengan nilai berbeda
for i in range(5):
    data = {
        "temperature": round(random.uniform(22.0, 32.0), 1),
        "humidity": round(random.uniform(50.0, 80.0), 1)
    }

    response = requests.post(url, json=data)

    print(
        f"Data ke-{i+1} - Sent: {data}, "
        f"Response Status: {response.status_code}"
    )

    time.sleep(3)


    