import mysql from 'mysql2/promise';
import 'dotenv/config';

const createDb = async () => {
  const connection = await mysql.createConnection({
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASS || '',
  });

  await connection.query(`CREATE DATABASE IF NOT EXISTS \`${process.env.DB_NAME || 'employee_db'}\`;`);
  console.log(`✅ Database ${process.env.DB_NAME || 'employee_db'} checked/created successfully.`);
  await connection.end();
};

createDb().catch(err => {
  console.error('❌ Failed to create database:', err);
  process.exit(1);
});
