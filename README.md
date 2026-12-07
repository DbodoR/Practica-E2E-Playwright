# Automatización E2E

Suite de pruebas automatizadas End-to-End (E2E) desarrollada con **Playwright** y **TypeScript**.

## Arquitectura y Patrones Implementados

* **Gestión de Configuración (`dotenv`):** Separación de URLs y parámetros de credenciales del código fuente mediante variables de entorno.
* **Autenticación Centralizada (`setup` y `storageState`):** Proyecto previo que registra un usuario único, inicia sesión y persiste el estado de autenticación (`cookies` y `localStorage`) en un archivo local reutilizable por el resto de la suite.
* **Page Object Model (POM):** Abstracción de los selectores y flujos de interacción de la interfaz de usuario.
* **Fixtures Personalizadas:** Inyección de dependencias para inicializar y entregar instancias de los Page Objects listos para cada caso de prueba.

## Estructura del Proyecto

```text
├── fixtures/
│   └── fixtures.ts          # Definición de fixtures
├── pages/
│   └── ShopPage.ts          # Page Object con los localizadores y acciones de tienda
├── tests/
│   ├── auth.setup.ts        # Flujo de registro, inicio de sesión y guardado de sesión
│   └── compra-e2e.spec.ts   # Escenario E2E de compra con sesión autenticada
├── .env                     # Variables de entorno locales
├── .env.example             # Plantilla de variables de entorno requeridas
├── package.json             # Dependencias del proyecto
└── playwright.config.ts     # Configuración global de Playwright y proyectos
```

## Requisitos Previos

* Node.js (v18 o superior)

## Instalación y Configuración

1. **Instalar dependencias:**
   ```bash
   npm install
   ```

2. **Instalar binarios de navegadores de Playwright:**
   ```bash
   npx playwright install
   ```

3. **Configurar variables de entorno:**
   Crear el archivo `.env`
   Asignar los valores correspondientes dentro de `.env`:
   ```env
   BASE_URL=https://www.advantageonlineshopping.com
   USER_PREFIX=QAPlayW
   USER_PASSWORD=(contraseña)
   ```
   *Nota: La plataforma requiere contraseñas de entre 4 y 12 caracteres que incluyan al menos una mayúscula, una minúscula y un número.*

## Ejecución de Pruebas

```bash
npx playwright test --project=chromium --headed
```

**Visualizar el reporte HTML de resultados:**
```bash
npx playwright show-report
```