import products from '@/data/products.json';

// get opreation
export const getProducts = () => {
  return products;
};

// post opreation
export const postProduct = (newProduct) => {
  newProduct.id = products.length + 1;
  products.push(newProduct);
  return { ok: true, success: 'product created successfully' };
};
