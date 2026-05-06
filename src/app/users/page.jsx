import React from 'react';

const UsersPage = async() => {
    const res =await fetch('http://localhost:4000/users')
    const data = await res.json()
    console.log(data)
    return (
        <div>
            <h1>Total Users : {data.length}</h1>
        </div>
    );
};

export default UsersPage;