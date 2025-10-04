import React, { useEffect, useState } from 'react';

const Category = () => {
    const [Categories, setCategories] = useState([])

    useEffect(()=>{
        fetch('category.json')
        .then(res=> res.json())
        .then(data=> setCategories(data))
    },[])

    return (
        <div>
            
        </div>
    );
};

export default Category;