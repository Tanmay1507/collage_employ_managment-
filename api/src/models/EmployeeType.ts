import { Table, Column, Model, ForeignKey, DataType } from 'sequelize-typescript';
import { Employee } from './Employee.js';
import { Type } from './Type.js';

@Table({ tableName: 'employee_types', timestamps: false })
export class EmployeeType extends Model {
  @ForeignKey(() => Employee)
  @Column(DataType.INTEGER)
  declare employeeId: number;

  @ForeignKey(() => Type)
  @Column(DataType.INTEGER)
  declare typeId: number;
}
