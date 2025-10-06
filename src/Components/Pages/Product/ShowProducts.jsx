import React, { useEffect, useState } from 'react';
import { NavLink } from 'react-router';

const ShowProducts = () => {
    const [products, setProducts] = useState([]);
    useEffect(() => {
        fetch('Books.json')
            .then(res => res.json())
            .then(data => setProducts(data))
    }, [])
    return (
        <div className='bg-amber-50'>
            <div className='w-[80%] mx-auto '>
                <h1 className='text-2xl text-center font-thin m-5'>Total Books: {products.length}</h1>
                <div className='grid grid-cols-3 '>
                    {
                        products.map(product => (
                            <div className="card bg-base-100 w-96 shadow-sm m-5">
                                <div className="card-body">
                                    <h2 className="card-title">{product.title}</h2>
                                    <p>{product.author}</p>
                                </div>
                                <figure>
                                    <img
                                        src={product.image} />
                                </figure>
                            </div>
                        ))
                    }
                </div>
                <div className='my-15 flex justify-end'>
                    <NavLink to='/product'><button className="btn btn-outline btn-primary ">Go to Product Page</button></NavLink>
                </div>
            </div>
        </div>
    );
};

export default ShowProducts;