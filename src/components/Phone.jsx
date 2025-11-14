import React from 'react';
import { useLoaderData } from 'react-router-dom';

const Phone = () => {
    const phone = useLoaderData();
    console.log(phone);
    return (
        <div>
            <h2>{phone.brand}</h2>
            <img src={phone.image} alt="" />
        </div>
    );
};

export default Phone;