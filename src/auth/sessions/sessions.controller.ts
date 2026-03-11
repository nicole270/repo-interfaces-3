import { Controller, Get, Param, HttpCode, HttpStatus } from '@nestjs/common';
import { SessionsService } from './sessions.service';

@Controller('sessions')
export class SessionsController {

    constructor(private readonly sessionsService: SessionsService) {}

    @Get()
    @HttpCode(HttpStatus.OK)
    findAll() {
        return this.sessionsService.findAll();
    }

    @Get(':id')
    @HttpCode(HttpStatus.OK)
    findById(@Param('id') id: string) {
        return this.sessionsService.findById(+id);
    }

}