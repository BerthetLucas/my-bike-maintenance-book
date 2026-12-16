import { IsUUID } from 'class-validator';

export class BrandDeletedEventDataDto {
  @IsUUID()
  id!: string;
}
