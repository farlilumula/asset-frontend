import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { useUIStore } from '../../store/uiStore'
import {
    IoApertureOutline,
    IoPieChartOutline,
    IoCardOutline,
    IoCodeDownloadOutline,
    IoArrowRedoOutline,
    IoConstructOutline,
    IoEaselOutline,
    IoPeopleOutline,
    IoCloseOutline,
    IoChevronForwardOutline,
    IoChevronBackOutline
} from 'react-icons/io5'
import '../../style/sidebar.css'

const navigationItems = [
    { name: 'Dashboard', path: '/dashboard', icon: IoPieChartOutline },
    { name: 'Data Asset', path: '/data-asset', icon: IoCardOutline },
    { name: 'Kategori Asset', path: '/kategori-asset', icon: IoCodeDownloadOutline },
    { name: 'Mutasi Asset', path: '/mutasi-asset', icon: IoArrowRedoOutline },
    { name: 'Master Data', path: '/master-data', icon: IoConstructOutline },
    { name: 'Laporan', path: '/laporan', icon: IoEaselOutline },
    { name: 'Kelola Pengguna', path: '/kelola-pengguna', icon: IoPeopleOutline },
]

export default function Sidebar() {
    const { sidebarCollapsed, toggleSidebar, mobileSidebarOpen, closeMobileSidebar } = useUIStore()
    const [isHovered, setIsHovered] = useState(false)

    const isExpanded = !sidebarCollapsed || isHovered

    return (
        <>
            {/* Mobile Overlay */}
            {mobileSidebarOpen && (
                <div
                    className="sidebar-mobile-overlay"
                    onClick={closeMobileSidebar}
                    aria-hidden="true"
                />
            )}

            {/* Mobile Sidebar */}
            <div className={`sidebar-mobile ${mobileSidebarOpen ? 'active' : ''}`}>
                <div className="sidebar-mobile-content">
                    {/* Logo Section */}
                    <div className="sidebar-mobile-logo">
                        <div className="sidebar-mobile-logo-icon">
                            <IoApertureOutline />
                        </div>
                        <span className="sidebar-mobile-logo-text">KASET MANAGEMENT</span>
                    </div>

                    {/* Navigation Menu */}
                    <nav className="sidebar-mobile-menu">
                        {navigationItems.map((item) => (
                            <NavLink
                                key={item.name}
                                to={item.path}
                                onClick={closeMobileSidebar}
                                className={({ isActive }) =>
                                    `sidebar-mobile-nav-item ${isActive ? 'active' : ''}`
                                }
                            >
                                <div className="sidebar-mobile-nav-icon">
                                    <item.icon />
                                </div>
                                <span className="sidebar-mobile-nav-title">{item.name}</span>
                            </NavLink>
                        ))}
                    </nav>
                </div>

                {/* Close Button */}
                <button
                    className="sidebar-mobile-toggle-btn"
                    onClick={closeMobileSidebar}
                    aria-label="Close sidebar"
                >
                    <IoCloseOutline />
                </button>
            </div>

            {/* Desktop Sidebar */}
            <div
                className={`sidebar-desktop ${sidebarCollapsed ? 'collapsed' : 'active'}`}
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
                role="navigation"
                aria-label="Main navigation"
            >
                <ul className="sidebar-nav">
                    {/* Logo/Brand */}
                    <li className="sidebar-nav-item logo-item">
                        <div className="sidebar-nav-link">
              <span className="sidebar-nav-icon">
                <IoApertureOutline />
              </span>
                            <span className="sidebar-nav-title">KASET MANAGEMENT</span>
                        </div>
                    </li>

                    {/* Navigation Items */}
                    {navigationItems.map((item) => (
                        <li key={item.name} className="sidebar-nav-item">
                            <NavLink
                                to={item.path}
                                className={({ isActive }) =>
                                    `sidebar-nav-link ${isActive ? 'active' : ''}`
                                }
                                title={item.name}
                            >
                <span className="sidebar-nav-icon">
                  <item.icon />
                </span>
                                <span className="sidebar-nav-title">{item.name}</span>
                            </NavLink>
                        </li>
                    ))}
                </ul>

                {/* Toggle Button */}
                <button
                    className="sidebar-toggle"
                    onClick={toggleSidebar}
                    aria-label={sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
                    aria-expanded={!sidebarCollapsed}
                >
                    {sidebarCollapsed ? (
                        <IoChevronForwardOutline color="#fdfdfd" />
                    ) : (
                        <IoChevronBackOutline color="#fdfdfd" />
                    )}
                </button>
            </div>
        </>
    )
}