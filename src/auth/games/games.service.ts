import { Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';

import { Game } from '../entities/games.entity';
import { User } from '../entities/user.entity';

import { CreateGameDto } from './dto/create-game.dto';
import { UpdateGameDto } from './dto/update-game-dto';

@Injectable()
export class GameService {

  constructor(
    @InjectRepository(Game)
    private readonly gameRepository: Repository<Game>,

    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
  ) {}

  findAll() {
    return this.gameRepository.find({
      relations: ['createdBy']
    });
  }

  findOne(id: number) {
    return this.gameRepository.findOne({
      where: { id },
      relations: ['createdBy']
    });
  }

  findById(id: number) {
    return this.gameRepository.findOne({
        where: { id },
        relations: ['createdBy']
    });
}
  async create(createGameDto: CreateGameDto) {

    const user = await this.userRepository.findOneBy({
      id: createGameDto.createdById
    });

    if (!user) {
      throw new Error('User not found');
    }

    const game = this.gameRepository.create({
      name: createGameDto.name, description: createGameDto.description,
      minPlayers: createGameDto.minPlayers,
      maxPlayers: createGameDto.maxPlayers,
      category: createGameDto.category,
      createdBy: user
    });

    return this.gameRepository.save(game);
  }

  async update(id: number, updateGameDto: UpdateGameDto) {

    await this.gameRepository.update(id, updateGameDto);

    return this.gameRepository.findOneBy({ id });
  }

  async delete(id: number) {

    const result = await this.gameRepository.delete(id);

    if (result.affected) {
      return { id };
    }

    return null;
  }
}