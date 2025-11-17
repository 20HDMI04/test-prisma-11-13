import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateDeviceDto } from './dto/create-device.dto';
import { UpdateDeviceDto } from './dto/update-device.dto';
import { PrismaClient } from 'src/generated/prisma-client/client';

@Injectable()
export class DeviceService {
  constructor(private readonly prisma: PrismaClient) {}
  create(createDeviceDto: CreateDeviceDto) {
    return this.prisma.device.create({
      data: createDeviceDto,
    });
  }

  findAll() {
    return this.prisma.device.findMany();
  }

  async findOne(id: number) {
    return await this.prisma.device.findUniqueOrThrow({
      where: { id },
    });
  }

  async update(id: number, updateDeviceDto: UpdateDeviceDto) {
    return await this.prisma.device.update({
      where: { id },
      data: updateDeviceDto,
    });
  }

  async remove(id: number) {
    return await this.prisma.device.delete({
      where: { id },
    });
  }
}
