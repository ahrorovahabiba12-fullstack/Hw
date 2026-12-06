import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseGuards,
  ParseIntPipe,
} from '@nestjs/common';
import { PronunciationsService } from './pronunciations.service';
import { CreatePronunciationDto } from './dto/create-pronunciation.dto';
import { UpdatePronunciationDto } from './dto/update-pronunciation.dto';
import { AuthGuard } from '../../common/guard/jwt-auth.guard';
import { PermissionsGuard } from '../../common/guard/permissions.guard';
import { AccessPermissions } from '../../common/decorator/access-permissions.decorator';
import { Resources, Actions } from '../../common/enum';
import { ApiBearerAuth } from '@nestjs/swagger';

@ApiBearerAuth()
@UseGuards(AuthGuard, PermissionsGuard)
@Controller('pronunciations')
export class PronunciationsController {
  constructor(
    private readonly pronunciationsService: PronunciationsService,
  ) { }

  @Post()
  @AccessPermissions(Resources.PRONUNCIATION, Actions.CREATE)
  create(@Body() createPronunciationDto: CreatePronunciationDto) {
    return this.pronunciationsService.create(createPronunciationDto);
  }

  @Get()
  @AccessPermissions(Resources.PRONUNCIATION, Actions.READ)
  findAll() {
    return this.pronunciationsService.findAll();
  }

  @Get(':id')
  @AccessPermissions(Resources.PRONUNCIATION, Actions.READ)
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.pronunciationsService.findOne(id);
  }

  @Patch(':id')
  @AccessPermissions(Resources.PRONUNCIATION, Actions.UPDATE)
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updatePronunciationDto: UpdatePronunciationDto,
  ) {
    return this.pronunciationsService.update(id, updatePronunciationDto);
  }

  @Delete(':id')
  @AccessPermissions(Resources.PRONUNCIATION, Actions.DELETE)
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.pronunciationsService.remove(id);
  }
}