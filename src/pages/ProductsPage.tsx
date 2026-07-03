import { useState, useEffect } from 'react'
import { supabase } from '../lib/supabase'

type Product = {
    id: number
    name: string
    category: string
    price: number
    image: string
    description: string
    rating: number
    reviews: number
}

const emptyForm = { name: '', category: '', price: '', image: '', description: '' }

function ProductsPage() {
    const [products, setProducts] = useState<Product[]>([])
    const [loading, setLoading] = useState(true)
    const [form, setForm] = useState(emptyForm)
    const [saving, setSaving] = useState(false)
    const [editingId, setEditingId] = useState<number | null>(null)

    useEffect(() => {
        fetchProducts()
    }, [])

    async function fetchProducts() {
        setLoading(true)
        const { data, error } = await supabase.from('products').select('*').order('id')
        if (error) console.error(error)
        else setProducts(data)
        setLoading(false)
    }

    async function handleAddProduct(e: React.FormEvent) {
        e.preventDefault()
        setSaving(true)
        const payload ={
            name: form.name,
            category: form.category,
            price: parseFloat(form.price),
            image: form.image,
            description: form.description,
        }
        const { error } = editingId
        ? await supabase.from('products').update(payload).eq('id', editingId)
        : await supabase.from('products').insert([payload])
        if (error) {
            console.error(error)
        } else {
            setForm(emptyForm)
            setEditingId(null)
            fetchProducts()
        }
        setSaving(false)
    }
    function handleEditClick(p: Product) {
        setEditingId(p.id)
        setForm({
            name: p.name,
            category: p.category,
            price: String(p.price),
            image: p.image,
            description: p.description,
        })
    }
    function handleCancelEdit() {
        setEditingId(null)
        setForm(emptyForm)
    }

    async function handleDelete (id: number) {
        const confirmed = window.confirm('Delete this product? This cannot be undone.')
        if (!confirmed) return
        
        const { error } = await supabase.from('products').delete().eq('id', id)
        if (error) console.error(error)
        else fetchProducts()
    }

    if (loading) return <p className="text-gray-500">Loading...</p>

    return (
        <div>
            <h1 className="text-2xl font-bold text-gray-900 mb-6">Products</h1>

            <form onSubmit={handleAddProduct} className="bg-white border border-gray-200 rounded-lg p-4 mb-6 grid grid-cols-2 gap-3">
                <input placeholder="Name" value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="border border-gray-300 rounded-lg px-3 py-2 text-sm" required />
                <input placeholder="Category" value={form.category}
                    onChange={(e) => setForm({ ...form, category: e.target.value })}
                    className="border border-gray-300 rounded-lg px-3 py-2 text-sm" required />
                <input placeholder="Price" type="number" step="0.01" value={form.price}
                    onChange={(e) => setForm({ ...form, price: e.target.value })}
                    className="border border-gray-300 rounded-lg px-3 py-2 text-sm" required />
                <input placeholder="Image URL" value={form.image}
                    onChange={(e) => setForm({ ...form, image: e.target.value })}
                    className="border border-gray-300 rounded-lg px-3 py-2 text-sm" />
                <textarea placeholder="Description" value={form.description}
                    onChange={(e) => setForm({ ...form, description: e.target.value })}
                    className="border border-gray-300 rounded-lg px-3 py-2 text-sm col-span-2" />
                <div className="col-span-2 flex gap-2">
                    <button type="submit" disabled={saving}
                        className="flex-1 bg-black text-white rounded-lg py-2 text-sm font-medium hover:bg-gray-800 disabled:opacity-50">
                        {saving ? 'Saving...' : editingId ? 'Update Product' : 'Add Product'}
                    </button>
                    {editingId && (
                        <button type="button" onClick={handleCancelEdit}
                        className="px-4 rounded-lg border border-gray-300 text-sm text-gray-600 hover:bg-gray-100">
                            Cancel
                        </button>
                    )}
                </div>
            </form>

            <table className="w-full text-sm bg-white border border-gray-200 rounded-lg overflow-hidden">
                <thead className="bg-gray-100 text-left text-gray-600">
                    <tr>
                        <th className="px-4 py-2">Name</th>
                        <th className="px-4 py-2">Category</th>
                        <th className="px-4 py-2">Price</th>
                        <th className="px-4 py-2"></th>
                    </tr>
                </thead>
                <tbody>
                    {products.map((p) => (
                        <tr key={p.id} className="border-t border-gray-100">
                            <td className="px-4 py-2">{p.name}</td>
                            <td className="px-4 py-2">{p.category}</td>
                            <td className="px-4 py-2">${p.price}</td>
                            <td className="px-4 py-2 space-x-3">
                                <button onClick={() => handleEditClick(p)}
                                    className="text-blue-600 hover:underline text-xs">
                                    Edit
                                </button>
                                <button
                                    onClick={() => handleDelete(p.id)}
                                    className="text-red-600 hover:underline text-xs"
                                >
                                    Delete
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}

export default ProductsPage