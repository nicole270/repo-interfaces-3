import { Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';

import { RolePermission } from '../entities/role_permission.entity';
import { Role } from '../entities/role.entity';
import { Permission } from '../entities/permission.entity';

import { CreateRolePermissionDto } from './dto/create-role-permissions.dto';
import { UpdateRolePermissionDto } from './dto/update-role-permissions.dto';

@Injectable()
export class RolePermissionsService {

    constructor(
        @InjectRepository(RolePermission)
        private readonly rolePermissionRepository: Repository<RolePermission>,

        @InjectRepository(Role)
        private readonly roleRepository: Repository<Role>,

        @InjectRepository(Permission)
        private readonly permissionRepository: Repository<Permission>,
    ) {}

    findAll() {
        return this.rolePermissionRepository.find({
            relations: ['role', 'permission'],
        });
    }

    findById(id: number) {
        return this.rolePermissionRepository.findOne({
            where: { id },
            relations: ['role', 'permission'],
        });
    }

    async create(createRolePermissionDto: CreateRolePermissionDto) {

        const role = await this.roleRepository.findOneBy({
            id: createRolePermissionDto.roleId,
        });

        if (!role) {
            throw new Error('Role not found');
        }

        const permission = await this.permissionRepository.findOneBy({
            id: createRolePermissionDto.permissionId,
        });

        if (!permission) {
            throw new Error('Permission not found');
        }

        const newRolePermission = this.rolePermissionRepository.create({
            role,
            permission,
        });

        return this.rolePermissionRepository.save(newRolePermission);
    }

    async update(id: number, updateRolePermissionDto: UpdateRolePermissionDto) {

        const rolePermission = await this.rolePermissionRepository.findOne({
            where: { id },
            relations: ['role', 'permission'],
        });

        if (!rolePermission) {
            return null;
        }

        if (updateRolePermissionDto.roleId) {

            const role = await this.roleRepository.findOneBy({
                id: updateRolePermissionDto.roleId,
            });

            if (!role) {
                throw new Error('Role not found');
            }

            rolePermission.role = role;
        }

        if (updateRolePermissionDto.permissionId) {

            const permission = await this.permissionRepository.findOneBy({
                id: updateRolePermissionDto.permissionId,
            });

            if (!permission) {
                throw new Error('Permission not found');
            }

            rolePermission.permission = permission;
        }

        return this.rolePermissionRepository.save(rolePermission);
    }

    async delete(id: number) {

        const result = await this.rolePermissionRepository.delete(id);

        if (result.affected) {
            return { id };
        }

        return null;
    }
}