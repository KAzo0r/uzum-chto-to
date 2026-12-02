import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsInt,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  IsUrl,
  Min,
} from 'class-validator';

export class CreateProductDto {
  @ApiProperty({ example: 'Apple iPhone 15 Pro 256GB', description: 'Mahsulot nomi' })
  @IsString()
  @IsNotEmpty()
  title: string;

  @ApiProperty({
    example: 'Titanium korpus, A17 Pro chip, 256GB xotira',
    description: 'Mahsulot tavsifi',
  })
  @IsString()
  @IsNotEmpty()
  description: string;

  @ApiProperty({ example: 14500000, description: 'Narxi (so‘mda)' })
  @IsNumber()
  @Min(0)
  price: number;

  @ApiProperty({ example: 'Elektronika', description: 'Kategoriya' })
  @IsString()
  @IsNotEmpty()
  category: string;

  @ApiProperty({ example: 15, description: 'Ombordagi soni' })
  @IsInt()
  @Min(0)
  stock: number;

  @ApiPropertyOptional({
    example: 'https://images.uzum.uz/iphone15pro.jpg',
    description: 'Rasm URL manzili',
  })
  @IsOptional()
  @IsUrl()
  imageUrl?: string;
}
