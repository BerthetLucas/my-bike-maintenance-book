import {
  BadRequestException,
  Body,
  Controller,
  Param,
  Post,
} from '@nestjs/common';
import { BicycleRequestDto } from '../dto/bicycle-request.dto';
import { AddKmDto } from '../dto/add-km.dto';
import { AddKmMapper } from '../mappers/add-km.mapper';
import { AddKmUseCase } from '../usecases/add-km.usecase';
import { NegativeDistanceError } from 'src/domain/bicycle/errors/negative-distance.error';

@Controller('bicycles')
export class AddKmController {
  constructor(
    private readonly mapper: AddKmMapper,
    private readonly usecase: AddKmUseCase,
  ) {}

  @Post(':id/add-km')
  async addKm(@Param() { id }: BicycleRequestDto, @Body() addKmDto: AddKmDto) {
    const kmToAdd = this.mapper.fromDto(addKmDto);

    try {
      await this.usecase.execute(kmToAdd, id);
    } catch (error) {
      if (error instanceof NegativeDistanceError) {
        throw new BadRequestException(
          'It is not possible to add a negative distance',
        );
      }
      throw error;
    }
  }
}
