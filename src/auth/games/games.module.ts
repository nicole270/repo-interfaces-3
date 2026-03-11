import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { Game } from '../entities/games.entity';
import { User } from '../entities/user.entity';

import { GameService } from './games.service';
import { GameController } from './games.controller';


@Module({
  imports: [
    TypeOrmModule.forFeature([Game, User])
  ],
  providers: [GameService],
  exports: [GameService],
  controllers: [GameController]
})
export class GamesModule {}