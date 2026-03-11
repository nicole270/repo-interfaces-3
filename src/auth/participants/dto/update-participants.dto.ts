import { PartialType } from '@nestjs/mapped-types';
import { CreateParticipantDto } from './create-participants.dto';

export class UpdateParticipantDto extends PartialType(CreateParticipantDto) {}