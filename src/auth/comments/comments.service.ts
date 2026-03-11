import { Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';

import { Comment } from '../entities/comments.entity';
import { User } from '../entities/user.entity';
import { Game } from '../entities/games.entity';

import { CreateCommentDto } from './dto/create-comments-dto';
import { UpdateCommentDto } from './dto/update-comments-dto';

@Injectable()
export class CommentsService {

  constructor(
    @InjectRepository(Comment)
    private readonly commentRepository: Repository<Comment>,

    @InjectRepository(User)
    private readonly userRepository: Repository<User>,

    @InjectRepository(Game)
    private readonly gameRepository: Repository<Game>,
  ) {}

  findAll() {
    return this.commentRepository.find({
      relations: ['user', 'game'],
    });
  }

  findById(id: number) {
    return this.commentRepository.findOne({
      where: { id },
      relations: ['user', 'game'],
    });
  }

  async create(createCommentDto: CreateCommentDto) {

    const user = await this.userRepository.findOneBy({
      id: createCommentDto.userId
    });

    if (!user) {
      throw new Error('User not found');
    }

    const game = await this.gameRepository.findOneBy({
      id: createCommentDto.gameId,
    });

    if (!game) {
      throw new Error('Game not found');
    }

    const newComment = this.commentRepository.create({
      content: createCommentDto.content,
      user,
      game,
    });

    return this.commentRepository.save(newComment);
  }

  async update(id: number, updateCommentDto: UpdateCommentDto) {

    await this.commentRepository.update(id, {
      content: updateCommentDto.content,
    });

    return this.commentRepository.findOne({
      where: { id },
      relations: ['user', 'game'],
    });
  }

  async delete(id: number) {

    const result = await this.commentRepository.delete(id);

    if (result.affected) {
      return { id };
    }

    return null;
  }
}