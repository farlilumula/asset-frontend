

import { Package, ShoppingCart, Users, DollarSign, TrendingUp, Search } from 'lucide-react'
import '../style/dashboard.css'
const stats = [
    {
        title: 'Total Assets',
        value: '1,248',
        change: '+12%',
        changeText: 'from last month',
        icon: Package,
        color: 'blue'
    },
    {
        title: 'Active Orders',
        value: '342',
        change: '+8%',
        changeText: 'from last month',
        icon: ShoppingCart,
        color: 'green'
    },
    {
        title: 'Total Customers',
        value: '8,542',
        change: '+23%',
        changeText: 'from last month',
        icon: Users,
        color: 'purple'
    },
    {
        title: 'Revenue',
        value: '$42,580',
        change: '+15%',
        changeText: 'from last month',
        icon: DollarSign,
        color: 'amber'
    },
]

const recentActivities = [
    { id: 1, user: 'John Doe', action: 'added new product', time: '2 min ago' },
    { id: 2, user: 'Jane Smith', action: 'updated order status', time: '15 min ago' },
    { id: 3, user: 'Bob Johnson', action: 'created new category', time: '1 hour ago' },
    { id: 4, user: 'Alice Brown', action: 'processed 15 orders', time: '2 hours ago' },
    { id: 5, user: 'Charlie Wilson', action: 'added customer feedback', time: '3 hours ago' },
]

const quickStats = [
    { label: 'Assets with warranty expiring', value: 23 },
    { label: 'Pending approvals', value: 15 },
    { label: 'Low stock items', value: 8 },
    { label: 'Maintenance due', value: 5 },
]

const assetHealth = [
    { label: 'Excellent', value: 68, color: 'green' },
    { label: 'Good', value: 24, color: 'blue' },
    { label: 'Needs Attention', value: 8, color: 'amber' },
]

const topCategories = [
    { name: 'Laptops', count: 124 },
    { name: 'Servers', count: 89 },
    { name: 'Software Licenses', count: 76 },
    { name: 'Network Equipment', count: 54 },
    { name: 'Mobile Devices', count: 42 },
]

export default function Dashboard() {
    return (
        <div className="dashboard-container">
            {/* Header Section */}
            <div className="dashboard-header">
                <h1 className="dashboard-title">Dashboard</h1>
                <p className="dashboard-subtitle">
                    Welcome back! Here's what's happening with your assets today.
                </p>
            </div>

            {/* Stats Grid */}
            <div className="stats-grid">
                {stats.map((stat, index) => (
                    <div key={index} className="stat-card">
                        <div className="stat-header">
                            <div className="stat-title">{stat.title}</div>
                            <div className={`stat-icon-container ${stat.color}`}>
                                <stat.icon size={24} />
                            </div>
                        </div>
                        <div className="stat-value">{stat.value}</div>
                        <div className="stat-change positive">
                            <TrendingUp size={16} />
                            <span>{stat.change}</span>
                            <span className="stat-change-text">{stat.changeText}</span>
                        </div>
                    </div>
                ))}
            </div>

            {/* Main Content Grid */}
            <div className="dashboard-grid">
                {/* Recent Activity */}
                <div className="recent-activity">
                    <div className="activity-header">
                        <h2 className="activity-title">Recent Activity</h2>
                        <div className="search-container">
                            <Search size={16} className="search-icon" />
                            <input
                                type="text"
                                placeholder="Search activity..."
                                className="search-input"
                            />
                        </div>
                    </div>

                    <div className="activity-list">
                        {recentActivities.map((activity) => (
                            <div key={activity.id} className="activity-item">
                                <div className="activity-avatar">
                                    {activity.user.charAt(0)}
                                </div>
                                <div className="activity-content">
                                    <p className="activity-text">
                                        <strong>{activity.user}</strong> {activity.action}
                                    </p>
                                    <p className="activity-time">{activity.time}</p>
                                </div>
                                <div className="activity-indicator"></div>
                            </div>
                        ))}
                    </div>

                    <button className="view-all-button">
                        View all activity
                    </button>
                </div>

                {/* Asset Distribution */}
                <div className="dashboard-card">
                    <h3 className="card-title">Asset Distribution</h3>
                    <div className="asset-distribution">
                        <div className="donut-chart">
                            <div className="donut-segment donut-segment-1"></div>
                            <div className="donut-segment donut-segment-2"></div>
                            <div className="donut-segment donut-segment-3"></div>
                            <div className="donut-segment donut-segment-4"></div>
                            <div className="donut-center">
                                <span className="donut-percentage">85%</span>
                                <span className="donut-label">Utilization</span>
                            </div>
                        </div>

                        <div className="asset-legend">
                            <div className="legend-item">
                                <div style={{ display: 'flex', alignItems: 'center' }}>
                                    <div className="legend-color blue"></div>
                                    <span className="legend-label">Hardware</span>
                                </div>
                                <span className="legend-value">42%</span>
                            </div>

                            <div className="legend-item">
                                <div style={{ display: 'flex', alignItems: 'center' }}>
                                    <div className="legend-color green"></div>
                                    <span className="legend-label">Software</span>
                                </div>
                                <span className="legend-value">28%</span>
                            </div>

                            <div className="legend-item">
                                <div style={{ display: 'flex', alignItems: 'center' }}>
                                    <div className="legend-color purple"></div>
                                    <span className="legend-label">Infrastructure</span>
                                </div>
                                <span className="legend-value">18%</span>
                            </div>

                            <div className="legend-item">
                                <div style={{ display: 'flex', alignItems: 'center' }}>
                                    <div className="legend-color amber"></div>
                                    <span className="legend-label">Other</span>
                                </div>
                                <span className="legend-value">12%</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Additional Metrics */}
            <div className="additional-metrics">
                {/* Asset Health */}
                <div className="metric-card">
                    <h3 className="metric-title">Asset Health</h3>
                    <div className="progress-bars">
                        {assetHealth.map((item, index) => (
                            <div key={index} className="progress-bar">
                                <div className="progress-header">
                                    <span className="progress-label">{item.label}</span>
                                    <span className="progress-value">{item.value}%</span>
                                </div>
                                <div className="progress-track">
                                    <div
                                        className={`progress-fill ${item.color}`}
                                        style={{ width: `${item.value}%` }}
                                    ></div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Top Categories */}
                <div className="metric-card">
                    <h3 className="metric-title">Top Categories</h3>
                    <div className="quick-stats-list">
                        {topCategories.map((category, index) => (
                            <div key={index} className="quick-stat-item">
                                <span className="stat-label">{category.name}</span>
                                <span className="stat-number">{category.count}</span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Quick Actions */}
                <div className="metric-card">
                    <h3 className="metric-title">Quick Actions</h3>
                    <div className="quick-actions-list">
                        <button className="action-button blue">
                            <span>Add New Asset</span>
                            <span>+</span>
                        </button>
                        <button className="action-button green">
                            <span>Generate Report</span>
                            <span>📊</span>
                        </button>
                        <button className="action-button purple">
                            <span>View Analytics</span>
                            <span>📈</span>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}