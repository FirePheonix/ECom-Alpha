import { faker } from '@faker-js/faker';
import { Product } from '../types';

const categoryList = ['Electronics', 'Fashion', 'Home & Garden', 'Sports', 'Books', 'Beauty', 'Toys', 'Automotive'];

const generateProduct = (id: number): Product => {
  const category = faker.helpers.arrayElement(categoryList);
  const basePrice = faker.number.float({ min: 10, max: 500, fractionDigits: 2 });
  const hasDiscount = faker.datatype.boolean(0.3);
  
  return {
    id: id.toString(),
    name: faker.commerce.productName(),
    price: hasDiscount ? Number((basePrice * 0.8).toFixed(2)) : basePrice,
    originalPrice: hasDiscount ? basePrice : undefined,
    description: faker.commerce.productDescription(),
    image: `https://picsum.photos/400/400?random=${id}`,
    category,
    rating: Number(faker.number.float({ min: 3.5, max: 5, fractionDigits: 1 }).toFixed(1)),
    reviews: faker.number.int({ min: 5, max: 1500 }),
    inStock: faker.datatype.boolean(0.9),
    tags: faker.helpers.arrayElements(['New', 'Sale', 'Popular', 'Limited', 'Premium'], { min: 0, max: 2 })
  };
};

export const products: Product[] = Array.from({ length: 50 }, (_, i) => generateProduct(i + 1));

export const featuredProducts = products.slice(0, 8);
export const categories = [...new Set(products.map(p => p.category))];
