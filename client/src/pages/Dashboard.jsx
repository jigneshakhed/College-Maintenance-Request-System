import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../utils/api'; // Use custom api instance
import ComplaintForm from '../components/ComplaintForm';
import { RefreshCw } from 'lucide-react';

import AnalyticsChart from '../components/AnalyticsChart';

const Dashboard = () => {
    const { user } = useAuth();
    const [complaints, setComplaints] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const fetchComplaints = async () => {
        setLoading(true);
        try {
            const { data } = await api.get('/complaints');
            setComplaints(data);
            setError('');
        } catch (err) {
            setError('Failed to fetch complaints');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchComplaints();
    }, []);

    const handleComplaintAdded = (newComplaint) => {
        setComplaints([newComplaint, ...complaints]);
    };

    const handleStatusUpdate = async (id, newStatus) => {
        try {
            const { data } = await api.put(`/complaints/${id}/status`, { status: newStatus });
            setComplaints(complaints.map(c => c._id === id ? data : c));
        } catch (error) {
            console.error("Failed to update status", error);
            alert("Failed to update status");
        }
    };

    return (
        <div className="container mx-auto">
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-3xl font-bold text-gray-800">
                    {user?.role === 'admin' ? 'Admin Dashboard' : 'My Dashboard'}
                </h2>
                <button
                    onClick={fetchComplaints}
                    className="flex items-center text-blue-600 hover:text-blue-800"
                >
                    <RefreshCw className={`w-5 h-5 mr-1 ${loading ? 'animate-spin' : ''}`} />
                    Refresh
                </button>
            </div>

            {error && <div className="bg-red-100 text-red-700 p-3 rounded mb-4">{error}</div>}

            {user?.role === 'admin' && !loading && complaints.length > 0 && (
                <AnalyticsChart complaints={complaints} />
            )}

            {(user?.role === 'student' || user?.role === 'staff') && (
                <ComplaintForm onComplaintAdded={handleComplaintAdded} />
            )}

            <div className="bg-white rounded-lg shadow-md overflow-hidden">
                <div className="px-6 py-4 border-b border-gray-200 bg-gray-50">
                    <h3 className="text-lg font-semibold text-gray-700">Recent Complaints</h3>
                </div>

                {loading && complaints.length === 0 ? (
                    <div className="p-6 text-center text-gray-500">Loading complaints...</div>
                ) : complaints.length === 0 ? (
                    <div className="p-6 text-center text-gray-500">No complaints found.</div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-gray-200">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Title/Image</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Category</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Priority</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                                    {user?.role === 'admin' && <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Raised By</th>}
                                    {user?.role !== 'student' && <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>}
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-200">
                                {complaints.map((complaint) => (
                                    <tr key={complaint._id}>
                                        <td className="px-6 py-4">
                                            <div className="flex items-center">
                                                {complaint.image && (
                                                    <div className="flex-shrink-0 h-10 w-10 mr-4">
                                                        <img
                                                            className="h-10 w-10 rounded-full object-cover cursor-pointer"
                                                            src={`http://localhost:5000/${complaint.image.replace(/\\/g, '/')}`}
                                                            alt=""
                                                            onClick={() => window.open(`http://localhost:5000/${complaint.image.replace(/\\/g, '/')}`, '_blank')}
                                                        />
                                                    </div>
                                                )}
                                                <div>
                                                    <div className="text-sm font-medium text-gray-900">{complaint.title}</div>
                                                    <div className="text-sm text-gray-500 truncate max-w-xs">{complaint.description}</div>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-blue-100 text-blue-800">
                                                {complaint.category}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full 
                                                ${complaint.priority === 'High' ? 'bg-red-100 text-red-800' :
                                                    complaint.priority === 'Medium' ? 'bg-orange-100 text-orange-800' :
                                                        'bg-green-100 text-green-800'}`}>
                                                {complaint.priority || 'Medium'}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full 
                            ${complaint.status === 'Resolved' ? 'bg-green-100 text-green-800' :
                                                    complaint.status === 'In Progress' ? 'bg-yellow-100 text-yellow-800' :
                                                        'bg-gray-100 text-gray-800'}`}>
                                                {complaint.status}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                            {new Date(complaint.createdAt).toLocaleDateString()}
                                        </td>
                                        {user?.role === 'admin' && (
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                                {complaint.user?.name || 'Unknown'} <br />
                                                <span className="text-xs">{complaint.user?.email}</span>
                                            </td>
                                        )}
                                        {user?.role !== 'student' && (
                                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                                {/* Simple status toggle for demo */}
                                                {complaint.status !== 'Resolved' && (
                                                    <button
                                                        onClick={() => handleStatusUpdate(complaint._id, 'Resolved')}
                                                        className="text-green-600 hover:text-green-900 mr-2"
                                                    >
                                                        Mark Resolved
                                                    </button>
                                                )}
                                                {complaint.status === 'Pending' && (
                                                    <button
                                                        onClick={() => handleStatusUpdate(complaint._id, 'In Progress')}
                                                        className="text-yellow-600 hover:text-yellow-900"
                                                    >
                                                        Start Work
                                                    </button>
                                                )}
                                            </td>
                                        )}
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Dashboard;
