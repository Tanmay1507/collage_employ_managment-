import { Table, Column, Model, ForeignKey, DataType } from 'sequelize-typescript';
import { Employee } from './Employee.js';
import { Group } from './Group.js';

@Table({ tableName: 'employee_groups', timestamps: false })
export class EmployeeGroup extends Model {
  @ForeignKey(() => Employee)
  @Column(DataType.INTEGER)
  declare employeeId: number;

  @ForeignKey(() => Group)
  @Column(DataType.INTEGER)
  declare groupId: number;
}
