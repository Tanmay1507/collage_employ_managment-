import { Sequelize } from "sequelize-typescript";
import { fileURLToPath } from "url";
import { dirname, join } from "path";
import "dotenv/config";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

import { Designation } from "../models/Designation.js";
import { Category } from "../models/Category.js";
import { Role } from "../models/Role.js";
import { Type } from "../models/Type.js";
import { Group } from "../models/Group.js";
import { Employee } from "../models/Employee.js";
import { EmployeeRole } from "../models/EmployeeRole.js";
import { EmployeeType } from "../models/EmployeeType.js";
import { EmployeeGroup } from "../models/EmployeeGroup.js";
import {Admin} from "../models/Admin.js"

const sequelize = new Sequelize({
  dialect: "mysql",
  host: process.env.DB_HOST || "localhost",
  username: process.env.DB_USER || "root",
  password: process.env.DB_PASS || "",
  database: process.env.DB_NAME || "employee_db",
  logging: false,
  models: [
    Designation,
    Category,
    Role,
    Type,
    Group,
    Employee,
    EmployeeRole,
    EmployeeType,
    EmployeeGroup,
    Admin
  ],
});

export const connectDB = async () => {
  try {
    await sequelize.authenticate();
    await sequelize.sync(); // Create tables if they don't exist
    console.log("✅ Database connected and synced successfully (XAMPP/MySQL)");
  } catch (error) {
    console.error("❌ Unable to connect to the database:", error);
    console.error("Tip: Make sure MySQL is running in XAMPP and the database 'employee_db' exists.");
  }
};

export default sequelize;
