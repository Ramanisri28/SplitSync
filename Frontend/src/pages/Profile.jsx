
import React, { useState, useEffect } from "react";
import API from "../components/api";
import { jwtDecode } from "jwt-decode";

function Profile() {
    const [user, setUser] = useState({});

    const fetchUser = async () => {
        try {
            const token = localStorage.getItem("token");

            const decoded = jwtDecode(token);

            const res = await API.get("/api/users/getuserbyId", {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });
             console.log("Backend Response:", res.data);

            if (res.data.success) {
                const loggedUser = res.data.data.find((item) => item._id === decoded.id);

                setUser(loggedUser || {});
            }

        } catch (error) {
            console.log(error);
        }
    };

    useEffect(() => {
        fetchUser();
    }, []);

    return (
        <div>
            <h1>My Profile</h1>

            <div>Name: {user.name}</div>
            <div>Email: {user.email}</div>
            <div>Role: {user.role}</div>
        </div>
    );
}

export default Profile;
