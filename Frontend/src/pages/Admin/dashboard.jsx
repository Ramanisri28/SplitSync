import { useEffect, useState } from "react";
import API from "../../components/api";

function Adashboard() {
    const [userdata, setUserdata]=useState([]);
    useEffect(()=>{
            const getdata =async()=>{
                try{
                    const response= await API.get("/api/users/getusers")
                    console.log(response.data)
                    if (response.data.success) {
                        setUserdata(response.data.data);
                        console.log("Data fetched ");
                    }
                    else {
                        console.log("Failed to fetch");
                    }
                }catch(error){
                    console.error(error.response.data)
                }
            }
            getdata()
    },[])
    return (  
        <div>
            Admin Dashboard
            <table>
                <thead>
                    <th> S.No </th>
                    <th> User ID </th>
                    <th> Name </th>
                    <th> Email </th>
                    <th> Age </th>
                </thead>
                <tbody>
                    {userdata.map((user,index)=>(
                        <tr key={user._id}>
                            <td>{index+1}</td>
                            <td>{user._id}</td>
                            <td>{user.name}</td>
                            <td>{user.email}</td>
                            <td>{user.age}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default Adashboard;