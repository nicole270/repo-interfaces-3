import { Controller, Get, Param, HttpCode, HttpStatus } from '@nestjs/common';
import { CommentsService } from './comments.service';

@Controller('comments')
export class CommentsController {

    constructor(private readonly commentsService: CommentsService) {}

    @Get()
    findAll() {
        return this.commentsService.findAll();
    }

    @Get(':id')
    findById(@Param('id') id: string) {
        return this.commentsService.findById(+id);
    }

}