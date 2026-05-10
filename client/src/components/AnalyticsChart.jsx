import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const AnalyticsChart = ({ complaints }) => {
    const statusCounts = {
        Pending: 0,
        'In Progress': 0,
        Resolved: 0,
        Assigned: 0
    };

    const priorityCounts = {
        Low: 0,
        Medium: 0,
        High: 0
    };

    complaints.forEach(c => {
        if (statusCounts[c.status] !== undefined) statusCounts[c.status]++;
        if (priorityCounts[c.priority] !== undefined) priorityCounts[c.priority]++;
    });

    const statusData = Object.keys(statusCounts).map(key => ({
        name: key,
        value: statusCounts[key]
    }));

    const priorityData = Object.keys(priorityCounts).map(key => ({
        name: key,
        value: priorityCounts[key]
    }));

    const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042'];
    const PRIORITY_COLORS = { 'Low': '#4caf50', 'Medium': '#ff9800', 'High': '#f44336' };

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <div className="bg-white p-4 rounded-lg shadow-md">
                <h3 className="text-lg font-semibold mb-4 text-gray-700">Complaint Status</h3>
                <div style={{ width: '100%', height: 300 }}>
                    <ResponsiveContainer>
                        <BarChart data={statusData}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="name" />
                            <YAxis allowDecimals={false} />
                            <Tooltip />
                            <Legend />
                            <Bar dataKey="value" fill="#8884d8">
                                {statusData.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                ))}
                            </Bar>
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </div>

            <div className="bg-white p-4 rounded-lg shadow-md">
                <h3 className="text-lg font-semibold mb-4 text-gray-700">Priority Distribution</h3>
                <div style={{ width: '100%', height: 300 }}>
                    <ResponsiveContainer>
                        <PieChart>
                            <Pie
                                data={priorityData}
                                cx="50%"
                                cy="50%"
                                labelLine={false}
                                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                                outerRadius={80}
                                fill="#8884d8"
                                dataKey="value"
                            >
                                {priorityData.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={PRIORITY_COLORS[entry.name] || '#999'} />
                                ))}
                            </Pie>
                            <Tooltip />
                        </PieChart>
                    </ResponsiveContainer>
                </div>
            </div>
        </div>
    );
};

export default AnalyticsChart;
