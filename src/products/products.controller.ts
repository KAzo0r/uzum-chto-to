import {
  Body,
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiOperation,
  ApiQuery,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { CreateProductDto } from './dto/create-product.dto';
import { ProductsService } from './products.service';

@ApiTags('Products')
@Controller('products')
export class ProductsController {
  constructor(private readonly productsService: ProductsService) {}

  @Get()
  @ApiOperation({ summary: 'Barcha mahsulotlarni olish (Get Products)' })
  @ApiQuery({ name: 'category', required: false, description: 'Kategoriya bo‘yicha filter' })
  @ApiQuery({ name: 'search', required: false, description: 'Nomi yoki tavsifi bo‘yicha qidirish' })
  @ApiResponse({ status: 200, description: 'Mahsulotlar ro‘yxati' })
  findAll(
    @Query('category') category?: string,
    @Query('search') search?: string,
  ) {
    return this.productsService.findAll(category, search);
  }

  @Get(':id')
  @ApiOperation({ summary: 'ID bo‘yicha mahsulotni olish (Get Product By ID)' })
  @ApiResponse({ status: 200, description: 'Mahsulot ma‘lumotlari' })
  @ApiResponse({ status: 404, description: 'Mahsulot topilmadi' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.productsService.findOne(id);
  }

  @Post()
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Yangi mahsulot qo‘shish (Post Products)' })
  @ApiResponse({ status: 201, description: 'Mahsulot muvaffaqiyatli qo‘shildi' })
  @ApiResponse({ status: 401, description: 'Avtorizatsiya talab qilinadi' })
  create(@Body() dto: CreateProductDto) {
    return this.productsService.create(dto);
  }
}
