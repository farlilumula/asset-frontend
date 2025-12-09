import { useState } from 'react';
import { Plus, Search, Edit2, Trash2, Save, X, Info, Building, Users, Phone } from 'lucide-react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { createEmployee, getEmployees, updateEmployee, deleteEmployee } from '../../../api/assetApi.js';

export default function EmployeeTab({ searchQuery = '' }) {
    const [isEditing, setIsEditing] = useState(false);
    const [editingId, setEditingId] = useState(null);

    const [formData, setFormData] = useState({
        kodeNPP: '',
        nama: '',
        employeeName: '',
        phoneNumber: '',
        departmentId: ''
    });

    const queryClient = useQueryClient();

    // FETCH DATA DARI BACKEND
    const { data: employees = [], isLoading, error } = useQuery({
        queryKey: ['employees'],
        queryFn: getEmployees,
        select: (res) => res.data?.data || res.data || []
    });

    const createMutation = useMutation({
        mutationFn: createEmployee,
        onSuccess: () => {
            queryClient.invalidateQueries(['employees']);
            resetForm();
            alert('Employee berhasil ditambahkan!');
        }
    });

    const updateMutation = useMutation({
        mutationFn: ({ id, data }) => updateEmployee(id, data),
        onSuccess: () => {
            queryClient.invalidateQueries(['employees']);
            resetForm();
            alert('Employee berhasil diupdate!');
        }
    });

    const deleteMutation = useMutation({
        mutationFn: deleteEmployee,
        onSuccess: () => {
            queryClient.invalidateQueries(['employees']),
                alert('Employee berhasil dihapus!');
        }
    });

    const resetForm = () => {
        setIsEditing(false);
        setEditingId(null);
        setFormData({
            kodeNPP: '',
            nama: '',
            employeeName: '',
            phoneNumber: '',
            departmentId: ''
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        const payload = {
            kodeNPP: formData.kodeNPP,
            employeeName: formData.employeeName,
            phoneNumber: formData.phoneNumber,
            departmentId: formData.departmentId ? Number(formData.departmentId) : null
        };

        if (isEditing && editingId) {
            updateMutation.mutate({ id: editingId, data: payload });
        } else {
            createMutation.mutate(payload);
        }
    };

    const handleEdit = (item) => {
        setIsEditing(true);
        setEditingId(item.id);
        setFormData({
            kodeNPP: item.kodeNPP || '',
            nama: item.nama || '',
            employeeName: item.employeeName || '',
            phoneNumber: item.phoneNumber || '',
            departmentId: item.departmentId || ''
        });
    };

    const handleDelete = (id) => {
        if (window.confirm('Apakah Anda yakin ingin menghapus data ini?')) {
            deleteMutation.mutate(id);
        }
    };

    const filteredData = employees.filter(item =>
        item.kodeNPP?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.nama?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.employeeName?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.phoneNumber?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.departmentName?.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const isPending = createMutation.isPending || updateMutation.isPending || deleteMutation.isPending;

    // LOADING & ERROR STATE
    if (isLoading) {
        return (
            <div className="flex items-center justify-center h-96">
                <div className="animate-spin rounded-full h-12 w-12 border-t-4 border-b-4 border-indigo-600"></div>
                <span className="ml-3 text-gray-600">Memuat data karyawan...</span>
            </div>
        );
    }

    if (error) {
        return (
            <div className="text-center py-10 text-red-500">
                Gagal memuat data: {error.message}
            </div>
        );
    }

    const renderForm = () => (
        <form onSubmit={handleSubmit} className="master-form">
            {/* SEMUA FORM KAMU TETAP SAMA – TIDAK BERUBAH! */}
            <div className="info-panel">
                <h4 className="info-title">
                    <Info size={18} />
                    Informasi Karyawan
                </h4>
                <div className="info-content">
                    <ul className="info-list">
                        <li>Setiap Karyawan harus memiliki kodeNPP yang unik</li>
                        <li>Data employeeName departemen harus sesuai dengan karyawan yang terdaftar</li>
                    </ul>
                </div>
            </div>

            <div className="form-section">
                <h3 className="form-section-title">
                    {isEditing ? 'Edit Data Karyawan' : 'Tambah Karyawan Baru'}
                </h3>

                <div className="form-grid">
                    <div className="form-group">
                        <label className="form-label required">Kode NPP</label>
                        <input
                            type="text"
                            name="kodeNPP"
                            value={formData.kodeNPP}
                            onChange={(e) => setFormData(prev => ({ ...prev, kodeNPP: e.target.value }))}
                            className="form-input"
                            placeholder="NPP-001"
                            required
                            disabled={isEditing}
                        />
                        <div className="form-hint">Format: NPP-001, NPP-002, dst. (tidak dapat diubah)</div>
                    </div>

                    <div className="form-group">
                        <label className="form-label required">Nama Departemen</label>
                        <input
                            type="text"
                            name="nama"
                            value={formData.nama}
                            onChange={(e) => setFormData(prev => ({ ...prev, nama: e.target.value }))}
                            className="form-input"
                            placeholder="IT & Infrastructure"
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label className="form-label required">Nama Karyawan</label>
                        <input
                            type="text"
                            name="employeeName"
                            value={formData.employeeName}
                            onChange={(e) => setFormData(prev => ({ ...prev, employeeName: e.target.value }))}
                            className="form-input"
                            placeholder="John Doe"
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label className="form-label required">Telepon</label>
                        <input
                            type="tel"
                            name="phoneNumber"
                            value={formData.phoneNumber}
                            onChange={(e) => setFormData(prev => ({ ...prev, phoneNumber: e.target.value }))}
                            className="form-input"
                            placeholder="081234567890"
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label className="form-label required">Department ID</label>
                        <input
                            type="number"
                            name="departmentId"
                            value={formData.departmentId}
                            onChange={(e) => setFormData(prev => ({ ...prev, departmentId: e.target.value }))}
                            className="form-input"
                            placeholder="1"
                            required
                        />
                    </div>
                </div>
            </div>

            <div className="form-actions">
                <button type="submit" className="btn btn-primary" disabled={isPending}>
                    <Save size={16} style={{ marginRight: '8px' }} />
                    {isPending ? 'Menyimpan...' : isEditing ? 'Update Data' : 'Simpan Data'}
                </button>
                <button type="button" className="btn btn-secondary" onClick={resetForm}>
                    <X size={16} style={{ marginRight: '8px' }} />
                    Batal
                </button>
            </div>
        </form>
    );

    const renderTable = () => {
        if (filteredData.length === 0) {
            return (
                <div className="empty-state">
                    <div className="empty-icon">
                        <Building size={32} />
                    </div>
                    <h3 className="empty-title">Data Karyawan Tidak Ditemukan</h3>
                    <p className="empty-description">
                        {searchQuery ? 'Tidak ada data yang cocok dengan pencarian Anda.' : 'Belum ada data Karyawan.'}
                    </p>
                    <button className="btn btn-primary" onClick={() => setIsEditing(true)}>
                        <Plus size={16} style={{ marginRight: '8px' }} />
                        Tambah Karyawan Baru
                    </button>
                </div>
            );
        }

        return (
            <>
                <div className="table-header">
                    <div className="table-search">
                        <Search size={16} className="search-icon" />
                        <input
                            type="text"
                            placeholder="Cari Karyawan..."
                            className="form-input"
                            style={{ paddingLeft: '40px' }}
                            value={searchQuery}
                            readOnly
                        />
                    </div>
                    <button className="btn btn-primary" onClick={() => setIsEditing(true)}>
                        <Plus size={16} style={{ marginRight: '8px' }} />
                        Tambah Karyawan Baru
                    </button>
                </div>

                <div className="data-table-container">
                    <table className="data-table">
                        <thead>
                        <tr>
                            <th>Kode</th>
                            <th>Nama Departemen</th>
                            <th>Nama Karyawan</th>
                            <th>Nomor Handphone</th>
                            <th>Aksi</th>
                        </tr>
                        </thead>
                        <tbody>
                        {filteredData.map((item) => (
                            <tr key={item.id}>
                                <td><div className="cell-with-icon"><Building size={14} /><span>{item.kodeNPP || '-'}</span></div></td>
                                <td><strong>{item.nama || '-'}</strong></td>
                                <td><div className="cell-with-icon"><Users size={14} /><span>{item.employeeName}</span></div></td>
                                <td><div className="cell-with-icon"><Phone size={14} /><span>{item.phoneNumber}</span></div></td>
                                <td>
                                    <div className="table-actions">
                                        <button className="table-btn edit" onClick={() => handleEdit(item)}>
                                            <Edit2 size={14} /><span>Edit</span>
                                        </button>
                                        <button
                                            className="table-btn delete"
                                            onClick={() => handleDelete(item.id)}
                                            disabled={deleteMutation.isPending}
                                        >
                                            <Trash2 size={14} /><span>Hapus</span>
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
                        Menampilkan {filteredData.length} dari {employees.length} data Karyawan
                    </div>
                </div>
            </>
        );
    };

    return (
        <div className="tab-content-wrapper">
            {isEditing ? renderForm() : renderTable()}
        </div>
    );
}