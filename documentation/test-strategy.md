# Estrategia de Pruebas QA

1. Alcance
La estrategia contempla la validación de los principales flujos funcionales y técnicos de las aplicaciones definidas para la prueba.

Aplicación UI - SauceDemo
Se automatizarán los siguientes escenarios:
- Inicio de sesión.
- Selección dinámica de productos según precio.
- Gestión del carrito.
- Proceso de compra.
- Validación de cálculos y mensajes del sistema.

API - Restful Booker
Se validará el ciclo completo de una reserva:
- Creación.
- Consulta.
- Actualización.
- Eliminación.
Se manejarán datos dinámicos generados durante la ejecución para garantizar independencia entre pruebas.

Performance
Se realizará una prueba de carga sobre el endpoint definido, analizando tiempos de respuesta, errores y comportamiento del servicio.

CI/CD
Se configurará un pipeline para ejecutar automáticamente las pruebas y generar los reportes correspondientes.

2. Objetivo
Validar la funcionalidad y estabilidad de los sistemas mediante pruebas automatizadas, verificando que los principales flujos de negocio funcionen correctamente y que los resultados sean repetibles.

3. Tipos de prueba
- Pruebas funcionales.
- Pruebas End-to-End (UI).
- Pruebas de API REST.
- Pruebas de regresión automatizadas.
- Pruebas de rendimiento.

4. Riesgos identificados
Riesgo y Mitigación:
Cambios en elementos de la interfaz pueden afectar las pruebas -> Uso de selectores adecuados y pruebas mantenibles
Uso de datos fijos puede generar fallos                        -> Manejo de datos dinámicos durante la ejecución
Esperas incorrectas pueden generar pruebas inestables          -> Uso de esperas automáticas de Playwright
Datos creados en API pueden quedar almacenados                 -> Implementación de limpieza después de la ejecución

5. Priorización
Alta prioridad
- Flujo de compra completo.
- Validación del cálculo total.
- Ciclo completo de reserva API.
Media prioridad
- Validaciones negativas.
- Mensajes de error.
- Métricas de rendimiento.
Baja prioridad
- Escenarios secundarios que no afectan el flujo principal.

6. Herramientas seleccionadas
UI Automation: Playwright: Permite automatizar flujos web, realizar validaciones y manejar esperas automáticamente.
API Testing: Postman: Permite validar servicios REST, respuestas y códigos HTTP.
Performance: k6: Permite ejecutar pruebas de carga y analizar métricas de rendimiento.
CI/CD: GitHub Actions: 	Permite automatizar la ejecución de pruebas desde el repositorio.

7. Estrategia de automatización
- Utilizar una estructura organizada separando pruebas, configuración y utilidades.
- Aplicar Page Object Model para separar la lógica de interacción con la página de los casos de prueba.
- Mantener pruebas independientes para evitar dependencia entre ejecuciones.
- Utilizar esperas automáticas en lugar de pausas fijas.

8. Criterios de entrada
- Aplicaciones disponibles.
- Dependencias instaladas.
- Datos de prueba configurados.
- Ambiente listo para ejecución.

9. Criterios de salida
- Pruebas críticas ejecutadas correctamente.
- Resultados generados.
- Reportes disponibles.
- Hallazgos documentados.

