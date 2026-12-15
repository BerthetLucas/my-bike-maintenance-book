import { Injectable } from '@nestjs/common';
import type { DB } from '../index';
import { InjectDb } from 'src/db/db.provider';
import { brand } from 'src/db/schema';
import { eq, inArray } from 'drizzle-orm';
import { NewBrand } from './models/new-brand.model';
import { DrizzleBrandMapper } from './mappers/drizzle-brand.mapper';
import { CreateBrandMapper } from './mappers/create-brand.mapper';
import { Brand } from 'src/domain/brand/brand.model';

@Injectable()
export class BrandRepository {
  constructor(
    @InjectDb() private readonly db: DB,
    private readonly createBrandMapper: CreateBrandMapper,
    private readonly brandMapper: DrizzleBrandMapper,
  ) {}

  async create(newBrand: NewBrand) {
    const brandToInsert = this.createBrandMapper.fromDomain(newBrand);

    return await this.db
      .insert(brand)
      .values(brandToInsert)
      .onConflictDoNothing({ target: brand.id });
  }

  async getOne(id: string): Promise<Brand> {
    const [row] = await this.db.select().from(brand).where(eq(brand.id, id));

    if (!row) {
      throw new Error('This brand id does not exist');
    }

    const uniqBrand = this.brandMapper.toDomain(row);

    return uniqBrand;
  }

  async getAll() {
    const brands = await this.db.select().from(brand);

    return brands.map((b) => this.brandMapper.toDomain(b));
  }

  async getByIds(ids: string[]) {
    const brands = await this.db
      .select()
      .from(brand)
      .where(inArray(brand.id, ids));

    return brands.map((b) => this.brandMapper.toDomain(b));
  }
}
