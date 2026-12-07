# Viajes MFC – Semana 7

Proyecto desarrollado para la asignatura **Desarrollo Frontend II – PFY2202**.

En esta actividad se implementaron pruebas unitarias, pruebas de integración y pruebas End-to-End sobre la aplicación **Viajes MFC**, utilizando Jest, React Testing Library, Mock Service Worker y Cypress.

## Tecnologías utilizadas

- React
- Vite
- Material UI
- React Router
- Apollo Client
- GraphQL
- Jest
- React Testing Library
- Mock Service Worker (MSW)
- Cypress

## Pruebas unitarias e integración

Se utilizaron **Jest** y **React Testing Library** para verificar componentes, páginas, rutas, hooks y servicios de la aplicación.

Resultado final:

- 14 suites de pruebas aprobadas
- 43 pruebas aprobadas
- 0 pruebas fallidas

## Cobertura de código

La cobertura final obtenida con Jest fue:

| Métrica | Cobertura |
|---|---:|
| Statements | 97.74% |
| Branches | 85.00% |
| Functions | 97.22% |
| Lines | 97.72% |

La cobertura supera el 90% en Statements, Functions y Lines.

## Mock Service Worker

Se utilizó **MSW** para simular las respuestas de los servicios REST y GraphQL utilizados por la aplicación.

Los mocks permiten probar:

- Obtención correcta de destinos.
- Respuestas HTTP con error.
- Consultas GraphQL.
- Simulación de errores GraphQL.
- Manejo de errores de conexión.

## Pruebas End-to-End con Cypress

Se configuró **Cypress** para comprobar los principales flujos de navegación e interacción de un usuario.

Se implementaron 4 pruebas E2E:

1. Visualización de la página principal y navegación hacia Destinos.
2. Carga de destinos y acceso al detalle de San Pedro de Atacama.
3. Cambio entre las opciones de vuelos y hoteles.
4. Simulación de un error GraphQL y visualización de la opción de reintento.

Resultado:

- 4 pruebas E2E aprobadas.
- 0 pruebas E2E fallidas.

## Ejecutar el proyecto

Instalar dependencias:

```bash
npm install
```

Ejecutar la aplicación:

```bash
npm run dev
```

## Ejecutar pruebas Jest

```bash
npm test
```

## Ejecutar cobertura

```bash
npm run test:coverage
```

## Ejecutar Cypress

Con la aplicación ejecutándose en otra terminal:

```bash
npx cypress open
```

Luego seleccionar:

```text
E2E Testing
```

y ejecutar:

```text
cypress/e2e/viajes.cy.js
```

## Repositorio

GitHub:

https://github.com/MiliDuoc/pruebas-e2e-MFC-PFY2202

## Autor

**Militza Fernández**

Asignatura: Desarrollo Frontend II  
Sigla: PFY2202