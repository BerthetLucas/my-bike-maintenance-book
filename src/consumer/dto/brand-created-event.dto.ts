import { Type } from 'class-transformer';
import { Equals, ValidateNested } from 'class-validator';
import { CreateNewBrandRequestDto } from 'src/brand/dto/create-new-brand-request.dto';

export class BrandCreatedEventDto {
  @Equals('brand.created')
  type!: 'brand.created';

  @ValidateNested()
  @Type(() => CreateNewBrandRequestDto)
  data!: CreateNewBrandRequestDto;
}
