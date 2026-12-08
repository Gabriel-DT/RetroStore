# Retro Store

Retro Store es una aplicación web desarrollada con React y Vite para la venta de productos retro. Incluye catálogo, carrito, inicio de sesión, gestión de productos, gestión de cupones y una sección de equipo.

## Tecnologías

- React
- Vite
- React Router
- Firebase Authentication
- Firebase Firestore
- CSS Modules
- ESLint

## Requisitos

Antes de comenzar, necesitás tener instalado:

- Node.js 20 o una versión posterior
- npm
- Una cuenta y proyecto configurado en Firebase

Para comprobar Node.js y npm:

```bash
node --version
npm --version
```

## Instalación

### 1. Clonar el repositorio

```bash
git clone https://github.com/Gabriel-DT/RetroStore.git
cd RetroStore
```

### 2. Instalar las dependencias

Desde la raíz del proyecto:

```bash
npm install
```

### 3. Configurar Firebase

En la consola de Firebase:

1. Crea un proyecto.
2. Habilita Authentication con el proveedor de correo y contraseña.
3. Crea una base de datos con Cloud Firestore.
4. Registra una aplicación web y copia su configuración.

Crea un archivo `.env` en la raíz del proyecto con las siguientes variables:

```env
VITE_FIREBASE_API_KEY=tu_api_key
VITE_FIREBASE_AUTH_DOMAIN=tu_auth_domain
VITE_FIREBASE_PROJECT_ID=tu_project_id
VITE_FIREBASE_STORAGE_BUCKET=tu_storage_bucket
VITE_FIREBASE_MESSAGING_SENDER_ID=tu_messaging_sender_id
VITE_FIREBASE_APP_ID=tu_app_id
```

El archivo `src/firestore/config.js` utiliza estas variables para inicializar Firebase.

### 4. Configurar las colecciones de Firestore

La aplicación utiliza las siguientes colecciones:

#### `productos`

Campos utilizados:

- `id`
- `nombre`
- `descripcion`
- `precio`
- `stock`
- `imagen`
- `oferta`

#### `usuarios`

El identificador de cada documento debe ser el UID del usuario autenticado. Campos utilizados:

- `nombre`
- `rol`
- `staff`
- `imagen`

El valor del campo `rol` debe coincidir con los roles configurados en las rutas protegidas. Por ejemplo, `Admin` permite acceder a las pantallas de administración.

#### `cupones`

Campos utilizados:

- `codigo`
- `descuento`

## Ejecutar el proyecto

Inicia el servidor de desarrollo:

```bash
npm run dev
```

Vite mostrará una URL local, generalmente:

```text
http://localhost:5173
```

Abre esa dirección en tu navegador.

## Scripts disponibles

```bash
npm run dev      # Inicia el servidor de desarrollo
npm run build    # Genera la versión de producción
npm run preview  # Previsualiza la compilación de producción
npm run lint     # Ejecuta ESLint
```

Para probar la compilación de producción:

```bash
npm run build
npm run preview
```

## Rutas principales

- `/`: página de inicio.
- `/productos`: catálogo de productos.
- `/producto/:id`: detalle de un producto.
- `/cart`: carrito de compras.
- `/nosotros`: integrantes del equipo.
- `/login`: inicio de sesión.
- `/gestion`: administración de productos.
- `/cupones`: administración de cupones.
- `/acceso-denegado`: aviso para usuarios sin permisos.

Las rutas `/gestion` y `/cupones` están protegidas y requieren que el usuario tenga el rol `Admin`.

## Recomendaciones

- No subas el archivo `.env` al repositorio.
- Agrega `.env` a `.gitignore` si todavía no está incluido.
- Configura las reglas de seguridad de Firestore antes de publicar la aplicación.
- Crea usuarios administradores en Firebase Authentication y sus correspondientes perfiles en la colección `usuarios`.

## Licencia

Proyecto desarrollado con fines educativos.
