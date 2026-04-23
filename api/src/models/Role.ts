import { Table, Column, Model, DataType, BelongsToMany } from 'sequelize-typescript';
import { Employee } from './Employee.js';
import { EmployeeRole } from './EmployeeRole.js';

@Table({ tableName: 'roles', timestamps: true })
export class Role extends Model {
  @Column({
    type: DataType.STRING,
    allowNull: false,
    unique: true,
  })
  declare name: string;

  @BelongsToMany(() => Employee, () => EmployeeRole)
  declare employees: Employee[];
}
