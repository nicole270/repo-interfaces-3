import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, OneToMany, JoinColumn } from 'typeorm';

import { User } from './user.entity';
import { Session } from './session.entity';
import { Comment } from './comments.entity';

@Entity('games')
export class Game {

  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column()
  description: string;

  @Column()
  minPlayers: number;

  @Column()
  maxPlayers: number;

  @Column()
  category: string;

  @ManyToOne(() => User)
  @JoinColumn({ name: 'created_by' })
  createdBy: User;

  @OneToMany(() => Session, session => session.game)
  sessions: Session[];

  @OneToMany(() => Comment, comment => comment.game)
  comments: Comment[];
}