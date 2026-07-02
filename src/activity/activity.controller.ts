import {Controller,Post,Body,Get,Delete,Param,Patch,UseGuards,Req} from '@nestjs/common';
import { ActivityService } from './activity.services';
import {CreateActivityDto} from './dto/createactivity.dto';
import {JwtAuthGuard} from '../auth/gurads/auth.guard'

@Controller('activity')
export class ActivityController{
    constructor(
        private readonly activityService:ActivityService
    ){}

    @Post('create')
    @UseGuards(JwtAuthGuard)
    async createActivity(@Req() req,@Body() createActivityDto:CreateActivityDto){
        return await this.activityService.createActivity(req.user.sub,createActivityDto);
    }
    @Get('today')
    @UseGuards(JwtAuthGuard)
    async getTodayActivities(@Req() req){
        return await this.activityService.getTodayActivities(req.user.sub);
    }

    @Get('history')
    @UseGuards(JwtAuthGuard)
    async getActivitiesHistory(@Req() req){
        return await this.activityService.getActivitiesHistory(req.user.sub);
    }

    @Delete(':id')
    @UseGuards(JwtAuthGuard)
    async deleteActivity(@Req() req, @Param('id') activityId: string){
        return await this.activityService.deleteActivity(activityId);
    }
}
