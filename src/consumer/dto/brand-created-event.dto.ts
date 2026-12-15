import { Type } from 'class-transformer';
import { Equals, ValidateNested } from 'class-validator';
import { BrandCreatedEventDataDto } from './brand-created-event-data.dto';

export class BrandCreatedEventDto {
  @Equals('brand.created')
  type!: 'brand.created';

  @ValidateNested()
  @Type(() => BrandCreatedEventDataDto)
  data!: BrandCreatedEventDataDto;
}
