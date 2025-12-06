import { useState } from 'react'
import { Search, Bell, Sun, Moon, Menu } from 'lucide-react'
import { IoNotificationsOutline } from 'react-icons/io5'
import { useUIStore } from '../../store/uiStore'
import Breadcrumb from './Breadcrump.jsx'
import '../../style/header.css'

export default function Header() {
    const { darkMode, toggleDarkMode, toggleMobileSidebar } = useUIStore()
    const [searchQuery, setSearchQuery] = useState('')
    const [profileOpen, setProfileOpen] = useState(false)
    const [notificationsOpen, setNotificationsOpen] = useState(false)

    const handleSearch = (e) => {
        e.preventDefault()
        console.log('Searching for:', searchQuery)
    }

    const notifications = [
        { id: 1, text: 'New order received', time: '5 min ago' },
        { id: 2, text: 'Product low in stock', time: '1 hour ago' },
        { id: 3, text: 'System update available', time: '2 hours ago' },
    ]

    return (
        <header className="header-sidebar">
            {/* Left Section */}
            <div className="header-left">
                <button
                    onClick={toggleMobileSidebar}
                    className="mobile-menu-btn lg:hidden"
                    aria-label="Open menu"
                >
                    <Menu size={24} />
                </button>

                <Breadcrumb />
            </div>

            {/* Right Section */}
            <div className="header-right">
                {/* Search Bar - Desktop */}
                <form onSubmit={handleSearch} className="search-form hidden md:block">
                    <div className="search-container">
                        <Search size={18} className="search-icon" />
                        <input
                            type="search"
                            placeholder="Search..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="search-input"
                            aria-label="Search"
                        />
                    </div>
                </form>

                {/* Mobile Search Button */}
                <button
                    className="mobile-search-btn md:hidden"
                    aria-label="Search"
                >
                    <Search size={20} />
                </button>

                {/* Dark Mode Toggle */}
                <button
                    onClick={toggleDarkMode}
                    className="dark-mode-toggle"
                    aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
                >
                    {darkMode ? (
                        <Sun size={20} />
                    ) : (
                        <Moon size={20} />
                    )}
                </button>

                {/* Notifications */}
                <div className="notifications-container">
                    <button
                        className="notifications-btn"
                        aria-label="Notifications"
                        onClick={() => {
                            setNotificationsOpen(!notificationsOpen)
                            setProfileOpen(false)
                        }}
                        aria-expanded={notificationsOpen}
                    >
                        <IoNotificationsOutline size={22} />
                        <span className="notification-badge"></span>
                    </button>

                    {/* Notifications Dropdown */}
                    {notificationsOpen && (
                        <div className="notifications-dropdown">
                            <div className="notifications-header">
                                <h3>Notifications</h3>
                            </div>
                            <div className="notifications-list">
                                {notifications.map((notification) => (
                                    <div
                                        key={notification.id}
                                        className="notification-item"
                                        onClick={() => setNotificationsOpen(false)}
                                        role="button"
                                        tabIndex={0}
                                    >
                                        <p className="notification-text">{notification.text}</p>
                                        <p className="notification-time">{notification.time}</p>
                                    </div>
                                ))}
                            </div>
                            <div className="notifications-footer">
                                <button
                                    className="view-all-btn"
                                    onClick={() => {
                                        console.log('View all notifications')
                                        setNotificationsOpen(false)
                                    }}
                                >
                                    View all notifications
                                </button>
                            </div>
                        </div>
                    )}
                </div>

                {/* Profile */}
                <div className="profile-container">
                    <button
                        onClick={() => {
                            setProfileOpen(!profileOpen)
                            setNotificationsOpen(false)
                        }}
                        className="profile-btn"
                        aria-expanded={profileOpen}
                        aria-label="User menu"
                    >
                        <div className="profile-avatar">
                            <span>A</span>
                        </div>
                        <span className="profile-name">Admin</span>
                    </button>

                    {/* Profile Dropdown */}
                    {profileOpen && (
                        <div className="profile-dropdown">
                            <div className="profile-info">
                                <p className="profile-fullname">Admin User</p>
                                <p className="profile-email">admin@kaset.com</p>
                            </div>
                            <div className="profile-menu">
                                <button
                                    className="profile-menu-item"
                                    onClick={() => {
                                        console.log('Your Profile clicked')
                                        setProfileOpen(false)
                                    }}
                                >
                                    Your Profile
                                </button>
                                <button
                                    className="profile-menu-item"
                                    onClick={() => {
                                        console.log('Settings clicked')
                                        setProfileOpen(false)
                                    }}
                                >
                                    Settings
                                </button>
                                <button
                                    className="profile-menu-item"
                                    onClick={() => {
                                        console.log('Help & Support clicked')
                                        setProfileOpen(false)
                                    }}
                                >
                                    Help & Support
                                </button>
                                <div className="profile-menu-divider"></div>
                                <button
                                    className="profile-menu-item logout-btn"
                                    onClick={() => {
                                        console.log('Sign out clicked')
                                        setProfileOpen(false)
                                    }}
                                >
                                    Sign out
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </header>
    )
}