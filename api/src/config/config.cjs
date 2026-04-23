require('dotenv').config({ path: __dirname + '/../../.env' });

module.exports = {
  development: {
    username: process.env.DB_USER || "root",
    password: process.env.DB_PASS || null,
    database: process.env.DB_NAME || "employee_db",
    host: process.env.DB_HOST || "localhost",
    dialect: "mysql"
  },
  test: {
    username: process.env.DB_USER || "root",
    password: process.env.DB_PASS || null,
    database: "database_test",
    host: process.env.DB_HOST || "localhost",
    dialect: "mysql"
  },
  production: {
    username: process.env.DB_USER || "root",
    password: process.env.DB_PASS || null,
    database: process.env.DB_NAME || "employee_db",
    host: process.env.DB_HOST || "localhost",
    dialect: "mysql"
  }
};
