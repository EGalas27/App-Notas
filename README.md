App de Notas - ESPAÑOL (React + Spring Boot + MySQL)
Aplicación para gestionar notas. Permite crear, editar y eliminar notas, archivar/desarchivar, asignar categorías y filtrar por categoría.

Funcionalidades CRUD de notas (crear, listar, editar, eliminar).

Ver notas activadas y archivadas.

Archivar y desarchivar notas.

Agregar/quitar categorías a una nota.

Filtrar notas por categoría.

Frontend de Tecnologías: React (Vite)

Backend: Spring Boot (API REST)

BD: MySQL

ORM: JPA / Hibernate

Cómo ejecutar Backend:

bash cd backend mvn spring-boot:run Frontend:

bash cd frontend npm install npm run dev Puntos finales principales GET /api/notas?archivada=false

OBTENER /api/notas?archivada=true

OBTENER /api/notas?archivada=false&categoriaId=1

PUBLICAR /api/notas

PONER /api/notas/{id}

ELIMINAR /api/notas/{id}

PARCHE /api/notas/{id}/archivar

PARCHE /api/notas/{id}/desarchivar

OBTENER /api/categorias

Aplicación de notas (React + Spring Boot + MySQL). Aplicación de gestión de notas. Permite crear, editar y eliminar notas, archivarlas y desarchivarlas, añadir categorías y filtrarlas por categoría.

Características Notas CRUD (crear, listar, editar, eliminar).

Notas activas y archivadas.

Archivar y desarchivar notas.

Agregar o quitar categorías en una nota.

Filtrar notas por categoría.

Pila tecnológica Frontend: React (Vite)

Backend: Spring Boot (API REST)

Base de datos: MySQL

ORM: JPA / Hibernate

Cómo ejecutar Backend:

bash cd backend mvn spring-boot:run Frontend:

bash cd frontend npm install npm run dev Puntos finales principales GET /api/notas?archivada=false

OBTENER /api/notas?archivada=true

OBTENER /api/notas?archivada=false&categoriaId=1

PUBLICAR /api/notas

PONER /api/notas/{id}

ELIMINAR /api/notas/{id}

PARCHE /api/notas/{id}/archivar

PARCHE /api/notas/{id}/desarchivar

OBTENER /api/categorias