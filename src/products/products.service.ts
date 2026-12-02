import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateProductDto } from './dto/create-product.dto';

export interface Product {
  id: number;
  title: string;
  description: string;
  price: number;
  category: string;
  stock: number;
  imageUrl?: string;
  createdAt: string;
}

@Injectable()
export class ProductsService {
  private products: Product[] = [
    {
      id: 1,
      title: 'Samsung Galaxy A55 5G 8/256GB',
      description: 'Super AMOLED 120Hz ekran, 50MP kamera, 5000 mAh batareya',
      price: 4690000,
      category: 'Elektronika',
      stock: 24,
      imageUrl: 'https://images.uzum.uz/galaxy-a55.jpg',
      createdAt: '2026-12-01T10:00:00.000Z',
    },
    {
      id: 2,
      title: 'Xiaomi Robot Vacuum S10',
      description: 'Aqlli robot changyutgich, nam va quruq tozalash',
      price: 2890000,
      category: 'Maishiy texnika',
      stock: 12,
      imageUrl: 'https://images.uzum.uz/xiaomi-s10.jpg',
      createdAt: '2026-12-01T11:30:00.000Z',
    },
  ];
  private nextId = 3;

  findAll(category?: string, search?: string): Product[] {
    return this.products.filter((product) => {
      const matchesCategory = category
        ? product.category.toLowerCase() === category.toLowerCase()
        : true;
      const matchesSearch = search
        ? product.title.toLowerCase().includes(search.toLowerCase()) ||
          product.description.toLowerCase().includes(search.toLowerCase())
        : true;
      return matchesCategory && matchesSearch;
    });
  }

  findOne(id: number): Product {
    const product = this.products.find((p) => p.id === id);
    if (!product) {
      throw new NotFoundException(`ID ${id} bo‘yicha mahsulot topilmadi`);
    }
    return product;
  }

  create(dto: CreateProductDto): Product {
    const newProduct: Product = {
      id: this.nextId++,
      title: dto.title,
      description: dto.description,
      price: dto.price,
      category: dto.category,
      stock: dto.stock,
      imageUrl: dto.imageUrl,
      createdAt: new Date().toISOString(),
    };
    this.products.push(newProduct);
    return newProduct;
  }
}
