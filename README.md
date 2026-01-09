# BuilderBot Prototipo - WhatsApp Cloud API

**Autor: Hector Rivero**

Este proyecto es un prototipo funcional de un chatbot para WhatsApp utilizando la **Meta Cloud API (WhatsApp Business API)**. Está construido con el framework [BuilderBot](https://builderbot.app/) y utiliza **MySQL** como base de datos persistente.

---

## 🚀 Inicio Rápido

Sigue estos pasos para poner el bot en marcha localmente:

1. **Instalar dependencias**:
   ```bash
   npm install
   ```

2. **Configurar variables de entorno**:
   Crea un archivo `.env` en la raíz del proyecto (puedes usar el contenido de `.env.example` si existe) y completa los siguientes campos:
   ```env
   PORT=3008
   WHATSAPP_TOKEN=tu_token_de_meta
   ID_NUMBER=tu_id_de_numero
   WHATSAPP_VERIFY=tu_token_de_verificacion

   # Base de Datos MySQL
   MYSQL_DB_NAME=builderbot_db
   MYSQL_DB_USER=root
   MYSQL_DB_PASSWORD=tu_password
   MYSQL_DB_HOST=localhost
   ```

3. **Ejecutar en modo desarrollo**:
   ```bash
   npm run dev
   ```

4. **Ejecutar en modo producción**:
   ```bash
   npm start
   ```

---

## 📂 Estructura del Proyecto

```text
src/
├── app.js             # Punto de entrada y configuración del servidor/bot
├── database/         # Configuración de Sequelize y conexión a base de datos
├── dbAdapter/        # Adaptador para BuilderBot y la DB
├── flows/            # Definición de los flujos de conversación (lógica del bot)
├── repository/       # Capa de acceso a datos (queries personalizadas)
├── services/         # Integraciones con APIs externas (Google, etc.)
└── utils/            # Funciones auxiliares y formateadores
```

---

## 🛠️ Tecnologías y Dependencias

- **[BuilderBot](https://builderbot.app/)**: Motor central del chatbot.
- **[Sequelize](https://sequelize.org/)**: ORM para la gestión de la base de datos MySQL.
- **[Meta Cloud API](https://developers.facebook.com/docs/whatsapp/cloud-api)**: Proveedor de mensajería de WhatsApp.
- **Axios**: Cliente HTTP para peticiones externas.
- **Googleapis**: Integración con servicios de Google (Sheets, Calendar, etc.).
- **Dotenv**: Gestión de variables de entorno.

---

## 📡 Webhooks y API

El servidor expone los siguientes endpoints para interactuar con el bot externamente:

- `POST /v1/messages`: Enviar un mensaje manual a un número.
- `POST /v1/register`: Disparar el flujo de registro.
- `POST /v1/samples`: Disparar el flujo de muestras.
- `POST /v1/blacklist`: Gestionar la lista negra de usuarios.

---
