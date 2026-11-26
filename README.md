# Soporte en aulas

Frontend de PC2 con React, TypeScript, React Router, Axios y Tailwind.

## Ejecutar

```sh
npm ci
npm run dev
```

La URL predeterminada es `http://localhost:3002/api`. Para cambiarla, copia `.env.example` a `.env` y configura `VITE_API_URL` antes de iniciar o compilar.

```sh
npm run build
npm run lint
npm run preview
```

Al desplegar, configura el servidor para servir `index.html` en las rutas de React Router.

## Flujo

Registro, login, JWT en localStorage, cierre de sesión y redirección ante 401. Listado de aulas paginado por el servidor, detalle y creación de tickets. Las consultas incluyen carga, vacío, error y reintento. La descripción se recorta con `trim()` antes de validar y enviar. Se muestran el resultado y los conflictos de aula cerrada.

## Contrato utilizado

No había documentación en `Posible_url` y el servidor local del borrador no estaba disponible. Se conservaron del borrador la URL base, los campos del aula y las rutas `/locations` y `/locations/:id/tickets`. Se infiere POST para crear el ticket con `{ description }`, respuesta con `id`, `description` y `status` opcional. La paginación utiliza `page`, `size`, `items`, `totalItems` y `totalPages`.

Los límites de descripción de 10 a 200 caracteres, el registro y el código `LOCATION_CLOSED` se basan en la referencia de estudio de mantenimiento. También se reconoce `RESOURCE_CLOSED` y se muestran los mensajes de error del servidor. Estas inferencias deben contrastarse con el contrato real cuando esté disponible; no se ha verificado integración con un backend real.
