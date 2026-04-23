import { Table, Column, Model, DataType, ForeignKey, BelongsTo, BelongsToMany } from 'sequelize-typescript';
import { Designation } from './Designation.js';
import { Category } from './Category.js';
import { Role } from './Role.js';
import { EmployeeRole } from './EmployeeRole.js';
import { Type } from './Type.js';
import { EmployeeType } from './EmployeeType.js';
import { Group } from './Group.js';
import { EmployeeGroup } from './EmployeeGroup.js';

@Table({ tableName: 'employees', timestamps: true })
export class Employee extends Model {
  @Column({
    type: DataType.STRING,
    allowNull: false,
  })
  declare name: string;

  @ForeignKey(() => Designation)
  @Column(DataType.INTEGER)
  declare designationId: number;

  @BelongsTo(() => Designation)
  declare designation: Designation;

  @ForeignKey(() => Category)
  @Column(DataType.INTEGER)
  declare categoryId: number;

  @BelongsTo(() => Category)
  declare category: Category;

  @BelongsToMany(() => Role, () => EmployeeRole)
  declare roles: Role[];

  @BelongsToMany(() => Type, () => EmployeeType)
  declare types: Type[];

  @BelongsToMany(() => Group, () => EmployeeGroup)
  declare groups: Group[];
}
