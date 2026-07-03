import { Link, Outlet, useLocation, useNavigate } from "react-router-dom";
import { supabase } from "../lib/supabase";

function Layout() {
    const { pathname } = useLocation()
    const navigate = useNavigate()

    async function handleLogout() {
        await supabase.auth.signOut()
        navigate('/')
    }

    const linkClass = (path: string) =>
        `block px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
            pathname === path
            ? 'bg-black text-white'
            : 'text-gray-600 hover:bg-gray-100'
        }`
    return (
        <div className="min-h-screen flex bg-gray-50">
            <aside className="w-56 border-r border-gray-200 bg-white p-4">
                <h2 className="text-lg font-bold px-4 mb-6">Admin</h2>
                <nav className="space-y-1">
                    <Link to="/products" className={linkClass('/products')}>Products</Link>
                    <Link to="/settings" className={linkClass('/settings')}>Settings</Link>
                </nav>
                <button 
                onClick={handleLogout}
                className="px-4 py-2 text-sm text-gray-600 hover:bg-gray-100 rounded-lg text-left"
                >
                    Log Out
                </button>
            </aside>
            <main className="flex-1 p-8">
                <Outlet />
            </main>
        </div>
    )
}

export default Layout