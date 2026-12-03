import {
  Body,
  Controller,
  Post,
  Param,
  BadRequestException,
  NotFoundException,
} from '@nestjs/common';
import { BicycleRequestDto } from '../dto/bicycle-request.dto';
import { MountSparePartsDto } from '../dto/mount-spare-part.dto';
import { MountSparePartUseCase } from '../usecases/mount-spare-part.usecase';
import { MountSparePartMapper } from '../mappers/mount-spare-part.mapper';
import { SparePartsInconsistencyError } from 'src/domain/bicycle/errors/spare-parts-inconsistency.error';
import { BicycleNotFoundError } from 'src/domain/bicycle/errors/bicycle-not-found.error';

@Controller('bicycles')
export class MountSparePartsController {
  constructor(
    private readonly mountSparePartUseCase: MountSparePartUseCase,
    private readonly mapper: MountSparePartMapper,
  ) {}

  @Post(':id/spare-parts')
  async mount(
    @Param() { id }: BicycleRequestDto,
    @Body() mountSparePartDto: MountSparePartsDto,
  ): Promise<void> {
    const spareParts = mountSparePartDto.spareParts.map((s) =>
      this.mapper.fromDto(s),
    );

    try {
      await this.mountSparePartUseCase.execute(id, spareParts);
    } catch (error) {
      if (error instanceof SparePartsInconsistencyError) {
        throw new BadRequestException(
          'Informations to construct spare part are not correct',
        );
      }
      if (error instanceof BicycleNotFoundError) {
        throw new NotFoundException('This bicycle could not be found');
      }
      throw error;
    }
  }
}
