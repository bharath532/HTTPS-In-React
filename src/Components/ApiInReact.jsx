import React, { useState, useEffect } from "react";

import "./Api.css";


function ReactApi() {

    const [users, setUsers] = useState([]);
    const [newusers, setNewUsers] = useState("");
    const [newemail, setNewEmail] = useState("");
    const [newphone, setNewPhone] = useState("");
    const [newwebsite, setNewWebsite] = useState("");

    // Get data from API using fetch and set it to state
    useEffect(() => {
        fetch("https://jsonplaceholder.typicode.com/users")
            .then((res) => res.json())
            .then((data) => setUsers(data))
            .catch((err) => console.log(err))
    }, [])

    // adding a new user to the list
    function AddUser() {
        const name=newname.trim();
        const email=newemail.trim();
        const phone=newphone.trim();
        const website=newwebsite.trim();

        if(name && email && phone && website){
            
        }
    }

    return (
        <>
            <div className="body">
                <table className="table">
                    <thead>
                        <tr>
                        <th>Id</th>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Phone</th>
                        <th>Website</th>
                        <th>Action</th>
                        </tr>
                    </thead>

                    <tbody>

                        {users.map(user => 
                            <tr key={user.id}>
                                <td >{user.id}</td>
                                <td contentEditable >{user.name}</td>
                                <td contentEditable >{user.email}</td>
                                <td contentEditable >{user.phone}</td>
                                <td contentEditable >{user.website}</td>
                                <td className="action-buttons">
                                    <button className="btn btn-primary ">Edit</button>
                                    <button className="btn btn-danger">Delete</button>
                                </td>
                            </tr>
                        )}
                        {/* Add new user form */}
                        <tr>
                            <td></td>

                            <td><input type="text" placeholder="Name" value={newusers} onChange={(e) => setNewUsers(e.target.value)} /></td>

                            <td><input type="text" placeholder="Email" value={newemail} onChange={(e) => setNewEmail(e.target.value)} /></td>

                            <td><input type="number" placeholder="Phone" value={newphone} onChange={(e) => setNewPhone(e.target.value)} /></td>

                            <td><input type="text" placeholder="Website" value={newwebsite} onChange={(e) => setNewWebsite(e.target.value)} /></td>

                            <td><button className="btn btn-success" onClick={AddUser}>Add new User</button></td>

                        </tr>

                    </tbody>

                </table>
            </div>
        </>
    );
}


export default ReactApi;