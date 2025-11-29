import React from 'react';
import useProducts from '../hooks/useProducts';
import Card from '../Components/Card';
import { Link } from 'react-router';

const Products = () => {
    const { products } = useProducts();
    return (
        <div>
            <div className='flex justify-between items-center p-4 '>
                <h1 className='text-3xl'>All Products</h1>
                <input type="search" placeholder='Search Product' className='border border-gray-300 shadow-md p-2 rounded-md focus:outline-none' />
            </div>

            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4'>
                {
                    products.map(product => <Card key={product.id} product={product}></Card>)
                }


            </div>
        </div>
    );
};

export default Products;