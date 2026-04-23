import { Table, Column, Model, DataType, BelongsToMany } from 'sequelize-typescript';
import { Employee } from './Employee.js';
import { EmployeeType } from './EmployeeType.js';

@Table({ tableName: 'types', timestamps: true })
export class Type extends Model {
  @Column({
    type: DataType.STRING,
    allowNull: false,
    unique: true,
  })
  declare name: string;

  @BelongsToMany(() => Employee, () => EmployeeType)
  declare employees: Employee[];
}
