import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { MyFeatureModule } from './my-feature/my-feature.module.js';
import { SecondFeatureModule } from './second-feature/second-feature.module.js';
import { UsersModule } from './users/users.module.js';
import { MongooseModule } from '@nestjs/mongoose';

@Module({
  imports: [
    MongooseModule.forRoot(
      process.env.MONGO_URI ?? 'mongodb://localhost:27017/class-37a',
    ),
    MyFeatureModule, SecondFeatureModule, UsersModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
