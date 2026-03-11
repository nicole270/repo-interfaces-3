export class CreateGameDto {

  name: string;
  description: string;
  minPlayers: number;
  maxPlayers: number;
  category: string;
  createdById: number;

}