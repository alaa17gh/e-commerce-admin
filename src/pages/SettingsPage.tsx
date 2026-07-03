import { useState, useEffect } from 'react'
import { supabase } from '../lib/supabase'

function SettingsPage() {
    const [storeName, setStoreName] = useState('')
    const [logoUrl, setLogoUrl] = useState('')
    const [logoFile, setLogoFile] = useState<File | null>(null)
    const [loading, setLoading] = useState(true)
    const [saving, setSaving] = useState(false)

    useEffect(() => {
        // eslint-disable-next-line react-hooks/immutability
        fetchSettings()
    }, [])

    async function fetchSettings() {
        setLoading(true)
        const { data, error } = await supabase.from('settings').select('*').eq('id', 1).single()
        if (error) console.error(error)
        else {
            setStoreName(data.store_name)
            setLogoUrl(data.logo_url ?? '')
        }
        setLoading(false)
    }

    async function handleSave(e: React.FormEvent) {
        e.preventDefault()
        setSaving(true)

        let newLogoUrl = logoUrl

        if (logoFile) {
            const filePath = `logo-${Date.now()}-${logoFile.name}`
            const { error: uploadError } = await supabase.storage
                .from('logos')
                .upload(filePath, logoFile, { upsert: true })

            if (uploadError) {
                console.error(uploadError)
                setSaving(false)
                return
            }

            const { data } = supabase.storage.from('logos').getPublicUrl(filePath)
            newLogoUrl = data.publicUrl
        }

        const { error } = await supabase
            .from('settings')
            .update({ store_name: storeName, logo_url: newLogoUrl })
            .eq('id', 1)

        if (error) console.error(error)
        else {
            setLogoUrl(newLogoUrl)
            setLogoFile(null)
        }
        setSaving(false)
    }

    if (loading) return <p className="text-gray-500">Loading...</p>

    return (
        <div>
            <h1 className="text-2xl font-bold text-gray-900 mb-6">Settings</h1>

            <form onSubmit={handleSave} className="bg-white border border-gray-200 rounded-lg p-6 max-w-md space-y-4">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Store Name</label>
                    <input
                        value={storeName}
                        onChange={(e) => setStoreName(e.target.value)}
                        className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm"
                        required
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Logo</label>
                    {logoUrl && (
                        <img src={logoUrl} alt="Store logo" className="h-16 mb-2 object-contain" />
                    )}
                    <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => setLogoFile(e.target.files?.[0] ?? null)}
                        className="text-sm"
                    />
                </div>

                <button type="submit" disabled={saving}
                    className="bg-black text-white rounded-lg py-2 px-4 text-sm font-medium hover:bg-gray-800 disabled:opacity-50">
                    {saving ? 'Saving...' : 'Save Settings'}
                </button>
            </form>
        </div>
    )
}

export default SettingsPage