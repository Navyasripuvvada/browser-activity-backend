import {Schema,SchemaFactory,Prop, } from '@nestjs/mongoose';
import {HydratedDocument} from 'mongoose';
export type AuthDocument = HydratedDocument<Auth>;
@Schema({
    timestamps:true,
})
export class Auth{
@Prop({required:true})
name:string;

@Prop({required:true,unique:true})
email:string;

@Prop({required:true})
password:string;


@Prop({
    type:String,
    default:null,
})
refreshToken:string | null;

createdAt:Date;
updatedAt:Date;

}

export const AuthSchema =SchemaFactory.createForClass(Auth);


