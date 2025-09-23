# 🏡 Property Manager (CRUD System)

Sistema CRUD sencillo para la **gestión de propiedades inmobiliarias**, desarrollado con **Spring Boot + MySQL + Frontend en HTML/JS**.  
Permite crear, leer, actualizar y eliminar propiedades (Create, Read, Update, Delete).
## ✨ Características principales
- **Backend (Spring Boot REST API)**  
  - Endpoints RESTful para `/api/properties`  
  - Operaciones CRUD completas  
  - Validación de datos  

- **Base de datos (MySQL en Docker)**  
- Persistencia con JPA/Hibernate  
- Tabla `properties` con campos:
  - `property_id` (PK autoincremental)  
  - `address` (dirección)  
  - `price` (decimal)  
  - `size` (double)  
  - `description` (texto largo)  

- **Frontend (HTML + JavaScript)**  
  - Formulario para añadir/editar propiedades  
  - Tabla dinámica para visualizar registros  
  - Botones de edición y eliminación  
  - Filtro por dirección (address)

## 📂 Arquitectura del sistema
```text
+---------------------+       +----------------------+       +-------------------+
|   Frontend (HTML/JS)| <---> | Spring Boot REST API | <---> | MySQL (Docker)    |
|  index.html, app.js |       |  /api/properties     |       | Tabla: properties |
+---------------------+       +----------------------+       +-------------------+
```
## ⚙️ Instrucciones de despliegue

1. Compilamos el proyecto}

```java
mvn clean package -DskipTests
```
2. Levantamos los contenedores

```java
docker-compose up --build -d
```
<p align="center">
<img width="986" height="125" alt="image" src="https://github.com/user-attachments/assets/2ce3c177-4dbc-49db-8aa3-215bca406ea1" />
</p>

## 🖥️ Frontend

El frontend es una interfaz sencilla en HTML, CSS y JavaScript que permite interactuar con el backend.

- Formulario → para crear o editar propiedades con los campos:
- Property ID (autogenerado, solo visible al editar)
  - Address
  - Price
  - Size
  - Description

- Tabla de propiedades: lista todos los registros mostrando las mismas entidades, con acciones para editar o eliminar cada propiedad.
- Buscador: filtra las propiedades por dirección (address).

<p align="center">
<img width="1313" height="689" alt="image" src="https://github.com/user-attachments/assets/02d79d66-23e2-4a5a-b677-c26f3450b49a" />
</p>
  
## 💻​ Base de datos

El sistema utiliza MySQL (desplegado en Docker) con una base de datos llamada realpropdb.
Dentro de ella se encuentra la tabla principal properties, donde se guardan todas las entidades del sistema.
<div align="center">

| Columna          | Tipo de dato                 | Descripción                            |
| ---------------- | ---------------------------- | -------------------------------------- |
| **property\_id** | `BIGINT` (PK, autoincrement) | Identificador único de cada propiedad. |
| **address**      | `VARCHAR(255)`               | Dirección de la propiedad.             |
| **price**        | `DECIMAL(38,2)`              | Precio de la propiedad.                |
| **size**         | `DOUBLE`                     | Tamaño de la propiedad.                |
| **description**  | `VARCHAR(2000)`              | Detalles adicionales de la propiedad.  |
</div>

<p align="center">
<img width="821" height="166" alt="image" src="https://github.com/user-attachments/assets/57150179-f7e4-40a5-b788-f3d715e31d05" />
</p>

## 📹 Video de demostración
[Ver video aquí](https://reccloud.com/es/u/oin5qds)

