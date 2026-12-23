# FarmaVida Autoservicio (Backend)

API REST y panel de administración para una aplicación web de autoservicio de farmacia. Gestiona el catálogo de productos, el registro de ventas y el acceso de administradores, y alimenta al [frontend de la tienda](https://github.com/Gonza03s/TP-ProgramacionIII-FrontEnd) mediante una arquitectura cliente-servidor.

🔗 **Demo:** [LINK-DE-RENDER](LINK-DE-RENDER)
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

- **Node.js & Express:** servidor, enrutamiento y middlewares (`express.json`, `express.urlencoded`, `express.static`).
- **MySQL (`mysql2/promise`):** consultas parametrizadas con un pool de conexiones.
- **EJS:** motor de plantillas para las vistas del panel, con partials reutilizables.
- **Seguridad y sesiones:** `express-session`, `bcrypt` y `cors`.
- **Librerías:** `ExcelJS` (exportación a Excel) y `dotenv` (variables de entorno).
- **Despliegue:** [Render](https://render.com) (servidor) y [TiDB Cloud](https://www.pingcap.com/tidb-cloud/) (base de datos MySQL en la nube).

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

- **Routes:** definen los endpoints y qué middlewares se aplican antes del controlador. Un archivo barril exporta todos los enrutadores.
- **Middleware:** validación de ids y de datos de productos, y protección de vistas por sesión.
- **Controllers:** reciben la petición, coordinan la lógica y envían la respuesta (JSON o vista renderizada).
- **Models:** encapsulan las consultas SQL y devuelven la promesa al controlador.
- **Dos formas de consumo:** el frontend usa la API (`/api/...`, JSON) y el panel admin usa renderizado del lado del servidor (`/dashboard/...`, HTML con EJS).

## Estructura del proyecto
<img width="700" alt="Diagrama de arquitectura del backend" src="https://github.com/user-attachments/assets/e22c9d93-9ed1-4f69-98e5-d4754a9f8f4c" />
