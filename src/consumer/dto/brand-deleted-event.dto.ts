import { Equals, ValidateNested } from 'class-validator';
import { BrandDeletedEventDataDto } from './brand-deleted-event-data.dto';
import { Type } from 'class-transformer';

export class BrandDeletedEventDto {
  @Equals('brand.deleted')
  type!: 'brand.deleted';

  @ValidateNested()
  @Type(() => BrandDeletedEventDataDto)
  data!: BrandDeletedEventDataDto;
}
