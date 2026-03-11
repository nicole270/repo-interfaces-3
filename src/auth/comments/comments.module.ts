import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { Comment } from '../entities/comments.entity';
import { Game } from '../entities/games.entity';

import { CommentsService } from './comments.service';
import { CommentsController } from './comments.controller';
import {User} from '../entities/user.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Comment, Game, User])],
  providers: [CommentsService],
  controllers: [CommentsController],
})
export class CommentsModule {}