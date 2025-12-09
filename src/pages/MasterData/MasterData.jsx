import { useState } from 'react'
import {
    Building,
    Users,
    Tag,
    MapPin,
    Briefcase,
    Folder,
    Search,
    Info
} from 'lucide-react'
import './MasterData.css'

// Import komponen tab
import DepartemenTab from './tabs/DepartemenTab'
import ItemCatalog from "./tabs/ItemCatalog.jsx";
import EmployeeTab from './tabs/EmployeeTab.jsx'

// Data untuk tabs
const masterTabs = [
    {
        id: 'catalog',
        label: 'Catalog Item',
        icon: MapPin,
        count: 24,
        component: ItemCatalog
    },
    {
        id: 'departemen',
        label: 'Departemen',
        icon: Building,
        count: 12,
        component: DepartemenTab
    },
    {
        id: 'employees',
        label: 'Employee',
        icon: Building,
        count: 12,
        component: EmployeeTab
    }
]

export default function MasterData() {
    const [activeTab, setActiveTab] = useState('lokasi')
    const [searchQuery, setSearchQuery] = useState('')

    const handleTabChange = (tabId) => {
        setActiveTab(tabId)
        setSearchQuery('')
    }

    // Get active tab component
    const ActiveTabComponent = masterTabs.find(tab => tab.id === activeTab)?.component || ItemCatalog

    return (
        <div className="master-data-container">
            {/* Header */}
            <div className="master-header">
                <h1 className="master-title">Master Data</h1>
                <p className="master-subtitle">
                    Kelola data master untuk sistem manajemen asset Anda
                </p>
            </div>

            {/* Main Content */}
            <div className="master-content">
                {/* Sidebar Tabs */}
                <div className="master-sidebar">
                    <h3 className="sidebar-title">Master Data</h3>

                    {/* Search in sidebar */}
                    <div className="sidebar-search" style={{ marginBottom: '20px' }}>
                        <Search size={16} className="search-icon" />
                        <input
                            type="text"
                            placeholder="Cari master data..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="search-input"
                            style={{ paddingLeft: '40px' }}
                        />
                    </div>

                    <div className="tabs-list">
                        {masterTabs.map((tab) => {
                            const Icon = tab.icon
                            return (
                                <button
                                    key={tab.id}
                                    className={`tab-item ${activeTab === tab.id ? 'active' : ''}`}
                                    onClick={() => handleTabChange(tab.id)}
                                >
                                    <div className="tab-icon">
                                        <Icon size={20} />
                                    </div>
                                    <span className="tab-label">{tab.label}</span>
                                    <span className="tab-count">{tab.count}</span>
                                </button>
                            )
                        })}
                    </div>

                    {/* Info Panel in Sidebar */}
                    <div className="sidebar-info">
                        <h4 className="info-title">
                            <Info size={16} />
                            Informasi
                        </h4>
                        <p className="info-text">
                            Pilih salah satu master data untuk mengelola informasi terkait asset Anda.
                        </p>
                    </div>
                </div>

                {/* Main Content Area */}
                <div className="master-main">
                    <div className="tab-content">
                        <div className="tab-content-header">
                            <h2 className="tab-content-title">
                                {masterTabs.find(tab => tab.id === activeTab)?.label}
                            </h2>
                            <p className="tab-content-description">
                                Kelola data {masterTabs.find(tab => tab.id === activeTab)?.label.toLowerCase()} untuk sistem manajemen asset
                            </p>
                        </div>

                        {/* Render Active Tab Component */}
                        <ActiveTabComponent searchQuery={searchQuery} />
                    </div>
                </div>
            </div>
        </div>
    )
}