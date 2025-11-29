import React from 'react';
import { Link } from 'react-router';

const Card = ({ product }) => {
    const { name, image, price, category, id } = product;
    // console.log(product)
    return (
        <div className="card bg-base-100 shadow-sm border hover:scale-105 transition ease-in-out">
            <figure className='h-48 overflow-hidden'>
                <img
                    className='w-full object-cover'
                    src={image}
                    alt={name} />
            </figure>
            <div className="card-body">
                <h2 className="card-title">{name}</h2>
                <p>Category:{category}</p>
                <p>Price: ${price}</p>
                <div className="card-actions justify-end">
                    <Link to={`productdetails/${id}`} className="btn btn-primary">View Details</Link>
                </div>
            </div>
        </div>
    );
};

export default Card;