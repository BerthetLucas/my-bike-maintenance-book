import {
  Body,
  Controller,
  NotFoundException,
  Param,
  Put,
} from '@nestjs/common';
import { BicycleRequestDto } from '../dto/bicycle-request.dto';
import { ReplaceSparePartUseCase } from '../usecases/replace-spare-part.use-case';
import { ReplaceSparePartDto } from '../dto/replace-spare-part.dto';
import { ReplaceSparePartMapper } from '../mappers/replace-spare-part.mapper';
import { SparePartRequestDto } from '../dto/spare-part-request.dto';
import { SparePartReplacementInconsistencyError } from 'src/domain/bicycle/errors/spare-part-replacement-inconsistency.error';
import { BicycleNotFoundError } from 'src/domain/bicycle/errors/bicycle-not-found.error';

@Controller('bicycles')
export class ReplaceSparePartController {
  constructor(
    private readonly usecase: ReplaceSparePartUseCase,
    private readonly mapper: ReplaceSparePartMapper,
  ) {}

  @Put(':id/spare-parts/:sparePartId')
  async replace(
    @Param() { id: bicycleId }: BicycleRequestDto,
    @Param() { sparePartId }: SparePartRequestDto,
    @Body() sparePartDto: ReplaceSparePartDto,
  ): Promise<void> {
    const sparePart = this.mapper.fromDto(sparePartDto);

    try {
      await this.usecase.execute(bicycleId, sparePartId, sparePart);
    } catch (error) {
      if (error instanceof SparePartReplacementInconsistencyError) {
        throw new NotFoundException(
          'The part you want to change does not exist or can not be replace',
        );
      }
      if (error instanceof BicycleNotFoundError) {
        throw new NotFoundException('This bicycle could not be found');
      }
      throw error;
    }
  }
}
