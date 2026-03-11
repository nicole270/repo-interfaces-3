import { Controller, Get, Param, Post, Put, Delete, Body, HttpCode, HttpStatus } from '@nestjs/common';
import { RolePermissionsService } from './role_permissions.service';
import { CreateRolePermissionDto } from './dto/create-role-permissions.dto';
import { UpdateRolePermissionDto } from './dto/update-role-permissions.dto';

@Controller('role-permissions')
export class RolePermissionsController {

    constructor(private readonly rolePermissionsService: RolePermissionsService) {}

    @Get()
    @HttpCode(HttpStatus.OK)
    findAll() {
        return this.rolePermissionsService.findAll();
    }

    @Get(':id')
    @HttpCode(HttpStatus.OK)
    findById(@Param('id') id: string) {
        return this.rolePermissionsService.findById(+id);
    }


}