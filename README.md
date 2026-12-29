# FarmaVida Autoservicio (Backend)

API REST y panel de administración para una aplicación web de autoservicio de farmacia. Gestiona el catálogo de productos, el registro de ventas y el acceso de administradores, y alimenta al [frontend de la tienda](https://github.com/Gonza03s/TP-ProgramacionIII-FrontEnd) mediante una arquitectura cliente-servidor.

🔗 **Demo:** [LINK-DE-RENDER](https://tp-programacioniii.onrender.com)
> El servidor está en el plan gratuito de Render: si estuvo inactivo, la primera carga puede tardar entre 30 y 60 segundos.

<p align="center">
  <img width="830" alt="Panel de administración de FarmaVida Autoservicio" src="https://github.com/user-attachments/assets/8ecda6ef-b83b-413b-81e8-321de726dc6b" />
</p>


## Funcionalidades principales

- **API REST de productos:** consulta de todos los productos, de los productos activos y por id; alta, modificación y eliminación, con validaciones de datos y manejo de errores con códigos HTTP.
- **Registro de ventas:** endpoint que recibe la venta del frontend con fecha, monto total, nombre del usuario y productos comprados.
- **Panel de administración (EJS):** vistas renderizadas desde el servidor para listar, consultar, crear, modificar y eliminar productos.
- **Autenticación de administradores:** inicio y cierre de sesión con `express-session`, contraseñas hasheadas con `bcrypt` y vistas protegidas mediante middleware.
- **Gestión de usuarios admin:** creación de nuevos administradores desde el panel.
- **Exportación a Excel:** descarga del listado de productos en formato `.xlsx` generado con ExcelJS.
- **Configuración segura:** variables de entorno con `dotenv` para credenciales y claves de sesión.

## Tecnologías utilizadas

<p align="center">
  <img src="https://img.shields.io/badge/JavaScript-11131A?style=for-the-badge&logo=javascript&logoColor=F7DF1E" alt="JavaScript">
  &nbsp;&nbsp;
  <img src="https://img.shields.io/badge/Node.js-11131A?style=for-the-badge&logo=node.js&logoColor=6DA55F" alt="Node.js">
  &nbsp;&nbsp;
  <img src="https://img.shields.io/badge/Express-11131A?style=for-the-badge&logo=express&logoColor=ffffff" alt="Express">
  &nbsp;&nbsp;
  <img src="https://img.shields.io/badge/MySQL-11131A?style=for-the-badge&logo=mysql&logoColor=4479A1" alt="MySQL">
  &nbsp;&nbsp;
  <img src="https://img.shields.io/badge/EJS-11131A?style=for-the-badge&logo=ejs&logoColor=A91E50" alt="EJS">
</p>

- **Node.js & Express:** servidor, enrutamiento y middlewares (`express.json`, `express.urlencoded`, `express.static`).
- **MySQL (`mysql2/promise`):** consultas parametrizadas con un pool de conexiones.
- **EJS:** motor de plantillas para las vistas del panel, con partials reutilizables.
- **Seguridad y sesiones:** `express-session`, `bcrypt` y `cors`.
- **Librerías:** `ExcelJS` (exportación a Excel) y `dotenv` (variables de entorno).

## Despliegue

<p align="center">
<p align="center"><a href="https://render.com" target="_blank" rel="noopener noreferrer"><img src="https://img.shields.io/badge/Render-11131A?style=for-the-badge&logo=render&logoColor=46E3B7" alt="Render"></a>&nbsp;&nbsp;<a href="https://www.pingcap.com/tidb-cloud/" target="_blank" rel="noopener noreferrer"><img src="https://img.shields.io/badge/TiDB%20Cloud-11131A?style=for-the-badge&logo=tidb&logoColor=E11D48" alt="TiDB Cloud"></a></p>  
</p>

- **Servidor:** [Render](https://render.com)
- **Base de datos MySQL en la nube:** [TiDB Cloud](https://www.pingcap.com/tidb-cloud/)

## Arquitectura

El backend sigue una arquitectura en capas con separación de responsabilidades: cada petición pasa por las rutas, los middlewares de validación o autenticación, el controlador y el modelo, que es el único que habla con la base de datos.

```text
Cliente (Frontend / Navegador)
        │  JSON (API)  /  HTML (vistas EJS)
        ▼
   Express (index.js)
        │
   Middlewares ── cors · express.json · urlencoded · session · validaciones
        │
      Routes ───► Controllers ───► Models ───► MySQL (TiDB Cloud)
```

## Base de datos

La base de datos es MySQL (alojada en TiDB Cloud) y tiene cuatro tablas:

- **products:** catálogo de la tienda. El campo `active` permite mostrar u ocultar un producto sin borrarlo.
- **sales:** cabecera de cada venta, con la fecha, el monto total y el nombre del cliente (`user_name`), que se ingresa en el frontend al comenzar la compra y se guarda como texto.
- **products_sales:** tabla intermedia que resuelve la relación muchos a muchos entre productos y ventas: una venta incluye varios productos y un producto puede estar en muchas ventas.
- **users:** administradores del panel. La contraseña se guarda hasheada con `bcrypt`. Es una tabla independiente, sin relación con las demás: solo se usa para autenticar a quienes gestionan el catálogo, y no tiene nada que ver con `sales.user_name`.


```mermaid
erDiagram
    products ||--o{ products_sales : "aparece en"
    sales ||--|{ products_sales : "incluye"

    products {
        int id PK
        varchar name
        varchar image
        varchar category
        decimal price
        boolean active
    }

    sales {
        int id PK
        datetime date
        decimal total_price
        varchar user_name
    }

    products_sales {
        int product_id FK
        int sale_id FK
    }

    users {
        int id PK
        varchar name
        varchar email
        varchar password
    }
```

## 📁 Estructura del Proyecto

```text
tpi-PRG-back/
├── src/
│   ├── api/
│   │   ├── config/       # Configuraciones generales y variables de entorno
│   │   ├── controllers/  # Lógica de negocio y manejo de peticiones (invocan a los modelos)
│   │   ├── database/     # Conexión e inicialización de la base de datos
│   │   ├── middleware/   # Funciones intermedias (validaciones, etc.)
│   │   ├── models/       # Consultas SQL y comunicación directa con la base de datos
│   │   ├── routes/       # Definición de rutas y endpoints
│   │   └── utils/        # Funciones auxiliares y herramientas reutilizables
│   ├── public/           # Archivos estáticos accesibles desde el cliente
│   │   ├── css/          # Hojas de estilo
│   │   ├── fonts/        # Tipografías personalizadas
│   │   ├── img/          # Imágenes e íconos
│   │   └── js/           # Scripts del lado del cliente (Frontend)
│   └── views/            # Plantillas de vistas (EJS)
│       └── partials/     # Componentes reutilizables de las vistas (header, footer, etc.)
└── index.js              # Punto de entrada principal del servidor
```


