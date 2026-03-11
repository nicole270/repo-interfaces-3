import { Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';

import { User } from '../entities/user.entity';
import { RoleService } from '../role/role.service';

import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';

@Injectable()
export class UserService {

    constructor(
        @InjectRepository(User)
        private readonly userRepository: Repository<User>,
        private readonly roleService: RoleService,
    ) {}

    findAll(username?: string, email?: string) {
        const where: any = {};

        if (username) {
            where.username = username;
        }

        if (email) {
            where.email = email;
        }

        return this.userRepository.find({
            where,
            relations: ['role'],
        });
    }

    findById(id: number) {
        return this.userRepository.findOne({
            where: { id },
            relations: ['role'],
        });
    }

    async create(createUserDto: CreateUserDto) {

        const role = await this.roleService.findByName(createUserDto.roleName);

        if (!role) {
            throw new Error('Role not found');
        }

        const newUser = this.userRepository.create({
            username: createUserDto.username,
            email: createUserDto.email,
            passwordHash: createUserDto.passwordHash,
            bio: createUserDto.bio,
            role,
        });

        return this.userRepository.save(newUser);
    }

    async update(id: number, updateUserDto: UpdateUserDto) {

        if (updateUserDto.roleName) {
            const role = await this.roleService.findByName(updateUserDto.roleName);

            if (!role) {
                throw new Error('Role not found');
            }

            await this.userRepository.update(id, {
                ...updateUserDto,
                role,
            });

        } else {
            await this.userRepository.update(id, updateUserDto);
        }

        return this.userRepository.findOne({
            where: { id },
            relations: ['role'],
        });
    }

    async delete(id: number) {

        const result = await this.userRepository.delete(id);

        if (result.affected) {
            return { id };
        }

        return null;
    }
}