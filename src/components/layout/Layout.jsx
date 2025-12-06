import Sidebar from './Sidebar'
import Header from './Header'
import { useUIStore } from '../../store/uiStore'
import '../../style/sidebar.css'

export default function Layout({ children }) {
    const { sidebarCollapsed } = useUIStore()

    return (
        <div className="app-container">
            {/* Sidebar */}
            <Sidebar />

            {/* Main Content Area */}
            <div className={`main-content-sidebar ${!sidebarCollapsed ? 'expanded' : ''}`}>
                {/* Header */}
                <Header />

                {/* Main Content */}
                <main className="main-area">
                    <div className="content-wrapper">
                        {children}
                    </div>
                </main>
            </div>
        </div>
    )
}