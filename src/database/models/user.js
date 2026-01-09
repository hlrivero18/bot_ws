import { DataTypes } from 'sequelize';
import { sequelize } from '../db.config.js';

const User = sequelize.define('User', {
    CUIT: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
    },
    numero: {
        type: DataTypes.STRING,
        allowNull: false,
    }
}, {
  tableName: 'users',
  timestamps: false,
});

export default User;



