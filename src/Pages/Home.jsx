import React from 'react';
import { Link, useLoaderData } from 'react-router';
import Card from '../Components/Card';
import useProducts from '../hooks/useProducts';

const Home = () => {

    const { products, loading, error } = useProducts();

    const futuredProducts = products.slice(0, 6);
    return (
        <div>
            <div className='flex justify-between items-center p-4 '>
                <h1 className='text-3xl'>Featured Products</h1>
                <Link className='btn btn-success' to='products'>Show All</Link>
            </div>

            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4'>
                {
                    futuredProducts.map(product => <Card key={product.id} product={product}></Card>)
                }


            </div>
        </div>
    );
};

export default Home;