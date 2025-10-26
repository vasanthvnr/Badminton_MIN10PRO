import React, { useState, useEffect } from "react";
import "admin-lte/dist/css/adminlte.min.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEdit, faTrash, faPlus } from "@fortawesome/free-solid-svg-icons";
import { Modal, Button } from "react-bootstrap"; // Optional: for future modal usage

function AdminUserPage() {
    const [users, setUsers] = useState([]);

    useEffect(() => {
        const fetchUsers = async () => {
            try {
                const response = await fetch("http://localhost:8000/api/users");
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
            const response = await fetch(`http://localhost:8000/api/users/${userId}`, {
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
            <h1 className="text-center m-3">Admin Users Page</h1>

            <div className="card">
                <div className="card-body">
                    <table className="table table-bordered table-hover">
                        <thead className="text-center">
                            <tr>
                                <th>Name</th>
                                <th>Email</th>
                                <th>Password</th>
                                <th>Type</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody className="text-center">
                            {users.map((user) => (
                                <tr key={user.id}>
                                    <td>{user.name}</td>
                                    <td>{user.email}</td>
                                    <td>{user.password}</td>
                                    <td>{user.type}</td>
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

export default AdminUserPage;
