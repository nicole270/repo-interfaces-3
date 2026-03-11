import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { User } from '../entities/user.entity';

import { UserService } from './user.service';
import { RoleModule } from '../role/role.module';
import { UserController } from './user.controller';


@Module({
    providers: [UserService],
    imports: [TypeOrmModule.forFeature([User]), RoleModule],
    controllers: [UserController],
    exports: [UserService],
})
export class UserModule {}
