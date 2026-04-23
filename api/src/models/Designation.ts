import { Table, Column, Model, DataType, HasMany } from 'sequelize-typescript';
import { Employee } from './Employee.js';

@Table({ tableName: 'designations', timestamps: true })
export class Designation extends Model {
  @Column({
    type: DataType.STRING,
    allowNull: false,
    unique: true,
  })
  declare name: string;

  @HasMany(() => Employee)
  declare employees: Employee[];
}
