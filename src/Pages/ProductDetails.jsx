import React from 'react';
import { useParams } from 'react-router';
import useProducts from '../hooks/useProducts';

const ProductDetails = () => {
    const { products } = useProducts();
    const params = useParams();
    console.log(params.id);
    const singleProduct = products.find(product => product.id === Number(params.id))
    console.log(singleProduct)

    return (
        <div>
            {
                singleProduct.name
            }


        </div>
    );
};

export default ProductDetails;