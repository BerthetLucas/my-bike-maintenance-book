import { Injectable } from '@nestjs/common';
import { BrandRepository } from '../brand.respository';

@Injectable()
export class DeleteBrandUseCase {
  constructor(private readonly repository: BrandRepository) {}
  async execute(id: string): Promise<void> {
    await this.repository.delete(id);
  }
}
