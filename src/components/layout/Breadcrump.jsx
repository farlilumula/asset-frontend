import { useLocation, Link } from 'react-router-dom'
import { Home, ChevronRight } from 'lucide-react'
import '../../style/header.css'

export default function Breadcrumb() {
    const location = useLocation()
    const pathnames = location.pathname.split('/').filter((x) => x)

    const formatBreadcrumbName = (name) => {
        return name.charAt(0).toUpperCase() + name.slice(1).replace('-', ' ')
    }

    return (
        <nav className="breadcrumb-nav" aria-label="Breadcrumb">
            <ol className="breadcrumb-list">
                <li className="breadcrumb-item">
                    <Link
                        to="/dashboard"
                        className="breadcrumb-link"
                        aria-label="Dashboard"
                    >
                        <Home size={16} />
                    </Link>
                </li>

                {pathnames.map((name, index) => {
                    const routeTo = `/${pathnames.slice(0, index + 1).join('/')}`
                    const isLast = index === pathnames.length - 1

                    return (
                        <li key={name} className="breadcrumb-item">
              <span className="breadcrumb-separator">
                <ChevronRight size={16} />
              </span>

                            {isLast ? (
                                <span className="breadcrumb-link active">
                  {formatBreadcrumbName(name)}
                </span>
                            ) : (
                                <Link
                                    to={routeTo}
                                    className="breadcrumb-link"
                                >
                                    {formatBreadcrumbName(name)}
                                </Link>
                            )}
                        </li>
                    )
                })}
            </ol>
        </nav>
    )
}