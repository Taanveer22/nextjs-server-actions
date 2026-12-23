import { ProductCard } from '@/components/product-card';
import { ProductForm } from '@/components/product-form';
import { createProductAction } from '@/lib/actions';
import { getProducts } from '@/lib/products';

export default async function ProductsPage() {
  const products = await getProducts();

  return (
    <div>
      <ProductForm createProductAction={createProductAction}></ProductForm>
      <h1 className="text-2xl font-semibold my-6">Available Products : {products.length}</h1>
      <div className="grid gap-6 grid-cols-1 sm:grid-cols-2">
        {products.map((product) => (
          <ProductCard key={product.id} product={product}></ProductCard>
        ))}
      </div>
    </div>
  );
}
