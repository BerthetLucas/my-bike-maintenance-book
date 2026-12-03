import { Controller, Get, NotFoundException, Param } from '@nestjs/common';
import { BicycleRequestDto } from '../dto/bicycle-request.dto';
import { GetBicycleUseCase } from '../usecases/get-bicycle.usecase';
import { BicycleMapper } from '../mappers/bicycle.mapper';
import { BicycleResponseDto } from '../dto/bicycle-response.dto';
import { BicycleNotFoundError } from 'src/domain/bicycle/errors/bicycle-not-found.error';

@Controller('bicycles')
export class GetOneBicycleController {
  constructor(
    private readonly getBicycleUseCase: GetBicycleUseCase,
    private readonly bicyclemapper: BicycleMapper,
  ) {}

  @Get(':id')
  async getOneBicycle(
    @Param() getBicycleDto: BicycleRequestDto,
  ): Promise<BicycleResponseDto> {
    const id = this.bicyclemapper.fromDto(getBicycleDto);

    try {
      const bicycle = await this.getBicycleUseCase.execute(id);

      return this.bicyclemapper.toDto(bicycle);
    } catch (error) {
      if (error instanceof BicycleNotFoundError) {
        throw new NotFoundException('This bicycle could not be found');
      }
      throw error;
    }
  }
}
