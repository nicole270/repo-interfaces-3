import { Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';

import { Participant } from '../entities/participants.entity';
import { User } from '../entities/user.entity';
import { Session } from '../entities/session.entity';

import { CreateParticipantDto } from './dto/create-participants.dto';
import { UpdateParticipantDto } from './dto/update-participants.dto';

@Injectable()
export class ParticipantService {

  constructor(
    @InjectRepository(Participant)
    private readonly participantRepository: Repository<Participant>,

    @InjectRepository(User)
    private readonly userRepository: Repository<User>,

    @InjectRepository(Session)
    private readonly sessionRepository: Repository<Session>,
  ) {}

  findAll() {
    return this.participantRepository.find({
      relations: ['user', 'session']
    });
  }

  findOne(id: number) {
    return this.participantRepository.findOne({
      where: { id },
      relations: ['user', 'session']
    });
  }

  findById(id: number) {
    return this.participantRepository.findOne({
        where: { id },
        relations: ['user', 'session']
    });
}
  async create(createParticipantDto: CreateParticipantDto) {
    const user = await this.userRepository.findOneBy({
      id: createParticipantDto.userId
    });

    const session = await this.sessionRepository.findOneBy({
      id: createParticipantDto.sessionId
    });

    if (!user || !session) {
      throw new Error('User or Session not found');
    }

    const participant = this.participantRepository.create({
      score: createParticipantDto.score,
      position: createParticipantDto.position,
      winner: createParticipantDto.winner,
      user,
      session
    });

    return this.participantRepository.save(participant);
  }

  async update(id: number, updateParticipantDto: UpdateParticipantDto) {
    await this.participantRepository.update(id, updateParticipantDto);
    return this.participantRepository.findOneBy({ id });
  }

  async delete(id: number) {
    const result = await this.participantRepository.delete(id);

    if (result.affected) {
      return { id };
    }

    return null;
  }
}