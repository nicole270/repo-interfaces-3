import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, OneToMany, JoinColumn } from 'typeorm';

import { Game } from './games.entity';
import { User } from './user.entity';
import { Participant } from './participants.entity';

@Entity('sessions')
export class Session {

  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => Game)
  @JoinColumn({ name: 'game_id' })
  game: Game;

  @ManyToOne(() => User)
  @JoinColumn({ name: 'host_id' })
  host: User;

  @Column()
  location: string;

  @Column({ type: 'datetime' })
  dateTime: Date;

  @Column()
  status: string;

  @Column({ nullable: true })
  notes: string;

  @OneToMany(() => Participant, participant => participant.session)
  participants: Participant[];
}