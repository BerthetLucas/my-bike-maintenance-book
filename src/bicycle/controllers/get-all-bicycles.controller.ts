import { Controller, Get, NotFoundException } from '@nestjs/common';
import { GetAllBicyclesUseCase } from '../usecases/get-all-bicycles.usecase';
import { BicycleListItemResponseDto } from '../dto/bicycle-list-item-response.dto';
import { BicycleListItemMapper } from '../mappers/bicycle-list-item.mapper';
import { BicycleNotFoundError } from 'src/domain/bicycle/errors/bicycle-not-found.error';

@Controller('bicycles')
export class GetAllBicycleController {
  constructor(
    private readonly getAllBicyclesUseCase: GetAllBicyclesUseCase,
    private readonly bicycleMapper: BicycleListItemMapper,
  ) {}

  @Get()
  async getAllBicycles(): Promise<BicycleListItemResponseDto[]> {
    try {
      const bicycles = await this.getAllBicyclesUseCase.execute();

      return bicycles.map((bicycle) => this.bicycleMapper.toDto(bicycle));
    } catch (error) {
      if (error instanceof BicycleNotFoundError) {
        throw new NotFoundException('We could not find these bicycles');
      }
      throw error;
    }
  }
}
