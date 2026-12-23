'use server';

import { postProduct } from '@/lib/products';
import { postTask } from '@/lib/tasks';
import { revalidatePath } from 'next/cache';

// ===================== task action
export const createTaskAction = async (formData) => {
  const title = formData.get('title');
  const description = formData.get('description');
  const priority = formData.get('priority');
  const status = formData.get('status');

  const newTask = {
    title,
    description,
    priority,
    status,
  };
  console.log('task', newTask);

  const res = await postTask(newTask);
  if (res.ok) {
    revalidatePath('/tasks');
  }
  return res;

  // const newTask2 = Object.fromEntries(formData.entries());
  // console.log("task2", newTask2);
};

//===================== product action
export const createProductAction = async (formData) => {
  const title = formData.get('title');
  const description = formData.get('description');
  const category = formData.get('category');
  const stock = formData.get('stock');

  const newProduct = {
    title,
    description,
    category,
    stock,
  };
  console.log('new product', newProduct);

  const res = await postProduct(newProduct);
  if (res.ok) {
    revalidatePath('/products');
  }
  return res;
};
