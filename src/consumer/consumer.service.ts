import { Injectable, Logger } from '@nestjs/common';
import { SqsConsumerEventHandler, SqsMessageHandler } from '@ssut/nestjs-sqs';
import type { Message } from '@aws-sdk/client-sqs';
import { plainToInstance } from 'class-transformer';
import { validate } from 'class-validator';
import { CreateBrandMapper } from 'src/brand/mappers/create-brand.mapper';
import { CreateBrandUseCase } from 'src/brand/usecases/create-brand.usecase';
import { BrandCreatedEventDto } from './dto/brand-created-event.dto';

@Injectable()
export class ConsumerService {
  private readonly logger = new Logger(ConsumerService.name);

  constructor(
    private readonly createBrandUseCase: CreateBrandUseCase,
    private readonly createBrandMapper: CreateBrandMapper,
  ) {}

  @SqsMessageHandler('queue-test', false)
  async handleMessage(message: Message) {
    let raw: unknown;

    try {
      raw = JSON.parse(message.Body ?? '');
    } catch {
      this.logger.warn(`Invalid JSON, dropped: ${message.MessageId}`);
      return;
    }

    const dto = plainToInstance(BrandCreatedEventDto, raw);

    if (dto.type === 'brand.created') {
      const errors = await validate(dto);
      if (errors.length) {
        this.logger.warn(
          `Invalid brand, dropped: ${message.MessageId} ${errors.map((e) => e.property).join(',')}`,
        );
        return;
      }

      const newBrand = dto.data;

      await this.createBrandUseCase.execute(
        this.createBrandMapper.fromDto(newBrand),
      );
    }
  }

  @SqsConsumerEventHandler('queue-test', 'processing_error')
  onError(error: Error, message: Message) {
    this.logger.error(error.message, message.MessageId);
  }
}
