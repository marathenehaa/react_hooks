import React, { useEffect, useState } from 'react'

const UseEffectLoadingComments = () => {
const [users, setUsers] = useState([

]);
const [loading, setLoading] = useState(true);
useEffect(()=>{
    fetch("https://jsonplaceholder.typicode.com/comments")
    .then(response => {
        if(!response.ok){
            throw new Error("Failed to Fetch Comments");
        }
        return response.json();
    })
    .then(data =>{
        setUsers(data);
        setLoading(false);
    })
    .catch(error => {
        console.log(error);
        setLoading(false);
    })
}, []);
return (
    <div>
        <div className="container">
        <h1>Fetch Api Data</h1>
        {loading ? (
            <h5>Loading Comments</h5>
        ) : (
            <table className='table table-bordered border border-2 border-dark'>
                <thead>
                    <tr>
                        <th>Post ID</th>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Comments</th>
                    </tr>
                </thead>
                <tbody>
                    {users.map(user=>(
                        <tr key={user.postId}>
                            <td>{user.postId}</td>
                            <td>{user.id}</td>
                            <td>{user.name}</td>
                            <td>{user.email}</td>
                            <td>{user.body}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        )}
        </div>
    </div>
  )
}

export default UseEffectLoadingComments