# 📚 API REST - Videojuegos & Consolas

Esta es una API REST construida con Node.js, Express y MongoDB. Permite gestionar una colección de videojuegos y consolas, con la particularidad de que gestiona la subida de imágenes a la nube (Cloudinary) de forma automática y relaciona los datos entre sí.

## 🚀 Tecnologías utilizadas

* **Node.js** - Entorno de ejecución.
* **Express** - Framework para el servidor.
* **MongoDB & Mongoose** - Base de datos NoSQL y ODM.
* **Cloudinary** - Almacenamiento de imágenes en la nube.
* **Multer** - Middleware para gestión de archivos (multipart/form-data).
* **Dotenv** - Gestión de variables de entorno.

## 📂 ️Estructura del Proyecto

```text
📦 ApiRestFiles_P08
 ┣ 📂 src
 ┃ ┣ 📂 api
 ┃ ┃ ┣ 📂 controllers       # Lógica de los controladores (console.js, videogame.js)
 ┃ ┃ ┣ 📂 models            # Esquemas de la Base de Datos (console.js, videogame.js)
 ┃ ┃ ┗ 📂 routes            # Definición de endpoints (console.js, videogame.js)
 ┃ ┣ 📂 config              # Conexión con la BBDD (db.js)
 ┃ ┣ 📂 data                # Datos estáticos para la seed (consoles.js, videogames.js)
 ┃ ┣ 📂 middlewares         # Configuración Multer y CloudinaryStorage (file.js)
 ┃ ┗ 📂 utils               # Borrado en Cloudinary (deleteFile.js) + Semilla (seed.js)
 ┣ 📜 .env                  # Variables de entorno
 ┣ 📜 .gitignore            # Archivos ignorados
 ┣ 📜 index.js              # Servidor Express
 ┗ 📜 package.json          # Dependencias
```

## 🛠️ Instalación y Configuración

1.  **Clonar el repositorio:**
    ```bash
    git clone https://github.com/roliver97/ApiRestFiles_P08.git
    cd ApiRestFiles_P08
    ```

2.  **Instalar dependencias:**
    ```bash
    npm install
    ```

3.  **Configurar variables de entorno:**
    Crea un archivo `.env` en la raíz del proyecto con las siguientes variables:
    ```env
    PORT=3000
    DB_URL=mongodb+srv://usuario:password@cluster.mongodb.net/nombreBBDD
   
    # Cloudinary Config
    CLOUD_NAME=tu_cloud_name
    API_KEY=tu_api_key
    API_SECRET=tu_api_secret
    ```

4.  **Carga inicial de datos (Seed Inteligente):**
    Este script no solo puebla la base de datos, sino que **gestiona las imágenes automáticamente**:
    * 🧹 **Limpieza:** Borra los datos de Mongo y **elimina las imágenes antiguas de Cloudinary** para no dejar residuos.
    * ☁️ **Subida:** Sube las imágenes de los assets locales/urls a Cloudinary.
    * 🔗 **Relaciones:** Asocia automáticamente los videojuegos a las consolas correspondientes.
    
    ```bash
    npm run seed
    ```
5.  **Arrancar el servidor:**
    ```bash
    npm run dev
    ```

## ☁️ Gestión de Archivos (Cloudinary)

El proyecto implementa un sistema de almacenamiento reutilizable. Dependiendo de la ruta (endpoint) donde se haga la petición, el archivo se guardará en una carpeta específica de Cloudinary:
* Ruta `/consoles` -> Carpeta: `RTC_P08_APIRestFiles/consoles`
* Ruta `/videogames` -> Carpeta: `RTC_P08_APIRestFiles/videogames`

Además, al eliminar un elemento de la base de datos, **la imagen asociada se elimina automáticamente de la nube** para optimizar espacio.

## 📡 Endpoints de la API

> **Nota:** Para las peticiones `POST` y `PUT` que incluyan imágenes, se debe utilizar el formato **`multipart/form-data`** en Postman/Insomnia, subiendo el archivo en el campo `img`.

### 🕹️ Consolas (Consoles)

| Método | Endpoint | Descripción | Body (Form-Data) |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/v1/consoles` | Obtener todas las consolas | - |
| `POST` | `/api/v1/consoles` | Crear una nueva consola | `name`, `manufacturer`, `year`, `img` (add file) |
| `PUT` | `/api/v1/consoles/:id` | Actualizar consola existente | (Datos a actualizar) + `img` (opcional) |
| `DELETE` | `/api/v1/consoles/:id` | Eliminar consola (+ borrado img nube) | - |

### 💿 Videojuegos (Videogames)

| Método | Endpoint | Descripción | Body (Form-Data) |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/v1/videogames` | Listar videojuegos | - |
| `POST` | `/api/v1/videogames` | Crear videojuego | `name`, `year`, `consoles` (ids), `img` (add file) |
| `PUT` | `/api/v1/videogames/:id` | Actualizar información | (Datos a actualizar) + `img` (opcional) |
| `DELETE` | `/api/v1/videogames/:id` | Eliminar videojuego (+ borrado img nube) | - |

---

## 💾 Modelos de Datos

* **Console:**
    * `name`: String (e.g., "Switch")
    * `manufacturer`: String (e.g., "Nintendo")
    * `releaseYear`: Number
    * `type`: String (Home, Handheld or Hybrid)
    * `img`: String (URL de Cloudinary)

* **Videogame:**
    * `name`: String
    * `releaseDate`: String
    * `genres`: Array [String]
    * `consoles`: Array [ObjectId] (Relación con Console)
    * `img`: String (URL de Cloudinary)

---
Autor: Roman Oliver Gil