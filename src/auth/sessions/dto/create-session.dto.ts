export class CreateSessionDto {

  gameId: number;
  hostId: number;
  location: string;
  dateTime: Date;
  status: string;
  notes?: string;

}