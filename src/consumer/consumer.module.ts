import { Module } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { ConsumerService } from './consumer.service';
import { SqsModule } from '@ssut/nestjs-sqs';
import { BrandModule } from 'src/brand/brand.module';

@Module({
  imports: [
    SqsModule.registerAsync({
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        consumers: [
          {
            name: 'queue-test',
            queueUrl: config.getOrThrow<string>('SQS_QUEUE_URL'),
            region: config.getOrThrow<string>('AWS_REGION'),
          },
        ],
      }),
    }),
    BrandModule,
  ],
  providers: [ConsumerService],
})
export class ConsumerModule {}
