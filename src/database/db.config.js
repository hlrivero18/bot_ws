import { Sequelize } from 'sequelize';
import 'dotenv/config'; 

// Obtener las credenciales desde variables de entorno
const DATABASE_NAME = process.env.MYSQL_DB_NAME || 'builderbot_db';
const DATABASE_USER = process.env.MYSQL_DB_USER || 'root';
const DATABASE_PASS = process.env.MYSQL_DB_PASSWORD || 'password';
const DATABASE_HOST = process.env.MYSQL_DB_HOST || 'localhost';
const DATABASE_DIALECT = 'mysql';

// Inicializar Sequelize
const sequelize = new Sequelize(DATABASE_NAME, DATABASE_USER, DATABASE_PASS, {
  host: DATABASE_HOST,
  dialect: DATABASE_DIALECT,
  logging: false
});

async function connectDB() {
  try {
    await sequelize.authenticate();
    console.log('✅ Conexión a la base de datos MySQL establecida correctamente.');

    await sequelize.sync(); 
    console.log('✅ Modelos sincronizados con la base de datos.');

  } catch (error) {
    console.error('❌ Error al conectar o sincronizar la base de datos:', error);
  }
}

export { sequelize, connectDB };