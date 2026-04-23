import { Employee } from './src/models/Employee.js';
import { Designation } from './src/models/Designation.js';
import { Category } from './src/models/Category.js';
import { Role } from './src/models/Role.js';
import { Type } from './src/models/Type.js';
import { Group } from './src/models/Group.js';
import sequelize from './src/config/db.js';

async function seedTeachers() {
  try {
    await sequelize.sync();
    
    const principal = await Designation.findOne({ where: { name: 'Principal' } });
    const hod = await Designation.findOne({ where: { name: 'HOD' } });
    const senior = await Designation.findOne({ where: { name: 'Senior Teacher' } });
    
    const academic = await Category.findOne({ where: { name: 'Academic' } });
    
    const role1 = await Role.findOne({ where: { name: 'Class Teacher' } });
    const role2 = await Role.findOne({ where: { name: 'Exam Coordinator' } });
    const group1 = await Group.findOne({ where: { name: 'Science' } });
    const type1 = await Type.findOne({ where: { name: 'Full-time' } });

    // Teacher 1
    const t1 = await Employee.create({ name: 'Tanmay Wagh', designationId: principal.id, categoryId: academic.id });
    await t1.$set('roles', [role1.id, role2.id]);
    await t1.$set('groups', [group1.id]);
    await t1.$set('types', [type1.id]);

    // Teacher 2
    const t2 = await Employee.create({ name: 'Anish Patil', designationId: hod.id, categoryId: academic.id });
    await t2.$set('roles', [role1.id]);
    await t2.$set('groups', [group1.id]);
    await t2.$set('types', [type1.id]);

    console.log('✅ Sample teachers created');
    process.exit(0);
  } catch (error) {
    console.error('❌ Sample seeding failed:', error);
    process.exit(1);
  }
}

seedTeachers();
