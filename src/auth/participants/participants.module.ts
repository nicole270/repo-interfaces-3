import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { Participant } from '../entities/participants.entity';
import { User } from '../entities/user.entity';
import { Session } from '../entities/session.entity';

import { ParticipantService } from './participants.service';
import { ParticipantController } from './participants.controller';


@Module({
  imports: [
    TypeOrmModule.forFeature([Participant, User, Session])
  ],
  providers: [ParticipantService],
  exports: [ParticipantService],
  controllers: [ParticipantController]
})
export class ParticipantsModule {}