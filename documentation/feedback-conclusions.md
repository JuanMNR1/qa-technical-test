# Feedback y conclusiones

# 1. ¿Cuál fue el principal riesgo identificado?

El principal riesgo identificado fue la correcta validación del flujo de compra. Cualquier error en la selección de productos, el cálculo de los totales o la confirmación del pedido puede afectar directamente la experiencia del usuario y el funcionamiento del proceso de compra.

# 2. ¿Qué pruebas considera prioritarias para una regresión?

Las pruebas prioritarias serían:

- Inicio de sesión.
- Selección y ordenamiento de productos.
- Agregado y eliminación de productos del carrito.
- Flujo completo de checkout.
- Confirmación de compra.
- CRUD de la API de reservas.

# 3. ¿Qué pruebas adicionales automatizaría?

Automatizaría escenarios negativos y casos límite, tales como:

- Credenciales inválidas.
- Campos obligatorios vacíos.
- Datos incorrectos en formularios.
- Usuarios bloqueados.
- Validaciones de mensajes de error.
- Pruebas con diferentes navegadores y dispositivos.

# 4. ¿Qué oportunidades de mejora identifica en la solución desarrollada?

Como oportunidades de mejora se identifican:

- Externalizar completamente los datos de prueba.
- Incorporar más escenarios negativos.
- Integrar métricas adicionales en los reportes.
- Ejecutar pruebas en distintos ambientes.
- Ampliar la cobertura funcional y de API.

# 5. Si estas pruebas fueran llevadas a un proyecto real, ¿qué mejoraría de la estrategia propuesta?

En un proyecto real implementaría una estrategia de automatización más amplia, incluyendo integración continua con diferentes ambientes, manejo de datos de prueba independientes, ejecución paralela controlada, mayor cobertura de pruebas de regresión y generación de reportes más detallados para facilitar el análisis de resultados.