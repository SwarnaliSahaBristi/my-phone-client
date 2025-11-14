import React from 'react';
import { Link, useLoaderData } from 'react-router-dom';

const Phones = () => {
    const phones = useLoaderData();
    const handleAddUser = (e)=>{
        e.preventDefault();
        const name = e.target.name.value;
        const email = e.target.email.value;
        console.log(name,email)
    }
    return (
        <div>
            <h2>All Phones Here: {phones.length}</h2>
            <div>
                <h2>Add user</h2>
            <form onSubmit={handleAddUser}>
                <input name='name' type="text" />
                <br />
                <input name='email' type="email" />
                <br />
            </form>
            <button>Add User</button>
            </div>
            {
                phones.map(phone => <li key={phone.id}><Link to={`/phone/${phone.id}`}>{phone.brand}</Link></li>)
            }
        </div>
    );
};

export default Phones;