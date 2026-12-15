# Performance Test Results

# Escenario

- Tool: k6
- Endpoint: GET /booking
- Virtual Users: 10
- Duration: 30 seconds

# Resultados

- Total requests: 230
- Throughput: 7.39 requests/sec
- Failed requests: 0%

# Tiempos de respuesta

- Average: 322.79 ms
- P90: 358.24 ms
- P95: 391.97 ms

# Análisis

Durante la ejecución de la prueba de carga con 10 usuarios virtuales durante 30 segundos, la API presentó un comportamiento estable.

Se procesaron 230 solicitudes con un 100% de éxito y sin errores HTTP. El tiempo promedio de respuesta fue de 322.79 ms, mientras que el 95% de las solicitudes tuvieron tiempos inferiores a 391.97 ms.

Los resultados indican que el servicio soportó adecuadamente la carga definida para este escenario, manteniendo tiempos de respuesta consistentes y sin degradación observable durante la ejecución.