import React, { useEffect, useState } from 'react';

const Category = () => {
    const [Categories, setCategories] = useState([])

    useEffect(() => {
        fetch('Category.json')
            .then(res => res.json())
            .then(data => setCategories(data))
    }, [])

    return (
        <div className='w-[80%] mx-auto'>
            <h1 className='text-2xl text-center font-thin m-5'>Total Category: {Categories.length}</h1>
            <div className='grid grid-cols-3 '>
                {
                Categories.map(category => (
                    <div className="card w-96 bg-gray-300 m-5 text-black card-md shadow-sm ">
                        <div className="card-body">
                            <h2 className="card-title">{category.name}</h2>
                            <p>{category.description}</p>
                            <div className="justify-end card-actions">
                                <button className="btn btn-primary">Buy Now</button>
                            </div>
                        </div>
                    </div>
                ))
            }
            </div>
        </div>
    );
};

export default Category;