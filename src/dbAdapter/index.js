import { MysqlAdapter as Database } from '@builderbot/database-mysql'
import * as dotenv from 'dotenv'

dotenv.config()

const adapterDB = new Database({
    host: process.env.MYSQL_DB_HOST,
    user: process.env.MYSQL_DB_USER,
    database: process.env.MYSQL_DB_NAME,
    password: process.env.MYSQL_DB_PASSWORD,
})

export default adapterDB;