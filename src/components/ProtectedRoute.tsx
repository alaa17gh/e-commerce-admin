import { useEffect, useState } from 'react'
import { Navigate, Outlet } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import type { Session } from '@supabase/supabase-js'

function ProtectedRoute() {
    const [session, setSession] = useState <Session | null>(null)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        supabase.auth.getSession().then(({ data }) => {
            setSession(data.session)
            setLoading(false)
        })

        const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
            setSession(session)
        })

        return () => listener.subscription.unsubscribe()
    }, [])

    if (loading) return <div className="min-h-screen flex items-center justify-center">Loading...</div>
    if (!session) return <Navigate to="/" replace />

    return <Outlet />
}

export default ProtectedRoute