import { Type } from 'class-transformer';
import { IsIn, ValidateNested } from 'class-validator';
import { BrandCreatedEventDataDto } from './brand-created-event-data.dto';

export class BrandCreatedEventDto {
  @IsIn(['brand.created', 'brand.deleted'])
  type!: 'brand.created' | 'brand.deleted';

  @ValidateNested()
  @Type(() => BrandCreatedEventDataDto)
  data!: BrandCreatedEventDataDto;
}
