# QA Technical Test

## Descripción

Este proyecto contiene la solución desarrollada para la prueba técnica de QA, incluyendo automatización UI, pruebas API, pruebas de rendimiento con k6 y un pipeline CI/CD con GitHub Actions.

## Herramientas utilizadas

- Node.js
- Playwright
- JavaScript
- k6
- GitHub Actions

## Requisitos

- Node.js
- Git
- k6 

## Instalación

```bash
npm install
npx playwright install
```

## Configuración

No se requiere configuración adicional. Las pruebas utilizan el sitio de demostración SauceDemo y la API pública Restful Booker.

## Ejecución

### UI

```bash
npx playwright test tests/ui
```

### API

```bash
npx playwright test tests/api
```

### Performance

```bash
k6 run performance/booking-load.js
```

### Pipeline

El proyecto cuenta con un pipeline en GitHub Actions que se ejecuta automáticamente en cada **push** y **pull request**, realizando la instalación de dependencias, ejecución de pruebas y publicación del reporte como artefacto.

## Generación de reportes

Los reportes de Playwright se generan automáticamente y pueden visualizarse con:

```bash
npx playwright show-report
```

En GitHub Actions el reporte también se publica como artefacto al finalizar el pipeline.

## Resultados

Se desarrollaron pruebas automatizadas para:

- Flujo completo de compra UI.
- CRUD completo de la API Restful Booker.
- Prueba de carga con k6 utilizando 10 usuarios virtuales.
- Pipeline CI/CD con ejecución automática y generación de reportes.

## Decisiones técnicas relevantes

- Implementación del patrón **Page Object Model (POM)** para mejorar la mantenibilidad.
- Uso de datos dinámicos en las pruebas API mediante el `bookingId` generado durante la ejecución.
- Automatización de la ejecución mediante GitHub Actions para validar continuamente el proyecto.

Última actualización: documentación final y evidencias de ejecución agregadas.