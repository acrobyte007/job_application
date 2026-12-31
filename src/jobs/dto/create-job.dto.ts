import { ApiProperty } from '@nestjs/swagger';
import { IsString, MinLength } from 'class-validator';

export class CreateJobDto {
  @ApiProperty({ example: 'Backend Engineer' })
  @IsString()
  @MinLength(2)
  title: string;

  @ApiProperty({ example: 'Build REST APIs with NestJS and PostgreSQL' })
  @IsString()
  @MinLength(10)
  description: string;
}