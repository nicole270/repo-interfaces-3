import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';

import { User } from './user.entity';
import { Session } from './session.entity';

@Entity('participants')
export class Participant {

  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  score: number;

  @Column()
  position: number;

  @Column()
  winner: boolean;
  
  @ManyToOne(() => User)
  @JoinColumn({ name: 'user_id' })
  user: User;

  @ManyToOne(() => Session)
  @JoinColumn({ name: 'session_id' })
  session: Session;
}