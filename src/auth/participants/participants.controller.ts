import { Controller, Get, Param, HttpCode, HttpStatus } from '@nestjs/common';
import { ParticipantService } from './participants.service';

@Controller('participants')
export class ParticipantController {

    constructor(private readonly participantService: ParticipantService) {}

    @Get()
    @HttpCode(HttpStatus.OK)
    findAll() {
        return this.participantService.findAll();
    }

    @Get(':id')
    findById(@Param('id') id: string) {
        return this.participantService.findById(+id);
    }

}