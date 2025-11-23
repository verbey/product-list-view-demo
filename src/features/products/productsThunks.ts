import { createAsyncThunk } from '@reduxjs/toolkit';
import type Product from '../../types/Product';

export const fetchProducts = createAsyncThunk(
    'products/fetchAll',
    async () => {
        const res = await fetch('http://localhost:3000/products');
        if (!res.ok) throw new Error('Network error');
        return (await res.json()) as Product[];
    }
);

export const fetchProductById = createAsyncThunk(
    'products/fetchById',
    async (id: number) => {
        const res = await fetch(`http://localhost:3000/products/${String(id)}`);
        if (!res.ok) throw new Error('Network error');
        return (await res.json()) as Product;
    }
);

export const createProduct = createAsyncThunk(
    'products/create',
    async (product: Product) => {
        const res = await fetch('http://localhost:3000/products', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(product),
        });

        if (!res.ok) throw new Error('Network error');
        return (await res.json()) as Product;
    }
);

export const deleteProduct = createAsyncThunk(
    'products/delete',
    async (id: number) => {
        const res = await fetch(`http://localhost:3000/products/${String(id)}`, {
            method: 'DELETE',
        });
        if (!res.ok) throw new Error('Network error');
        return id;
    }
);