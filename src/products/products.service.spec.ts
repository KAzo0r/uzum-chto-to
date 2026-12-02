import { NotFoundException } from '@nestjs/common';
import { ProductsService } from './products.service';

describe('ProductsService', () => {
  let productsService: ProductsService;

  beforeEach(() => {
    productsService = new ProductsService();
  });

  it('returns all initial products', () => {
    const products = productsService.findAll();
    expect(products.length).toBe(2);
    expect(products[0].id).toBe(1);
  });

  it('filters products by category and search query', () => {
    const byCategory = productsService.findAll('Elektronika');
    expect(byCategory).toHaveLength(1);
    expect(byCategory[0].title).toContain('Samsung');

    const bySearch = productsService.findAll(undefined, 'robot');
    expect(bySearch).toHaveLength(1);
    expect(bySearch[0].id).toBe(2);
  });

  it('returns a single product by id', () => {
    const product = productsService.findOne(1);
    expect(product.id).toBe(1);
    expect(product.title).toBe('Samsung Galaxy A55 5G 8/256GB');
  });

  it('throws NotFoundException when product id does not exist', () => {
    expect(() => productsService.findOne(999)).toThrow(NotFoundException);
  });

  it('creates a new product and assigns incremental id', () => {
    const created = productsService.create({
      title: 'Apple AirPods Pro 2',
      description: 'Active Noise Cancellation, MagSafe',
      price: 3150000,
      category: 'Elektronika',
      stock: 8,
    });

    expect(created.id).toBe(3);
    expect(created.title).toBe('Apple AirPods Pro 2');
    expect(productsService.findAll()).toHaveLength(3);
  });
});
