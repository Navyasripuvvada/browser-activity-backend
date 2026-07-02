import {InjectModel} from '@nestjs/mongoose';
import {Model} from 'mongoose';
import {Types} from 'mongoose';
import {Injectable, BadRequestException,UnauthorizedException,NotFoundException} from '@nestjs/common';

import {Activity, ActivityDocument} from './schema/activity.schema';
import {Auth,AuthDocument} from '../auth/schems/auth.schema';
import {Category} from './enum/category.enum';
import {CreateActivityDto} from '../activity/dto/createactivity.dto';
 @Injectable()
 export class ActivityService{
    constructor(
        @InjectModel(Activity.name)
        private activityModel: Model<ActivityDocument>,
        @InjectModel(Auth.name)
        private authModel: Model<AuthDocument>

    ){}
   async createActivity(userId:string,createActivityDto:CreateActivityDto){
    try{
    const user = await this.authModel.findById(userId);
    if(!user){
        throw new UnauthorizedException('User not found');
    }
    const activity =  await this.activityModel.create({
        userId: new Types.ObjectId(userId),
        url:createActivityDto.url,
        domain:createActivityDto.domain,
        title:createActivityDto.title,
        startTime:createActivityDto.startTime,
        endTime:createActivityDto.endTime,
        duration:createActivityDto.duration,
        category: Category.Other,
        isProductive: false,
   })
   return {message:'activity created successfully',activity};
   }catch(error:any){
    throw new BadRequestException(error.message);
   }  

   }

   async getTodayActivities(userId:string){
    try{
        const startOfDay = new Date();
        startOfDay.setHours(0, 0, 0, 0);

        const endOfDay = new Date();
        endOfDay.setHours(23, 59, 59, 999);

        const activities = await this.activityModel.find({
            userId: new Types.ObjectId(userId),
            startTime: { $gte: startOfDay, $lte: endOfDay }
        })
        .sort({ startTime: -1 });
        if(!activities || activities.length === 0){
            throw new NotFoundException('No activities found for today');
        }
        return {
            success: true,
            message: 'Today activities fetched successfully',
            data: activities,
        };

    }catch(error:any){
        throw new BadRequestException(error.message);
    }
   }
   async getActivitiesHistory(userId:string){
    try{
        const activities = await this.activityModel.find({
            userId: new Types.ObjectId(userId),
        })
        if(!activities || activities.length === 0){
            throw new NotFoundException('No activities found');
        }
        return {
            success:true,
            message:'Activities history fetched successfully',
            activities:activities
        }

    }catch(error:any){
        throw new BadRequestException(error.message);
    }
   }

   async deleteActivity(activityId:string){
    try{
        const activity = await this.activityModel.findByIdAndDelete(activityId);
        if(!activity){
            throw new NotFoundException('Activity not found');
        }
        return {
            success:true,
            message:'Activity deleted successfully',
        }
    }catch(error:any){
        throw new BadRequestException(error.message);
    }
   }
 }