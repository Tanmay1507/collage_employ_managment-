import { Router } from 'express';
import { 
  getLookupData, 
  createEmployee, 
  getAllEmployees, 
  getReportData,
  updateEmployee,
  deleteEmployee
} from '../controllers/employeeController.js';
import {
  createMetadata,
  updateMetadata,
  deleteMetadata
} from '../controllers/lookupController.js';

import { protectRoute } from '../middlewares/auth.Middleware.js';

const router: Router = Router();

// Public Routes (needed for the staff registration form)
router.get("/lookup", getLookupData);

// Apply protection to all subsequent routes (Management & Private data)
router.use(protectRoute);

// Employee Routes
router.get("/employees", getAllEmployees);
router.post("/employees", createEmployee);
router.put("/employees/:id", updateEmployee);
router.delete("/employees/:id", deleteEmployee);
router.post("/metadata/:type", createMetadata);
router.put("/metadata/:type/:id", updateMetadata);
router.delete("/metadata/:type/:id", deleteMetadata);

router.get("/reports", getReportData);


export default router;
