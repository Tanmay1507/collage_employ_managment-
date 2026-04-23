import jwt from 'jsonwebtoken';
import 'dotenv/config';

const SECRET_KEY = process.env.SECRET_KEY || 'your-secret-key';
const userId = 1;

const token = jwt.sign({ userId }, SECRET_KEY, { expiresIn: '1h' });
console.log('Generated Token:', token);

// You can use this token in Postman or a curl command:
// curl -H "Authorization: Bearer <TOKEN>" http://localhost:5000/Emp/employees
