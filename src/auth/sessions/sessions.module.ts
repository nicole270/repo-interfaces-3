import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { Session } from '../entities/session.entity';
import { Game } from '../entities/games.entity';
import { User } from '../entities/user.entity';

import { SessionsService } from './sessions.service';
import { SessionsController } from './sessions.controller';

@Module({
  imports: [
    TypeOrmModule.forFeature([Session, Game, User])
  ],
  providers: [SessionsService],
  exports: [SessionsService],
  controllers: [SessionsController]
})
export class SessionsModule {}