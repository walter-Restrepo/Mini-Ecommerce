# Mini Ecommerce - MEAN Stack

Proyecto desarrollado para el Módulo 4 del Bootcamp Dev Senior JavaScript Stack MEAN.

## Descripción

Este proyecto es una aplicación web de ecommerce construida con el stack MEAN completo.
Permite gestionar productos, realizar compras y administrar usuarios con diferentes roles.

## Tecnologías usadas

- MongoDB - base de datos
- Express.js - servidor backend
- Angular - frontend
- Node.js - entorno de ejecución
- Bootstrap - estilos
- JWT - autenticación
- Cypress - pruebas E2E

## Funcionalidades implementadas

- Registro e inicio de sesión de usuarios
- Autenticación con JSON Web Tokens (JWT)
- Catálogo de productos
- Carrito de compras con actualización de cantidades
- Panel de administración para gestionar productos
- Roles de usuario: administrador y cliente
- Rutas protegidas según el rol
- Seguridad con Helmet y Rate Limiting
- Pruebas end-to-end con Cypress

## Estructura del proyecto
```
mini-ecommerce/
├── backend/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── .env
│   └── server.js
└── frontend/
    ├── src/
    │   ├── app/
    │   │   ├── components/
    │   │   ├── guards/
    │   │   └── services/
    │   └── environments/
    └── cypress/
        └── e2e/
```

## Instalación y ejecución

### Requisitos previos
- Node.js instalado
- MongoDB instalado y corriendo
- Angular CLI instalado

### Backend
```bash
cd backend
npm install
node server.js
```

### Frontend
```bash
cd frontend
npm install
ng serve
```

Abrir en el navegador: http://localhost:4200

## Variables de entorno

Crear archivo `.env` dentro de la carpeta `backend` con:
```
PORT=4000
MONGO_URI=mongodb://localhost:27017/mini-ecommerce
JWT_SECRET=clave_secreta_super_segura_123
```

## Pruebas con Cypress
```bash
cd frontend
npx cypress open
```

Seleccionar E2E Testing y correr los archivos:
- auth.cy.ts - pruebas de autenticacion
- products.cy.ts - pruebas del catalogo
- cart.cy.ts - pruebas del carrito

## Credenciales de prueba

Usuario administrador:
- Email: admin@prueba.com
- Password: admin321

## Aprendizajes

Con este proyecto aprendi a:
- Conectar Angular con una API REST en Node.js
- Implementar autenticacion con JWT
- Manejar roles y permisos en frontend y backend
- Trabajar con MongoDB y Mongoose
- Aplicar buenas practicas de seguridad
- Escribir pruebas automatizadas con Cypress

## Autor

Walter
Bootcamp Dev Senior - JavaScript Stack MEAN
Modulo 4 - Integracion Full Stack con MEAN