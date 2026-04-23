import { Table, Column, Model, DataType, BelongsToMany } from 'sequelize-typescript';
import { Employee } from './Employee.js';
import { EmployeeGroup } from './EmployeeGroup.js';

@Table({ tableName: 'groups', timestamps: true })
export class Group extends Model {
  @Column({
    type: DataType.STRING,
    allowNull: false,
    unique: true,
  })
  declare name: string;

  @BelongsToMany(() => Employee, () => EmployeeGroup)
  declare employees: Employee[];
}
