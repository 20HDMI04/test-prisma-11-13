import { Module } from '@nestjs/common';
import { DeviceService } from './device.service';
import { DeviceController } from './device.controller';
import { PrismaClient } from 'src/generated/prisma-client/client';

@Module({
  controllers: [DeviceController],
  providers: [DeviceService, PrismaClient],
})
export class DeviceModule {}
