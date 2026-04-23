import { Table, Column, Model, ForeignKey, DataType } from 'sequelize-typescript';
import { Employee } from './Employee.js';
import { Role } from './Role.js';

@Table({ tableName: 'employee_roles', timestamps: false })
export class EmployeeRole extends Model {
  @ForeignKey(() => Employee)
  @Column(DataType.INTEGER)
  declare employeeId: number;

  @ForeignKey(() => Role)
  @Column(DataType.INTEGER)
  declare roleId: number;
}
