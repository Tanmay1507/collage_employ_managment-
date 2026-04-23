import type { Request, Response } from 'express';
import { Employee } from '../models/Employee.js';
import { Designation } from '../models/Designation.js';
import { Category } from '../models/Category.js';
import { Role } from '../models/Role.js';
import { Type } from '../models/Type.js';
import { Group } from '../models/Group.js';

export const getLookupData = async (req: Request, res: Response) => {
  try {
    const [designations, categories, roles, types, groups] = await Promise.all([
      Designation.findAll(),
      Category.findAll(),
      Role.findAll(),
      Type.findAll(),
      Group.findAll(),
    ]);
    res.json({ designations, categories, roles, types, groups });
  } catch (error) {
    res.status(500).json({ error: (error as Error).message });
  }
};

export const createEmployee = async (req: Request, res: Response) => {
  try {
    const { name, designationId, categoryId, roleIds, typeIds, groupIds } = req.body;
    
    const employee = await Employee.create({
      name,
      designationId,
      categoryId,
    });

    if (roleIds) await employee.$set('roles', roleIds);
    if (typeIds) await employee.$set('types', typeIds);
    if (groupIds) await employee.$set('groups', groupIds);

    const fullEmployee = await Employee.findByPk(employee.id, {
      include: [Designation, Category, Role, Type, Group],
    });

    res.status(201).json(fullEmployee);
  } catch (error) {
    res.status(500).json({ error: (error as Error).message });
  }
};

export const getAllEmployees = async (req: Request, res: Response) => {
  try {
    const employees = await Employee.findAll({
      include: [Designation, Category, Role, Type, Group],
    });
    res.json(employees);
  } catch (error) {
    res.status(500).json({ error: (error as Error).message });
  }
};

export const getReportData = async (req: Request, res: Response) => {
  try {
    const employees = await Employee.findAll({
      include: [Designation, Category, Role, Type, Group],
    });

    // Report showing teachers with multiple roles/types/groups
    const report = employees.map(emp => ({
      id: emp.id,
      name: emp.name,
      designation: emp.designation?.name,
      designationId: emp.designationId,
      category: emp.category?.name,
      categoryId: emp.categoryId,
      roles: emp.roles.map(r => ({ id: r.id, name: r.name })),
      types: emp.types.map(t => ({ id: t.id, name: t.name })),
      groups: emp.groups.map(g => ({ id: g.id, name: g.name })),
      rolesCount: emp.roles.length,
      typesCount: emp.types.length,
      groupsCount: emp.groups.length,
      hasMultipleRoles: emp.roles.length > 1,
      hasMultipleTypes: emp.types.length > 1,
      hasMultipleGroups: emp.groups.length > 1,
    }));


    // Vice versa report: associations per Role/Type/Group
    const [rolesList, typesList, groupsList] = await Promise.all([
      Role.findAll({ include: [{ model: Employee, attributes: ['id'] }] }),
      Type.findAll({ include: [{ model: Employee, attributes: ['id'] }] }),
      Group.findAll({ include: [{ model: Employee, attributes: ['id'] }] }),
    ]);
    
    const viceVersa = {
        roles: rolesList.map(r => ({ name: r.name, count: r.employees?.length || 0 })),
        types: typesList.map(t => ({ name: t.name, count: t.employees?.length || 0 })),
        groups: groupsList.map(g => ({ name: g.name, count: g.employees?.length || 0 })),
    };

    res.json({ employeeStats: report, viceVersa });
  } catch (error) {
    res.status(500).json({ error: (error as Error).message });
  }
};

export const updateEmployee = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { name, designationId, categoryId, roleIds, typeIds, groupIds } = req.body;
    
    const employee = await Employee.findByPk(id);
    if (!employee) return res.status(404).json({ error: 'Employee not found' });

    await employee.update({ name, designationId, categoryId });

    if (roleIds) await employee.$set('roles', roleIds);
    if (typeIds) await employee.$set('types', typeIds);
    if (groupIds) await employee.$set('groups', groupIds);

    const fullEmployee = await Employee.findByPk(id, {
      include: [Designation, Category, Role, Type, Group],
    });

    res.json(fullEmployee);
  } catch (error) {
    res.status(500).json({ error: (error as Error).message });
  }
};

export const deleteEmployee = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const employee = await Employee.findByPk(id);
    if (!employee) return res.status(404).json({ error: 'Employee not found' });

    await employee.destroy();
    res.json({ message: 'Employee deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: (error as Error).message });
  }
};

