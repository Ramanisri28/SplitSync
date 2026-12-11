
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import API from "../components/api";

function Groups() {

    const navigate = useNavigate();

    const [groups, setGroups] = useState([]);
    const [showForm, setShowForm] = useState(false);

    const [groupData, setGroupData] = useState({
        name: "",
        description: ""
    });

    const [loading, setLoading] = useState(false);

    // Fetch My Groups
    const fetchGroups = async () => {
        try {
            const token = localStorage.getItem("token");

            const response = await API.get("/api/groups/mygroups", {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

            if (response.data.success) {
                setGroups(response.data.data);
            }

        } catch (error) {
            console.log(error);
        }
    };

    useEffect(() => {
        fetchGroups();
    }, []);

    // Handle Input
    const handleChange = (e) => {
        setGroupData({
            ...groupData,
            [e.target.name]: e.target.value
        });
    };

    // Create Group
    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            setLoading(true);

            const token = localStorage.getItem("token");

            const response = await API.post(
                "/api/groups/create",
                groupData,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            if (response.data.success) {
                alert("Group created successfully!");

                setGroupData({
                    name: "",
                    description: ""
                });

                setShowForm(false);
                fetchGroups();
            }

        } catch (error) {
            console.log(error);
            alert(error.response?.data?.message || "Unable to create group");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-slate-50 p-6">

            <div className="max-w-6xl mx-auto">

                {/* Heading */}
                <div className="flex justify-between items-center mb-8">

                    <div>
                        <h1 className="text-3xl font-bold text-indigo-600">
                            My Groups
                        </h1>

                        <p className="text-slate-500 text-sm mt-2">
                            Manage your groups and shared expenses.
                        </p>
                    </div>

                    <button
                        onClick={() => setShowForm(!showForm)}
                        className="bg-indigo-600 text-white px-5 py-3 rounded-lg font-semibold hover:bg-indigo-700 transition duration-200"
                    >
                        {showForm ? "Cancel" : "+ Create Group"}
                    </button>

                </div>

                {/* Create Group Form */}
                {showForm && (
                    <div className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-md mb-8">

                        <h2 className="text-2xl font-semibold text-slate-800 mb-6">
                            Create New Group
                        </h2>

                        <form onSubmit={handleSubmit}>

                            <div className="mb-5">
                                <label className="block text-sm font-medium text-slate-700 mb-2">
                                    Group Name
                                </label>

                                <input
                                    type="text"
                                    name="name"
                                    value={groupData.name}
                                    onChange={handleChange}
                                    placeholder="Enter group name"
                                    className="w-full border border-slate-300 p-3 rounded-lg text-sm outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                                    required
                                />
                            </div>

                            <div className="mb-6">
                                <label className="block text-sm font-medium text-slate-700 mb-2">
                                    Description
                                </label>

                                <textarea
                                    name="description"
                                    value={groupData.description}
                                    onChange={handleChange}
                                    placeholder="Enter group description"
                                    className="w-full border border-slate-300 p-3 rounded-lg text-sm outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                                    rows="3"
                                />
                            </div>

                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full bg-indigo-600 text-white p-3 rounded-lg font-semibold hover:bg-indigo-700 transition duration-200 disabled:opacity-60"
                            >
                                {loading ? "Creating..." : "Create Group"}
                            </button>

                        </form>

                    </div>
                )}

                {/* Groups List */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

                    {groups.map((group) => (

                        <div
                            key={group._id}
                            onClick={() => navigate(`/groups/${group._id}`)}
                            className="bg-white p-6 rounded-2xl shadow-lg cursor-pointer hover:shadow-xl transition duration-200"
                        >

                            <h2 className="text-xl font-semibold text-slate-800 mb-2">
                                {group.name}
                            </h2>

                            <p className="text-sm text-slate-500 mb-5">
                                {group.description || "No description"}
                            </p>

                            <div className="flex justify-between items-center border-t border-slate-100 pt-4">

                                <p className="text-sm text-slate-500">
                                    {group.members.length} {group.members.length === 1 ? "Member" : "Members"}
                                </p>

                                <p className="text-xs text-indigo-600 font-medium">
                                    {group.createdBy.name}
                                </p>

                            </div>

                        </div>

                    ))}

                </div>

                {/* Empty State */}
                {groups.length === 0 && (
                    <div className="bg-white p-8 rounded-2xl shadow-lg text-center">

                        <h2 className="text-xl font-semibold text-slate-800 mb-2">
                            No Groups Yet
                        </h2>

                        <p className="text-sm text-slate-500">
                            Create your first group to start sharing expenses.
                        </p>

                    </div>
                )}

            </div>

        </div>
    );
}

export default Groups;
