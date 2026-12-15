

- ID: BUG001
- Título: Validación secuencial de campos obligatorios durante el checkout
- Descripción: Durante la validación del formulario de checkout, al intentar continuar sin completar los datos requeridos, el sistema únicamente informa el primer campo faltante, obligando al usuario a corregir un campo a la vez antes de conocer el siguiente error.

- Pasos para reproducir:
1. Ingresar con un usuario válido.
2. Agregar un producto al carrito.
3. Iniciar el proceso de checkout.
4. Dejar vacíos todos los campos.
5. Presionar Continue.

- Resultado esperado:
El sistema debería indicar de forma clara todos los campos obligatorios pendientes o resaltarlos simultáneamente para facilitar la corrección del formulario.

- Resultado actual:
El sistema únicamente muestra el mensaje correspondiente al primer campo obligatorio pendiente.

- Severidad: Baja

- Evidencia: Captura de pantalla del mensaje de validacion durante el checkout.

- Ambiente: SauceDemo, Google Chrome, Windows 11, Playwright