import { Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';

import { Session } from '../entities/session.entity';
import { Game } from '../entities/games.entity';
import { User } from '../entities/user.entity';

import { CreateSessionDto } from './dto/create-session.dto';
import { UpdateSessionDto } from './dto/update-session.dto';

@Injectable()
export class SessionsService {

    constructor(
        @InjectRepository(Session)
        private readonly sessionRepository: Repository<Session>,

        @InjectRepository(Game)
        private readonly gameRepository: Repository<Game>,

        @InjectRepository(User)
        private readonly userRepository: Repository<User>,
    ) {}

    findAll() {
        return this.sessionRepository.find({
            relations: ['game', 'host', 'participants'],
        });
    }

    findById(id: number) {
        return this.sessionRepository.findOne({
            where: { id },
            relations: ['game', 'host', 'participants'],
        });
    }

    async create(createSessionDto: CreateSessionDto) {
        const game = await this.gameRepository.findOneBy({ id: createSessionDto.gameId });
        const host = await this.userRepository.findOneBy({ id: createSessionDto.hostId });

        if (!game) {
            throw new Error('Game not found');
        }

        if (!host) {
            throw new Error('Host not found');
        }

        const newSession = this.sessionRepository.create({
            location: createSessionDto.location,
            dateTime: createSessionDto.dateTime,
            status: createSessionDto.status,
            notes: createSessionDto.notes,
            game,
            host,
        });

        return this.sessionRepository.save(newSession);
    }

    async update(id: number, updateSessionDto: UpdateSessionDto) {
        await this.sessionRepository.update(id, updateSessionDto);
        return this.sessionRepository.findOneBy({ id });
    }

    async delete(id: number) {
        const result = await this.sessionRepository.delete(id);

        if (result.affected) {
            return { id };
        }

        return null;
    }
}