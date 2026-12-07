# Automatización E2E - Advantage Online Shopping

Suite de pruebas automatizadas End-to-End (E2E) desarrollada con **Playwright** y **TypeScript** para la plataforma [Advantage Online Shopping](https://www.advantageonlineshopping.com).

## Arquitectura y Patrones Implementados

* **Gestión de Configuración (`dotenv`):** Separación de URLs y parámetros de credenciales del código fuente mediante variables de entorno.
* **Autenticación Centralizada (`setup` y `storageState`):** Proyecto previo que registra un usuario único, inicia sesión y persiste el estado de autenticación (`cookies` y `localStorage`) en un archivo local reutilizable por el resto de la suite.
* **Page Object Model (POM):** Abstracción de los selectores y flujos de interacción de la interfaz de usuario.
* **Fixtures Personalizadas:** Inyección de dependencias para inicializar y entregar instancias de los Page Objects listos para cada caso de prueba.

## Estructura del Proyecto

```text
├── fixtures/
│   └── fixtures.ts          # Definición de fixtures personalizadas
├── pages/
│   └── ShopPage.ts          # Page Object con los localizadores y acciones de tienda
├── tests/
│   ├── auth.setup.ts        # Flujo de registro, inicio de sesión y guardado de sesión
│   └── compra-e2e.spec.ts   # Escenario E2E de compra con sesión autenticada
├── playwright/.auth/        # Estado de sesión generado en ejecución (ignorado en Git)
├── .env                     # Variables de entorno locales (ignorado en Git)
├── .env.example             # Plantilla de variables de entorno requeridas
├── .gitignore               # Exclusiones del control de versiones
├── package.json             # Dependencias del proyecto
└── playwright.config.ts     # Configuración global de Playwright y proyectos
```

## Requisitos Previos

* Node.js (v18 o superior)
* Git

## Instalación y Configuración

1. **Clonar el repositorio:**
   ```bash
   git clone <URL_DEL_REPOSITORIO>
   cd <NOMBRE_DEL_PROYECTO>
   ```

2. **Instalar dependencias:**
   ```bash
   npm install
   ```

3. **Instalar binarios de navegadores de Playwright:**
   ```bash
   npx playwright install
   ```

4. **Configurar variables de entorno:**
   Generar el archivo `.env` a partir de la plantilla incluida:
   ```bash
   cp .env.example .env
   ```
   *(En Windows PowerShell: `Copy-Item .env.example .env`)*

   Asignar los valores correspondientes dentro de `.env`:
   ```env
   BASE_URL=https://www.advantageonlineshopping.com
   USER_PREFIX=qa_user
   USER_PASSWORD=Pass1234
   ```
   *Nota: La plataforma requiere contraseñas de entre 4 y 12 caracteres que incluyan al menos una mayúscula, una minúscula y un número.*

## Ejecución de Pruebas

**Ejecutar la suite completa (setup + pruebas en modo headless):**
```bash
npx playwright test --project=chromium
```

**Ejecutar la suite completa con interfaz gráfica (`--headed`):**
```bash
npx playwright test --project=chromium --headed
```

**Ejecutar únicamente el proyecto de autenticación (`setup`):**
```bash
npx playwright test --project=setup --headed
```

**Ejecutar pruebas reutilizando una sesión previamente generada (`--no-deps`):**
```bash
npx playwright test compra-e2e.spec.ts --project=chromium --no-deps
```

**Visualizar el reporte HTML de resultados:**
```bash
npx playwright show-report
```

## Control de Versiones y Seguridad

Los archivos `.env` y el directorio `playwright/.auth/` contienen credenciales y tokens de sesión activos, por lo que están excluidos del repositorio en el archivo `.gitignore`.