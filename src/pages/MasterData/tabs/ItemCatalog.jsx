import { useState } from 'react'
import { Plus, Search, Edit2, Trash2, Save, X, Info, MapPin } from 'lucide-react'

export default function ItemCatalog({ searchQuery }) {
    const [isEditing, setIsEditing] = useState(false)
    const [formData, setFormData] = useState({
        kode: '',
        nama: '',
        categoryName: '',
        vendorName: ''
    })

    // Contoh data
    const data = [
        { id: 1, kode: 'CAT-001', nama: 'Laptop Lenovo', categoryName: 'Laptop', vendorName: 'Boba' },
        { id: 2, kode: 'CAT-002', nama: 'POS Unit', categoryName: 'PC POS', vendorName: 'Bibi' },
        { id: 3, kode: 'CAT-003', nama: 'TV Tron', categoryName: 'Televisi', vendorName: 'Bubu' },
        { id: 4, kode: 'CAT-004', nama: 'LCD Monitor', categoryName: 'LCD Monitor', vendorName: 'Bebo' },
        { id: 5, kode: 'CAT-005', nama: 'Laptop Acer', categoryName: 'Laptop', vendorName: 'Bego' },
    ]

    const handleInputChange = (e) => {
        const { name, value } = e.target
        setFormData(prev => ({
            ...prev,
            [name]: value
        }))
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        console.log('Form submitted:', formData)
        setIsEditing(false)
        setFormData({
            kode: '',
            nama: '',
            categoryName: '',
            vendorName: ''
        })
    }

    const handleEdit = (item) => {
        setIsEditing(true)
        setFormData({
            kode: item.kode,
            nama: item.nama,
            categoryName: item.categoryName,
            vendorName: item.vendorName
        })
    }

    // Filter data berdasarkan search query
    const filteredData = data.filter(item =>
        item.kode.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.nama.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.categoryName.toLowerCase().includes(searchQuery.toLowerCase())
    )

    const renderForm = () => (
        <form onSubmit={handleSubmit} className="master-form">
            <div className="info-panel">
                <h4 className="info-title">
                    <Info size={18} />
                    Informasi Lokasi Asset
                </h4>
                <div className="info-content">
                    <ul className="info-list">
                        <li>Kode lokasi harus unik dan tidak boleh sama</li>
                        <li>Pastikan categoryName lengkap dan valid</li>
                        <li>Lokasi yang sudah digunakan tidak dapat dihapus</li>
                    </ul>
                </div>
            </div>

            <div className="form-section">
                <h3 className="form-section-title">
                    {isEditing ? 'Edit Item Catalog' : 'Tambah Item Catalog'}
                </h3>

                <div className="form-grid">
                    <div className="form-group">
                        <label className="form-label required">
                            Kode Lokasi
                        </label>
                        <input
                            type="text"
                            name="kode"
                            value={formData.kode}
                            onChange={handleInputChange}
                            className="form-input"
                            placeholder="LOK-XXX"
                            required
                        />
                        <div className="form-hint">Format: LOK-001, LOK-002, dst.</div>
                    </div>

                    <div className="form-group">
                        <label className="form-label required">
                            Nama Lokasi
                        </label>
                        <input
                            type="text"
                            name="nama"
                            value={formData.nama}
                            onChange={handleInputChange}
                            className="form-input"
                            placeholder="Nama gedung/lokasi"
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label className="form-label required">
                            Alamat
                        </label>
                        <textarea
                            name="categoryName"
                            value={formData.categoryName}
                            onChange={handleInputChange}
                            className="form-textarea"
                            placeholder="Alamat lengkap"
                            required
                            rows={3}
                        />
                    </div>

                    <div className="form-group">
                        <label className="form-label">
                            Nama Vendor
                        </label>
                        <textarea
                            name="vendorName"
                            value={formData.vendorName}
                            onChange={handleInputChange}
                            className="form-textarea"
                            placeholder="Nama Vendor tambahan"
                            rows={3}
                        />
                    </div>
                </div>
            </div>

            <div className="form-actions">
                <button type="submit" className="btn btn-primary">
                    <Save size={16} style={{ marginRight: '8px' }} />
                    {isEditing ? 'Update Data' : 'Simpan Data'}
                </button>
                <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => {
                        setIsEditing(false)
                        setFormData({
                            kode: '',
                            nama: '',
                            categoryName: '',
                            vendorName: ''
                        })
                    }}
                >
                    <X size={16} style={{ marginRight: '8px' }} />
                    Batal
                </button>
            </div>
        </form>
    )

    const renderTable = () => (
        <>
            <div className="table-header">
                <div className="table-search">
                    <Search size={16} className="search-icon" />
                    <input
                        type="text"
                        placeholder="Cari Item Catalog..."
                        className="form-input"
                        style={{ paddingLeft: '40px' }}
                    />
                </div>
                <button
                    className="btn btn-primary"
                    onClick={() => setIsEditing(true)}
                >
                    <Plus size={16} style={{ marginRight: '8px' }} />
                    Tambah Catalog Item
                </button>
            </div>

            <div className="data-table-container">
                <table className="data-table">
                    <thead>
                    <tr>
                        <th>Kode</th>
                        <th>Nama Lokasi</th>
                        <th>Alamat</th>
                        <th>Nama Vendor</th>
                        <th>Aksi</th>
                    </tr>
                    </thead>
                    <tbody>
                    {filteredData.map((item) => (
                        <tr key={item.id}>
                            <td>
                                <div className="cell-with-icon">
                                    <MapPin size={14} />
                                    <span>{item.kode}</span>
                                </div>
                            </td>
                            <td>
                                <strong>{item.nama}</strong>
                            </td>
                            <td>{item.categoryName}</td>
                            <td>{item.vendorName}</td>
                            <td>
                                <div className="table-actions">
                                    <button
                                        className="table-btn edit"
                                        onClick={() => handleEdit(item)}
                                    >
                                        <Edit2 size={14} />
                                    </button>
                                    <button
                                        className="table-btn delete"
                                        onClick={() => console.log('Delete:', item.id)}
                                    >
                                        <Trash2 size={14} />
                                    </button>
                                </div>
                            </td>
                        </tr>
                    ))}
                    </tbody>
                </table>
            </div>

            <div className="table-footer">
                <div className="table-info">
                    Menampilkan {filteredData.length} dari {data.length} data
                </div>
                <div className="table-pagination">
                    <button className="btn btn-outline" disabled>Sebelumnya</button>
                    <button className="btn btn-outline">Selanjutnya</button>
                </div>
            </div>
        </>
    )

    return (
        <div className="tab-content-wrapper">
            {isEditing ? renderForm() : renderTable()}
        </div>
    )
}