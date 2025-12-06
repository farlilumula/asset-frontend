import { useState } from 'react'
import {Plus, Search, Edit2, Trash2, Save, X, Info, Building, Users, Mail} from 'lucide-react'

export default function DepartemenTab({ searchQuery }) {
    const [isEditing, setIsEditing] = useState(false)
    const [formData, setFormData] = useState({
        kode: '',
        nama: '',
        kepala: '',
        email: '',
    })

    const [data, setData] = useState([
        { id: 1, kode: 'DEPT-001', nama: 'IT & Infrastructure', kepala: 'John Doe', email: 'antek.lumula@gmail.com' },
        { id: 2, kode: 'DEPT-002', nama: 'Finance & Accounting', kepala: 'Jane Smith', email: 'antek.lumula@gmail.com' },
        { id: 3, kode: 'DEPT-003', nama: 'Human Resources', kepala: 'Bob Johnson', email: 'antek.lumula@gmail.com' },
        { id: 4, kode: 'DEPT-004', nama: 'Marketing', kepala: 'Alice Brown', email: 'antek.lumula@gmail.com' },
        { id: 5, kode: 'DEPT-005', nama: 'Operations', kepala: 'Charlie Wilson', email: 'antek.lumula@gmail.com' },
    ])

    const filteredData = data.filter(item =>
        item.kode.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.nama.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.kepala.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.email.toLowerCase().includes(searchQuery.toLowerCase())
    )

    const handleInputChange = (e) => {
        const { name, value } = e.target
        setFormData(prev => ({
            ...prev,
            [name]: value
        }))
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        if (isEditing) {
            // Update existing data
            setData(prevData =>
                prevData.map(item =>
                    item.kode === formData.kode ? { ...item, ...formData } : item
                )
            )
        } else {
            // Add new data
            const newId = Math.max(...data.map(d => d.id)) + 1
            const newData = {
                id: newId,
                ...formData
            }
            setData(prevData => [...prevData, newData])
        }

        setIsEditing(false)
        setFormData({
            kode: '',
            nama: '',
            kepala: '',
            email: ''
        })
    }

    const handleEdit = (item) => {
        setIsEditing(true)
        setFormData({
            kode: item.kode,
            nama: item.nama,
            kepala: item.kepala,
            email: item.email
        })
    }

    const handleDelete = (id) => {
        if (window.confirm('Apakah Anda yakin ingin menghapus data ini?')) {
            setData(prevData => prevData.filter(item => item.id !== id))
        }
    }

    const handleCancel = () => {
        setIsEditing(false)
        setFormData({
            kode: '',
            nama: '',
            kepala: '',
            email: ''
        })
    }

    const renderForm = () => (
        <form onSubmit={handleSubmit} className="master-form">
            <div className="info-panel">
                <h4 className="info-title">
                    <Info size={18} />
                    Informasi Departemen
                </h4>
                <div className="info-content">
                    <ul className="info-list">
                        <li>Setiap departemen harus memiliki kode yang unik</li>
                        <li>Data kepala departemen harus sesuai dengan karyawan yang terdaftar</li>
                        <li>Departemen yang memiliki asset tidak dapat dihapus</li>
                    </ul>
                </div>
            </div>

            <div className="form-section">
                <h3 className="form-section-title">
                    {isEditing ? 'Edit Data Departemen' : 'Tambah Departemen Baru'}
                </h3>

                <div className="form-grid">
                    <div className="form-group">
                        <label className="form-label required">
                            Kode Departemen
                        </label>
                        <input
                            type="text"
                            name="kode"
                            value={formData.kode}
                            onChange={handleInputChange}
                            className="form-input"
                            placeholder="DEPT-XXX"
                            required
                            disabled={isEditing}
                        />
                        <div className="form-hint">Format: DEPT-001, DEPT-002, dst. (tidak dapat diubah)</div>
                    </div>

                    <div className="form-group">
                        <label className="form-label required">
                            Nama Departemen
                        </label>
                        <input
                            type="text"
                            name="nama"
                            value={formData.nama}
                            onChange={handleInputChange}
                            className="form-input"
                            placeholder="Nama departemen"
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label className="form-label required">
                            Kepala Departemen
                        </label>
                        <input
                            type="text"
                            name="kepala"
                            value={formData.kepala}
                            onChange={handleInputChange}
                            className="form-input"
                            placeholder="Nama kepala departemen"
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label className="form-label required">
                            Telepon
                        </label>
                        <input
                            type="tel"
                            name="email"
                            value={formData.email}
                            onChange={handleInputChange}
                            className="form-input"
                            placeholder="081234567890"
                            required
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
                    onClick={handleCancel}
                >
                    <X size={16} style={{ marginRight: '8px' }} />
                    Batal
                </button>
            </div>
        </form>
    )

    const renderTable = () => {
        if (filteredData.length === 0) {
            return (
                <div className="empty-state">
                    <div className="empty-icon">
                        <Building size={32} />
                    </div>
                    <h3 className="empty-title">Data Departemen Tidak Ditemukan</h3>
                    <p className="empty-description">
                        {searchQuery ? 'Tidak ada data yang cocok dengan pencarian Anda.' : 'Belum ada data departemen. Mulai tambahkan data departemen.'}
                    </p>
                    <button
                        className="btn btn-primary"
                        onClick={() => setIsEditing(true)}
                    >
                        <Plus size={16} style={{ marginRight: '8px' }} />
                        Tambah Departemen Baru
                    </button>
                </div>
            )
        }

        return (
            <>
                <div className="table-header">
                    <div className="table-search">
                        <Search size={16} className="search-icon" />
                        <input
                            type="text"
                            placeholder="Cari departemen..."
                            className="form-input"
                            style={{ paddingLeft: '40px' }}
                            value={searchQuery}
                            readOnly
                        />
                    </div>
                    <button
                        className="btn btn-primary"
                        onClick={() => setIsEditing(true)}
                    >
                        <Plus size={16} style={{ marginRight: '8px' }} />
                        Tambah Departemen Baru
                    </button>
                </div>

                <div className="data-table-container">
                    <table className="data-table">
                        <thead>
                        <tr>
                            <th>Kode</th>
                            <th>Nama Departemen</th>
                            <th>Kepala Dept</th>
                            <th>Email</th>
                            <th>Aksi</th>
                        </tr>
                        </thead>
                        <tbody>
                        {filteredData.map((item) => (
                            <tr key={item.id}>
                                <td>
                                    <div className="cell-with-icon">
                                        <Building size={14} />
                                        <span>{item.kode}</span>
                                    </div>
                                </td>
                                <td>
                                    <strong>{item.nama}</strong>
                                </td>
                                <td>
                                    <div className="cell-with-icon">
                                        <Users size={14} />
                                        <span>{item.kepala}</span>
                                    </div>
                                </td>
                                <td>
                                    <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                                        <div className="cell-with-icon">
                                            <Mail size={14} />
                                            <span>{item.email}</span>
                                        </div>
                                    </div>
                                </td>
                                <td>
                                    <div className="table-actions">
                                        <button
                                            className="table-btn edit"
                                            onClick={() => handleEdit(item)}
                                        >
                                            <Edit2 size={14} />
                                            <span>Edit</span>
                                        </button>
                                        <button
                                            className="table-btn delete"
                                            onClick={() => handleDelete(item.id)}
                                        >
                                            <Trash2 size={14} />
                                            <span>Hapus</span>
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
                        Menampilkan {filteredData.length} dari {data.length} data departemen
                    </div>
                    <div className="table-stats">
                        <div style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '8px',
                            fontSize: '14px',
                            color: 'var(--text-secondary)'
                        }}>
                            <div style={{
                                width: '8px',
                                height: '8px',
                                backgroundColor: 'var(--primary-blue)',
                                borderRadius: '50%'
                            }}></div>
                            <span>Total: {data.length} departemen</span>
                        </div>
                    </div>
                    <div className="table-pagination">
                        <button className="btn btn-outline" disabled>Sebelumnya</button>
                        <button className="btn btn-outline">Selanjutnya</button>
                    </div>
                </div>
            </>
        )
    }

    return (
        <div className="tab-content-wrapper">
            {isEditing ? renderForm() : renderTable()}
        </div>
    )
}