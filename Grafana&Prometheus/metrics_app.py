from prometheus_client import start_http_server, Counter
import time

# Define a counter metric
REQUEST_COUNT = Counter('http_requests_total', 'Total HTTP Requests')

if __name__ == "__main__":
    # Start HTTP server on port 8000 to expose metrics
    start_http_server(8000)
    print("Metrics server running on http://localhost:8000/metrics")

    # Simulate requests
    while True:
        REQUEST_COUNT.inc()
        time.sleep(1)
