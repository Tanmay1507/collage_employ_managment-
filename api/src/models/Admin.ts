import { Table, Column, Model, DataType, ForeignKey, BelongsTo, BelongsToMany, AllowNull, Validate } from 'sequelize-typescript';
@Table({ tableName: 'admin', timestamps: true })
export class Admin extends Model{
    @Column({
        type:DataType.STRING,
        allowNull:false
    })
    declare name:string;

    @Column({
        type:DataType.STRING,
        allowNull:false,
        validate:{
            isEmail:true,
            len:[5,100]
        }
    })
    declare email:string

    @Column({
        type:DataType.STRING,
        allowNull:false,
        validate:{
            len:[5,255]
        }
    })
    declare password:string


}