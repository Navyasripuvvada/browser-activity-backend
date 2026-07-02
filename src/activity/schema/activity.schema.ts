import {Schema,SchemaFactory,Prop, } from '@nestjs/mongoose';
import {HydratedDocument, Types,} from 'mongoose';
import { Category } from '../enum/category.enum';
export type ActivityDocument = HydratedDocument<Activity>;
@Schema({ timestamps:true })
export class Activity{
    @Prop({type:Types.ObjectId,ref:'Auth',required:true})
    userId:Types.ObjectId;

     @Prop({ required: true })
  url: string;

  @Prop({ required: true })
  domain: string;

  @Prop({ required: true })
  title: string;

  @Prop({ required: true })
  startTime: Date;

  @Prop({ required: true })
  endTime: Date;

  @Prop({ required: true })
  duration: number; // seconds

  @Prop({
    type:String,
    enum:Object.values(Category),

    default: Category.Other,
  })
  category: Category;

  @Prop({
    default: false,
  })
  isProductive: boolean;
}

export const ActivitySchema = SchemaFactory.createForClass(Activity);