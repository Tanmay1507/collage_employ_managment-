import { Designation } from './src/models/Designation.js';
import { Category } from './src/models/Category.js';
import { Role } from './src/models/Role.js';
import { Type } from './src/models/Type.js';
import { Group } from './src/models/Group.js';
import sequelize from './src/config/db.js';

async function seed() {
  try {
    await sequelize.sync();
    
    // Seed Designations
    const designations = ['Principal', 'HOD', 'Senior Teacher', 'Junior Teacher'];
    for (const name of designations) {
      await Designation.findOrCreate({ where: { name } });
    }

    // Seed Categories
    const categories = ['Academic', 'Administration', 'Support Staff'];
    for (const name of categories) {
      await Category.findOrCreate({ where: { name } });
    }

    // Seed Roles
    const roles = ['Class Teacher', 'Exam Coordinator', 'Sports In-charge', 'Cultural Coordinator'];
    for (const name of roles) {
      await Role.findOrCreate({ where: { name } });
    }

    // Seed Types
    const types = ['Full-time', 'Part-time', 'Guest Faculty'];
    for (const name of types) {
      await Type.findOrCreate({ where: { name } });
    }

    // Seed Groups
    const groups = ['Science', 'Commerce', 'Arts', 'Primary', 'Secondary'];
    for (const name of groups) {
      await Group.findOrCreate({ where: { name } });
    }

    console.log('✅ Seed data inserted successfully');
    process.exit(0);
  } catch (error) {
    console.error('❌ Seeding failed:', error);
    process.exit(1);
  }
}

seed();
