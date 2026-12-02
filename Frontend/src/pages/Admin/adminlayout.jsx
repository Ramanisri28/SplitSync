import { Link, Outlet } from "react-router-dom";
function Admin() {
    return ( 
        <>
        <div>Admin</div>
        <nav>
            <Link to={"/admin/dashboard"}>Dashboard</Link>
            <Link to={"/admin/userdetails"}> User Details</Link>
            <Link to={"/admin/settings"}> Settings</Link>

        </nav>
        <Outlet/>
        </>
     );
}

export default Admin;