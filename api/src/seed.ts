import { connectDB } from './config/db.js';
import { Designation } from './models/Designation.js';
import { Category } from './models/Category.js';
import { Role } from './models/Role.js';
import { Type } from './models/Type.js';
import { Group } from './models/Group.js';

const seed = async () => {
  await connectDB();

  console.log('Seeding data...');

  const designations = [
    'Principal', 
    'Dean Academics', 
    'Dean S&W', 
    'HOD', 
    'Professor', 
    'Associate Professor', 
    'Assistant Professor', 
    'Lecturer', 
    'Lab Assistant', 
    'Registrar', 
    'Systems Admin',
    'Librarian'
  ];
  const categories = ['Engineering', 'Basic Sciences', 'Administration', 'Support Staff'];
  const roles = ['Teaching', 'Non-Teaching', 'Admin', 'Library', 'Technical Support', 'Placement'];
  const types = ['Permanent', 'Probation', 'Contract', 'Guest Faculty', 'Adjunct'];
  const groups = [
    'Computer Science & Engineering',
    'Electronics & Communication Engineering',
    'Mechanical Engineering',
    'Civil Engineering',
    'Information Technology',
    'Electrical & Electronics Engineering',
    'Applied Sciences & Humanities',
    'Training & Placement Cell',
    'Examination Cell'
  ];

  for (const name of designations) await Designation.findOrCreate({ where: { name } });
  for (const name of categories) await Category.findOrCreate({ where: { name } });
  for (const name of roles) await Role.findOrCreate({ where: { name } });
  for (const name of types) await Type.findOrCreate({ where: { name } });
  for (const name of groups) await Group.findOrCreate({ where: { name } });


  console.log('✅ Seeding completed.');
  process.exit();
};

seed().catch(err => {
  console.error('❌ Seeding failed:', err);
  process.exit(1);
});
