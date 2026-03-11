import { Module } from '@nestjs/common';
import {TypeOrmModule} from '@nestjs/typeorm/dist/typeorm.module';
import { Role } from '../entities/role.entity';
import { RoleService } from './role.service';
import { RolesController } from './role.controller';


@Module({
  providers: [RoleService],
  imports: [TypeOrmModule.forFeature([Role])],
  exports: [RoleService],
  controllers: [RolesController],
})
export class RoleModule {}
  
