import { Module } from '@nestjs/common';
import { PermissionsService } from './permissions.service';
import {Permission} from '../entities/permission.entity';
import {TypeOrmModule} from '@nestjs/typeorm/dist/typeorm.module';
import { PermissionsController } from './permissions.controller';

@Module({
  providers: [PermissionsService],
  imports: [TypeOrmModule.forFeature([Permission])],
  exports: [PermissionsService],
  controllers: [PermissionsController],
})
export class PermissionsModule {}

