
import { useState, useEffect } from "react";
import API from "../components/api";

function Dashboard() {

    const [userdata, setUserdata] = useState(null);

    useEffect(() => {
        async function fetchUser() {
            try {
                const token = localStorage.getItem("token");

                const response = await API.get("/api/users/getuserbyId", {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                });

                setUserdata(response.data.data);

                console.log(response.data.data);

            } catch(error) {
                console.log(error.response?.data || error.message);
            }
        }

        fetchUser();

    }, []);

    return (
        <>
            <h1>User Dashboard</h1>

            {userdata ? (
                <div>
                    <h2>Welcome, {userdata.name}</h2>
                    <p>Email: {userdata.email}</p>
                    <p>Role: {userdata.role}</p>
                </div>
            ) : (
                <p>Loading user details...</p>
            )}
        </>
    );
}

export default Dashboard;
