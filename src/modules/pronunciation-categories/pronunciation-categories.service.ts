import { Injectable } from '@nestjs/common';
import { CreatePronunciationCategoryDto } from './dto/create-pronunciation-category.dto';
import { UpdatePronunciationCategoryDto } from './dto/update-pronunciation-category.dto';

@Injectable()
export class PronunciationCategoriesService {
  create(createPronunciationCategoryDto: CreatePronunciationCategoryDto) {
    return 'This action adds a new pronunciationCategory';
  }

  findAll() {
    return `This action returns all pronunciationCategories`;
  }

  findOne(id: number) {
    return `This action returns a #${id} pronunciationCategory`;
  }

  update(id: number, updatePronunciationCategoryDto: UpdatePronunciationCategoryDto) {
    return `This action updates a #${id} pronunciationCategory`;
  }

  remove(id: number) {
    return `This action removes a #${id} pronunciationCategory`;
  }
}
