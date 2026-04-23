import type { Request, Response } from 'express';
import { Designation } from '../models/Designation.js';
import { Category } from '../models/Category.js';
import { Role } from '../models/Role.js';
import { Type } from '../models/Type.js';
import { Group } from '../models/Group.js';

const models: any = {
  designations: Designation,
  categories: Category,
  roles: Role,
  types: Type,
  groups: Group,
};

export const createMetadata = async (req: Request, res: Response) => {
  try {
    const { type } = req.params;
    const { name } = req.body;
    const model = models[type];
    
    if (!model) return res.status(400).json({ error: 'Invalid metadata type' });
    
    const record = await model.create({ name });
    res.status(201).json(record);
  } catch (error) {
    res.status(500).json({ error: (error as Error).message });
  }
};

export const updateMetadata = async (req: Request, res: Response) => {
  try {
    const { type, id } = req.params;
    const { name } = req.body;
    const model = models[type];
    
    if (!model) return res.status(400).json({ error: 'Invalid metadata type' });
    
    const record = await model.findByPk(id);
    if (!record) return res.status(404).json({ error: 'Record not found' });
    
    record.name = name;
    await record.save();
    res.json(record);
  } catch (error) {
    res.status(500).json({ error: (error as Error).message });
  }
};

export const deleteMetadata = async (req: Request, res: Response) => {
  try {
    const { type, id } = req.params;
    const model = models[type];
    
    if (!model) return res.status(400).json({ error: 'Invalid metadata type' });
    
    const record = await model.findByPk(id);
    if (!record) return res.status(404).json({ error: 'Record not found' });
    
    await record.destroy();
    res.json({ message: 'Deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: (error as Error).message });
  }
};
