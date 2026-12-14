# Casos de Prueba

| ID | Escenario | Tipo de prueba | Prioridad | Automatizar |

|---|---|---|---|---|

| UI-001 | Validar inicio de sesión con usuario válido | Positiva / Funcional | Alta | Sí |
| UI-002 | Realizar compra seleccionando productos de forma dinámica según precio | Negocio / End-to-End | Alta | Sí |
| UI-003 | Validar que subtotal + impuesto sea igual al total de compra | Funcional / Negocio | Alta | Sí |
| UI-004 | Agregar productos al carrito, validar contador y eliminar producto de mayor precio | Funcional / Negocio | Alta | Sí |
| UI-005 | Intentar continuar al checkout sin completar datos requeridos y validar mensaje de error | Negativa | Alta | Sí |
| API-001 | Crear una reserva correctamente mediante POST | API / Positiva | Alta | Sí |
| API-002 | Consultar una reserva utilizando el bookingid generado dinámicamente | API / Funcional | Alta | Sí |
| API-003 | Actualizar información de una reserva existente mediante PUT | API / Funcional | Alta | Sí |
| API-004 | Eliminar una reserva y validar que ya no esté disponible | API / Negativa | Alta | Sí |
| PERF-001 | Evaluar el comportamiento del endpoint GET/booking bajo carga definida | Rendimiento | Media | Sí |



# Datos de prueba
UI - SauceDemo

Usuario: standard_user
Contraseña: secret_sauce

# API - Restful Booker
Los datos de las reservas serán generados durante la ejecución de las pruebas. El identificador de la reserva creado será utilizado para realizar las operaciones posteriores de consulta, actualización y eliminación.