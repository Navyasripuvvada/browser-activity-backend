import {Module} from '@nestjs/common';
import {MongooseModule} from '@nestjs/mongoose';

import { ActivityController } from './activity.controller';
import { ActivityService } from './activity.services';
import { Activity, ActivitySchema } from './schema/activity.schema';
import { Auth, AuthSchema } from '../auth/schems/auth.schema';
import { JwtModule } from '@nestjs/jwt/dist/jwt.module';
@Module({
  imports: [
    MongooseModule.forFeature([
      {
        name: Activity.name,
        schema: ActivitySchema,
      },
      {
        name: Auth.name,
        schema: AuthSchema,
      },
    ]),
    JwtModule.register({
          global: true,
          secret: process.env.JWT_ACCESS_SECRET,
          signOptions: {
            expiresIn: '15m',
          },
        }),
      
  ],
  controllers: [ActivityController],
  providers: [ActivityService],
  exports: [ActivityService],
})
export class ActivityModule {}