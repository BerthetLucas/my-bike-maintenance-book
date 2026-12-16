import { Injectable } from '@nestjs/common';
import type { DB } from '../index';
import { InjectDb } from 'src/db/db.provider';
import { brand as brandTable } from 'src/db/schema';
import { eq, inArray } from 'drizzle-orm';
import { NewBrand } from './models/new-brand.model';
import { DrizzleBrandMapper } from './mappers/drizzle-brand.mapper';
import { CreateBrandMapper } from './mappers/create-brand.mapper';
import { Brand } from 'src/domain/brand/brand.model';
import { BrandNotFoundError } from 'src/domain/brand/brand-not-found.error';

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
      .insert(brandTable)
      .values(brandToInsert)
      .onConflictDoNothing({ target: brandTable.id });
  }

  async getOne(id: string): Promise<Brand> {
    const [row] = await this.db
      .select()
      .from(brandTable)
      .where(eq(brandTable.id, id));

    if (!row) {
      throw new Error('This brand id does not exist');
    }

    const uniqBrand = this.brandMapper.toDomain(row);

    return uniqBrand;
  }

  async getAll() {
    const brands = await this.db.select().from(brandTable);

    return brands.map((b) => this.brandMapper.toDomain(b));
  }

  async getByIds(ids: string[]) {
    const brands = await this.db
      .select()
      .from(brandTable)
      .where(inArray(brandTable.id, ids));

    return brands.map((b) => this.brandMapper.toDomain(b));
  }

  async delete(id: string) {
    const brand = await this.db.query.brand.findFirst({
      where: { id },
    });

    if (!brand) {
      throw new BrandNotFoundError('this brand does not exist');
    }

    await this.db.delete(brandTable).where(eq(brandTable.id, id)).execute();
  }
}
