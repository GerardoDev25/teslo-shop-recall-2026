import { ApiProperty } from '@nestjs/swagger';
import {
  IsArray,
  IsIn,
  IsInt,
  IsNumber,
  IsOptional,
  IsPositive,
  IsString,
  MinLength,
} from 'class-validator';

export class CreateProductDto {
  @ApiProperty({ description: 'Product title', nullable: false, minLength: 1 })
  @IsString()
  @MinLength(1)
  title: string;

  @ApiProperty()
  @IsNumber()
  @IsOptional()
  @IsPositive()
  price?: number;

  @ApiProperty()
  @IsString()
  @IsOptional()
  description?: string;

  @ApiProperty()
  @IsString()
  @IsOptional()
  slug?: string;

  @ApiProperty()
  @IsInt()
  @IsOptional()
  @IsPositive()
  stock?: number;

  @IsString({ each: true })
  @IsArray()
  sizes: string[];

  @ApiProperty()
  @IsString({ each: true })
  @IsOptional()
  @IsArray()
  tags?: string[];

  @IsString({ each: true })
  @ApiProperty()
  @IsArray()
  @IsOptional()
  // @ApiProperty()
  images?: string[];

  @IsString()
  @IsIn(['men', 'women', 'unisex', 'kid'])
  gender: string;
}
