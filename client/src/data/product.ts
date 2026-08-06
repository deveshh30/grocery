export interface Product {
  id: number;
  name: string;
  image: string;
  price: number;
  oldPrice: number;
  unit: string;
  rating: number;
  reviews: number;
  discount: number;
}

export const products: Product[] = [
  {
    id: 1,
    name: "Butter Croissant",
    image:
      "https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=600&auto=format&fit=crop",
    price: 45,
    oldPrice: 50,
    unit: "100g",
    rating: 4.5,
    reviews: 12,
    discount: 10,
  },
  {
    id: 2,
    name: "Organic Quinoa",
    image:
      "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=600&auto=format&fit=crop",
    price: 420,
    oldPrice: 450,
    unit: "500g",
    rating: 4.5,
    reviews: 12,
    discount: 7,
  },
  {
    id: 3,
    name: "Brown Bread",
    image:
      "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=600&auto=format&fit=crop",
    price: 35,
    oldPrice: 40,
    unit: "400g",
    rating: 4.5,
    reviews: 12,
    discount: 13,
  },
  {
    id: 4,
    name: "Barley",
    image:
      "https://images.unsplash.com/photo-1515543904379-3d757afe72e4?w=600&auto=format&fit=crop",
    price: 140,
    oldPrice: 150,
    unit: "1kg",
    rating: 4.5,
    reviews: 12,
    discount: 7,
  },
  {
    id: 5,
    name: "Knorr Cup Soup",
    image:
      "https://images.unsplash.com/photo-1547592180-85f173990554?w=600&auto=format&fit=crop",
    price: 30,
    oldPrice: 35,
    unit: "70g",
    rating: 4.5,
    reviews: 12,
    discount: 14,
  },
  {
    id: 6,
    name: "Maggi Noodles",
    image:
      "https://images.unsplash.com/photo-1617093727343-374698b1b08d?w=600&auto=format&fit=crop",
    price: 80,
    oldPrice: 88,
    unit: "280g",
    rating: 4.5,
    reviews: 12,
    discount: 9,
  },
  {
    id: 7,
    name: "Sprite",
    image:
      "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?w=600&auto=format&fit=crop",
    price: 95,
    oldPrice: 120,
    unit: "1.5L",
    rating: 4.5,
    reviews: 12,
    discount: 20,
  },
  {
    id: 8,
    name: "Carrot",
    image:
      "https://images.unsplash.com/photo-1447175008436-170170753d52?w=600&auto=format&fit=crop",
    price: 55,
    oldPrice: 62,
    unit: "500g",
    rating: 4.5,
    reviews: 12,
    discount: 12,
  },
  {
    id: 9,
    name: "Coca-Cola",
    image:
      "https://images.unsplash.com/photo-1629203851122-3726ecdf080e?w=600&auto=format&fit=crop",
    price: 75,
    oldPrice: 80,
    unit: "1.5L",
    rating: 4.5,
    reviews: 12,
    discount: 6,
  },
  {
    id: 10,
    name: "Brown Rice",
    image:
      "https://images.unsplash.com/photo-1516684732162-798a0062be99?w=600&auto=format&fit=crop",
    price: 155,
    oldPrice: 170,
    unit: "1kg",
    rating: 4.5,
    reviews: 12,
    discount: 8,
  },
];