import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards } from '@nestjs/common';
import { PropertyCategoriesService } from './property-categories.service';
import { CreatePropertyCategoryDto } from './dto/create-property-category.dto';
import { UpdatePropertyCategoryDto } from './dto/update-property-category.dto';
import { AuthGuard } from '../../common/guard/jwt-auth.guard';
import { PermissionsGuard } from '../../common/guard/permissions.guard';
import { AccessPermissions } from '../../common/decorator/access-permissions.decorator';
import { Resources, Actions } from '../../common/enum';
import { ApiBearerAuth } from '@nestjs/swagger';

@ApiBearerAuth()
@UseGuards(AuthGuard, PermissionsGuard)
@Controller('property-categories')
export class PropertyCategoriesController {
  constructor(private readonly propertyCategoriesService: PropertyCategoriesService) {}

  @Post()
  @AccessPermissions(Resources.PROPERTY_CATEGORY, Actions.CREATE)
  create(@Body() createPropertyCategoryDto: CreatePropertyCategoryDto) {
    return this.propertyCategoriesService.create(createPropertyCategoryDto);
  }

  @Get()
  @AccessPermissions(Resources.PROPERTY_CATEGORY, Actions.READ)
  findAll() {
    return this.propertyCategoriesService.findAll();
  }

  @Get(':id')
  @AccessPermissions(Resources.PROPERTY_CATEGORY, Actions.READ)
  findOne(@Param('id') id: string) {
    return this.propertyCategoriesService.findOne(+id);
  }

  @Patch(':id')
  @AccessPermissions(Resources.PROPERTY_CATEGORY, Actions.UPDATE)
  update(@Param('id') id: string, @Body() updatePropertyCategoryDto: UpdatePropertyCategoryDto) {
    return this.propertyCategoriesService.update(+id, updatePropertyCategoryDto);
  }

  @Delete(':id')
  @AccessPermissions(Resources.PROPERTY_CATEGORY, Actions.DELETE)
  remove(@Param('id') id: string) {
    return this.propertyCategoriesService.remove(+id);
  }
}
