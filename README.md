# JAABSTORE

JAABSTORE es un proyecto de **ecommerce desarrollado con React**.
La aplicación está orientada a la venta de celulares, permitiendo visualizar productos, filtrarlos por marca o categoría, ver el detalle de cada producto, agregar productos al carrito y finalizar una orden de compra.

## Funcionalidades

- Listar productos disponibles.
- Filtrar productos por categoría o marca.
- Ver el detalle de un producto.
- Agregar productos al carrito.
- Aumentar la cantidad de productos en el carrito.
- Eliminar productos del carrito.
- Visualizar el carrito de compras.
- Finalizar una orden de compra.
- Guardar órdenes en Firebase Firestore.
- Navegar entre páginas informativas como:
  - Quiénes somos
  - Blog
  - Contáctanos

## Tecnologías utilizadas

Este proyecto fue desarrollado con las siguientes tecnologías:

- [React](https://react.dev/)
- [Vite](https://vite.dev/)
- [Firebase](https://firebase.google.com/)
- [Cloud Firestore](https://firebase.google.com/docs/firestore)
- [React Router](https://reactrouter.com/)
- [Tailwind CSS](https://tailwindcss.com/)
- [DaisyUI](https://daisyui.com/)
- [React Hot Toast](https://react-hot-toast.com/)

## Dependencias principales

El proyecto utiliza las siguientes dependencias:

- React Router
- Firebase
- Tailwind CSS
- DaisyUI
- React Hot Toast

## Instalación

Para instalar las dependencias del proyecto, ejecutar:

```bash
npm install
```

## Ejecución del proyecto

Para iniciar el servidor de desarrollo, ejecutar:

```bash
npm run dev
```

Luego abrir en el navegador la URL que aparece en la terminal, normalmente:

```bash
http://localhost:5173
```

## Estructura del proyecto

```txt
src/
├── assets/
├── components/
├── context/
├── firebase/
├── providers/
├── router/
├── styles/
├── App.jsx
├── index.css
└── main.jsx
```

## Firebase

El proyecto utiliza **Firebase Firestore** como base de datos.

Firestore se utiliza para:

- Obtener productos desde la colección `products`.
- Obtener categorías o marcas desde la colección `categories`.
- Filtrar productos por categoría.
- Obtener el detalle de un producto.
- Crear órdenes de compra en la colección `orders`.

## Rutas principales

La aplicación cuenta con rutas para navegar entre las diferentes secciones:

- `/` - Página principal con listado de productos.
- `/category/:categoryName` - Productos filtrados por categoría o marca.
- `/item/:id` - Detalle de un producto.
- `/cart` - Carrito de compras.
- `/checkout` - Finalización de compra.
- `/quienes-somos` - Información sobre JAABSTORE.
- `/blog` - Noticias y consejos sobre celulares.
- `/contactanos` - Información de contacto.

## Descripción del proyecto

JAABSTORE permite a los usuarios explorar una tienda online de celulares, revisar información detallada de cada producto y gestionar un carrito de compras.

El usuario puede seleccionar productos, definir cantidades, revisar su carrito y completar una orden ingresando sus datos personales.

El proyecto también incluye páginas informativas para mejorar la presentación de la tienda, como una sección de blog, contacto y quiénes somos.

## Autor

**Jonathan Aguilar**

Correo: [j.aguilar.ab47@gmail.com](mailto:j.aguilar.ab47@gmail.com)
Portfolio / GitHub: [Jonathan-aguilar-arela](https://github.com/Jonathan-aguilar-arela)

## Estado del proyecto

Proyecto desarrollado como parte del curso de React en la institucion CODERHOUSE.
