import { Injectable } from '@nestjs/common';
import { NewBrand } from 'src/brand/models/new-brand.model';
import { BrandCreatedEventDataDto } from '../dto/brand-created-event-data.dto';

@Injectable()
export class BrandCreatedEventMapper {
  toDomain(data: BrandCreatedEventDataDto): NewBrand {
    return {
      id: data.id,
      name: data.name,
      sparePartOnly: data.sparePartOnly,
      bicycleOnly: data.bicycleOnly,
    };
  }
}
