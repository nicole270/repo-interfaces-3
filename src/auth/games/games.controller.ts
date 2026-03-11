import { Controller, Get, Param, HttpCode, HttpStatus } from '@nestjs/common';
import { GameService } from './games.service';

@Controller('games')
export class GameController {

    constructor(private readonly gameService: GameService) {}

    @Get()
    @HttpCode(200)
    findAll() {
        return this.gameService.findAll();
    }

    @Get(':id')
    findById(@Param('id') id: string) {
        return this.gameService.findById(+id);
    }

}