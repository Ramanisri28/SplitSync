
import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import API from "../components/api";
import { jwtDecode } from "jwt-decode";

function GroupDetails() {

    const { groupId } = useParams();

    const [group, setGroup] = useState(null);
    const [email, setEmail] = useState("");
    const [showForm, setShowForm] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const token = localStorage.getItem("token");
    const decoded = token ? jwtDecode(token) : null;

    // Fetch Group Details
    const fetchGroup = async () => {
        try {
            const response = await API.get(`/api/groups/${groupId}`, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

            if (response.data.success) {
                setGroup(response.data.data);
            }

        } catch (error) {
            console.log(error);
            setError(error.response?.data?.message || "Unable to fetch group details");
        }
    };

    useEffect(() => {
        fetchGroup();
    }, [groupId]);

    // Add Member
    const handleAddMember = async (e) => {
        e.preventDefault();

        try {
            setLoading(true);

            const response = await API.post(
                `/api/groups/${groupId}/addmember`,
                { email },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            if (response.data.success) {
                alert("Member added successfully!");
                setEmail("");
                setShowForm(false);
                fetchGroup();
            }

        } catch (error) {
            alert(error.response?.data?.message || "Unable to add member");
        } finally {
            setLoading(false);
        }
    };

    if (error) {
        return (
            <div className="min-h-screen bg-slate-50 p-6">
                <p className="text-red-600">{error}</p>
            </div>
        );
    }

    if (!group) {
        return (
            <div className="min-h-screen bg-slate-50 p-6">
                <p className="text-slate-500">Loading group details...</p>
            </div>
        );
    }

    const isCreator = group.createdBy._id === decoded?.id;

    return (
        <div className="min-h-screen bg-slate-50 p-6">

            <div className="max-w-6xl mx-auto">

                {/* Group Heading */}
                <div className="flex justify-between items-center mb-8">

                    <div>
                        <h1 className="text-3xl font-bold text-indigo-600">
                            {group.name}
                        </h1>

                        <p className="text-sm text-slate-500 mt-2">
                            {group.description || "No description available"}
                        </p>
                    </div>

                    {isCreator && (
                        <button
                            onClick={() => setShowForm(!showForm)}
                            className="bg-indigo-600 text-white px-5 py-3 rounded-lg font-semibold hover:bg-indigo-700 transition"
                        >
                            {showForm ? "Cancel" : "+ Add Member"}
                        </button>
                    )}

                </div>

                {/* Add Member Form */}
                {showForm && (
                    <div className="bg-white p-6 rounded-2xl shadow-lg max-w-md mb-8">

                        <h2 className="text-xl font-semibold text-slate-800 mb-5">
                            Add New Member
                        </h2>

                        <form onSubmit={handleAddMember}>

                            <label className="block text-sm font-medium text-slate-700 mb-2">
                                Member Email
                            </label>

                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="Enter registered email"
                                className="w-full border border-slate-300 p-3 rounded-lg text-sm outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 mb-5"
                                required
                            />

                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full bg-indigo-600 text-white p-3 rounded-lg font-semibold hover:bg-indigo-700 transition disabled:opacity-60"
                            >
                                {loading ? "Adding..." : "Add Member"}
                            </button>

                        </form>

                    </div>
                )}

                {/* Group Information */}
                <div className="bg-white p-6 rounded-2xl shadow-lg mb-8">

                    <h2 className="text-xl font-semibold text-slate-800 mb-5">
                        Group Information
                    </h2>

                    <p className="text-sm text-slate-500 mb-3">
                        <span className="font-medium text-slate-700">Created By:</span>{" "}
                        {group.createdBy.name}
                    </p>

                    <p className="text-sm text-slate-500">
                        <span className="font-medium text-slate-700">Total Members:</span>{" "}
                        {group.members.length}
                    </p>

                </div>

                {/* Members List */}
                <div className="bg-white p-6 rounded-2xl shadow-lg">

                    <h2 className="text-xl font-semibold text-slate-800 mb-5">
                        Group Members
                    </h2>

                    <div className="space-y-4">

                        {group.members.map((member) => (

                            <div
                                key={member._id}
                                className="flex justify-between items-center border-b border-slate-100 pb-4 last:border-0"
                            >

                                <div>
                                    <p className="font-medium text-slate-800">
                                        {member.name}
                                    </p>

                                    <p className="text-sm text-slate-500">
                                        {member.email}
                                    </p>
                                </div>

                                {member._id === group.createdBy._id && (
                                    <span className="text-xs bg-indigo-100 text-indigo-600 px-3 py-1 rounded-full font-medium">
                                        Creator
                                    </span>
                                )}

                            </div>

                        ))}

                    </div>

                </div>

            </div>

        </div>
    );
}

export default GroupDetails;
