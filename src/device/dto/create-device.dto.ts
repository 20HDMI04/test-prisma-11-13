import { ApiProperty } from '@nestjs/swagger';

export class CreateDeviceDto {
  @ApiProperty()
  ipAddress: string;
  @ApiProperty()
  macAddress: string;
  @ApiProperty()
  memoryGB: number;
  @ApiProperty()
  storageGB: number;
  @ApiProperty()
  nickname?: string;
}
