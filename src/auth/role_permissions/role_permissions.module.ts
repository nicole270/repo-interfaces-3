import { Module } from '@nestjs/common';
import { RolePermissionsService } from './role_permissions.service';
import { RolePermission } from '../entities/role_permission.entity';
import {TypeOrmModule} from '@nestjs/typeorm/dist/typeorm.module';
import { RolePermissionsController } from './role_permissions.controller';
import {Permission} from '../entities/permission.entity';
import {Role} from '../entities/role.entity';

@Module({
  providers: [RolePermissionsService],
  imports: [TypeOrmModule.forFeature([RolePermission, Role, Permission])],
  exports: [RolePermissionsService],
  controllers: [RolePermissionsController],
})
export class RolePermissionsModule {}

