import React, { useState, useEffect } from "react";
import "admin-lte/dist/css/adminlte.min.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTrash } from "@fortawesome/free-solid-svg-icons";

function AdminContactPage() {
    const [users, setUsers] = useState([]);

    useEffect(() => {
        const fetchUsers = async () => {
            try {
                const response = await fetch("http://localhost:8000/api/contacts");
                const data = await response.json();
                setUsers(data);
            } catch (err) {
                console.error("Error fetching users:", err);
            }
        };
        fetchUsers();
    }, []);

    const handleDeleteUser = async (userId) => {
        try {
            const response = await fetch(`http://localhost:8000/api/contacts/${userId}`, {
                method: "DELETE",
            });
            if (response.ok) {
                setUsers(users.filter((user) => user.id !== userId));
            } else {
                console.error("Error deleting user");
            }
        } catch (err) {
            console.error("Error:", err);
        }
    };

    return (
        <div className="admin-course-page">
            <h1 className="text-center m-3">Admin Contact Page</h1>

            <div className="card">
                <div className="card-body">
                    <table className="table table-bordered table-hover">
                        <thead className="text-center">
                            <tr>
                                <th>Name</th>
                                <th>Mobile Number</th>
                                <th>message</th>
                                <th>program</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody className="text-center">
                            {users.map((user) => (
                                <tr key={user.id}>
                                    <td>{user.name}</td>
                                    <td>{user.mobileNumber}</td>
                                    <td>{user.message}</td>
                                    <td>{user.program}</td>
                                    <td>
                                        <button
                                            className="btn btn-danger me-2"
                                            onClick={() => handleDeleteUser(user._id)}
                                        >
                                            <FontAwesomeIcon icon={faTrash} />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}

export default AdminContactPage;
