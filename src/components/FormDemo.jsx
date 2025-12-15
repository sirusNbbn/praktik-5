// FormDemo.jsx

import React, { useState } from 'react';

const FormDemo = () => {
  // 1. State untuk semua data formulir dalam satu objek
  const [formData, setFormData] = useState({
    nama: '',
    email: '',
    password: '',
    usia: '',
    semester: '1',
    jurusan: '',
    gender: '',
    setuju: false,
  });

  // 2. State untuk melacak error validasi
  const [errors, setErrors] = useState({});

  // 3. State untuk melacak field mana yang sudah "disentuh" (blur)
  const [touched, setTouched] = useState({});

  // 4. State untuk pesan sukses global
  const [globalAlert, setGlobalAlert] = useState(false);

  // --- Handlers ---

  // Handle perubahan untuk SEMUA input
  const handleChange = (event) => {
    const { name, value, type, checked } = event.target;
    
    // Gunakan 'checked' jika tipenya checkbox, selain itu gunakan 'value'
    const newValue = type === 'checkbox' ? checked : value;

    setFormData(prevData => ({
      ...prevData,
      [name]: newValue,
    }));

    // Hapus error untuk field ini saat user mulai mengetik lagi
    if (errors[name]) {
      setErrors(prevErrors => ({
        ...prevErrors,
        [name]: null,
      }));
    }
  };

  // Handle "blur" (ketika user klik di luar input)
  // Ini akan menandai field sebagai "touched"
  const handleBlur = (event) => {
    const { name } = event.target;
    setTouched(prevTouched => ({
      ...prevTouched,
      [name]: true,
    }));
    // Jalankan validasi parsial saat blur (opsional, tapi bagus)
    validateForm(formData); 
  };

  // --- Validasi ---
  const validateForm = (data) => {
    const newErrors = {};

    // Validasi Nama
    if (!data.nama) {
      newErrors.nama = 'Nama lengkap harus diisi';
    } else if (data.nama.length < 3) {
      newErrors.nama = 'Nama minimal 3 karakter';
    }

    // Validasi Email
    if (!data.email) {
      newErrors.email = 'Email harus diisi';
    } else if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,4}$/i.test(data.email)) {
      newErrors.email = 'Format email tidak valid';
    }

    // Validasi Password
    if (!data.password) {
      newErrors.password = 'Password harus diisi';
    } else if (data.password.length < 6) {
      newErrors.password = 'Password minimal 6 karakter';
    }

    // Validasi Usia
    if (!data.usia) {
      newErrors.usia = 'Usia harus diisi';
    } else if (isNaN(data.usia) || data.usia < 17 || data.usia > 60) {
      newErrors.usia = 'Usia harus antara 17 s/d 60 tahun';
    }
    
    // Validasi Jurusan
    if (!data.jurusan) {
      newErrors.jurusan = 'Jurusan harus dipilih';
    }

    // Validasi Gender
    if (!data.gender) {
      newErrors.gender = 'Jenis kelamin harus dipilih';
    }

    setErrors(newErrors);
    // Return true jika tidak ada error (Object.keys(newErrors).length === 0)
    return Object.keys(newErrors).length === 0;
  };
  
  // Handle Submit Form
  const handleSubmit = (event) => {
    event.preventDefault(); // Mencegah refresh halaman
    
    // Tandai semua field sebagai "touched" agar semua error muncul
    setTouched({
        nama: true, email: true, password: true, usia: true,
        jurusan: true, gender: true
    });

    if (validateForm(formData)) {
      // Jika valid, tampilkan data (di dunia nyata, kirim ke API)
      console.log('Form Data Valid:', formData);
      setGlobalAlert(true);
      // Set timeout untuk hapus alert
      setTimeout(() => {
         setGlobalAlert(false);
      }, 3000); // 3 detik
      
      resetForm();
    } else {
      // Jika tidak valid
      console.log('Form Data Invalid');
      // (Bisa ditambahkan setGlobalAlert(false) atau logic untuk pesan error)
    }
  };

  // --- Fungsi Tambahan ---

  // Reset Form
  const resetForm = () => {
    setFormData({
      nama: '',
      email: '',
      password: '',
      usia: '',
      semester: '1',
      jurusan: '',
      gender: '',
      setuju: false,
    });
    setErrors({});
    setTouched({});
  };

  // Helper function untuk cek apakah error harus ditampilkan
  // Error hanya tampil jika field sudah "touched" DAN ada error-nya
  const isError = (fieldName) => {
    return errors[fieldName] && touched[fieldName];
  };

  return (
    <div className="form-demo">
      <h2>Form Validasi Lengkap</h2>
      
      {globalAlert && (
        <div className="success-message">
          Formulir berhasil dikirim. Data sudah tersimpan.
        </div>
      )}

      <form onSubmit={handleSubmit} onReset={resetForm}>
        {/* Nama Lengkap */}
        <div className="form-group">
          <label htmlFor="nama" className="form-label">
            Nama Lengkap
          </label>
          <input
            type="text"
            id="nama"
            name="nama"
            value={formData.nama}
            onChange={handleChange}
            onBlur={handleBlur}
            className={`form-input ${isError('nama') ? 'error' : ''}`}
            placeholder="Masukkan Nama Lengkap"
          />
          {isError('nama') && <span className="error-text">{errors.nama}</span>}
        </div>

        {/* Email */}
        <div className="form-group">
          <label htmlFor="email" className="form-label">
            Email
          </label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            onBlur={handleBlur}
            className={`form-input ${isError('email') ? 'error' : ''}`}
            placeholder="contoh@email.com"
          />
          {isError('email') && <span className="error-text">{errors.email}</span>}
        </div>

        {/* Password */}
        <div className="form-group">
          <label htmlFor="password" className="form-label">
            Password
          </label>
          <input
            type="password"
            id="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            onBlur={handleBlur}
            className={`form-input ${isError('password') ? 'error' : ''}`}
            placeholder="Minimal 6 karakter"
          />
          {isError('password') && <span className="error-text">{errors.password}</span>}
        </div>

        {/* Usia */}
        <div className="form-group">
          <label htmlFor="usia" className="form-label">
            Usia
          </label>
          <input
            type="number"
            id="usia"
            name="usia"
            value={formData.usia}
            onChange={handleChange}
            onBlur={handleBlur}
            className={`form-input ${isError('usia') ? 'error' : ''}`}
            placeholder="17 - 60"
            min="17"
            max="60"
          />
          {isError('usia') && <span className="error-text">{errors.usia}</span>}
        </div>

        {/* Gender */}
        <div className="form-group">
          <label className="form-label">Jenis Kelamin</label>
          <div className="radio-group">
            <label className="radio-label">
              <input
                type="radio"
                name="gender"
                value="Laki-laki"
                checked={formData.gender === 'Laki-laki'}
                onChange={handleChange}
                onBlur={handleBlur}
              />
              Laki-laki
            </label>
            <label className="radio-label">
              <input
                type="radio"
                name="gender"
                value="Perempuan"
                checked={formData.gender === 'Perempuan'}
                onChange={handleChange}
                onBlur={handleBlur}
              />
              Perempuan
            </label>
          </div>
          {isError('gender') && <span className="error-text">{errors.gender}</span>}
        </div>

        {/* Jurusan */}
        <div className="form-group">
          <label htmlFor="jurusan" className="form-label">
            Jurusan
          </label>
          <select
            id="jurusan"
            name="jurusan"
            value={formData.jurusan}
            onChange={handleChange}
            onBlur={handleBlur}
            className={`form-input form-select ${isError('jurusan') ? 'error' : ''}`}
          >
            <option value="">Pilih Jurusan</option>
            <option value="Teknik Informatika">Teknik Informatika</option>
            <option value="Sistem Informasi">Sistem Informasi</option>
            <option value="Desain Komunikasi Visual">Desain Komunikasi Visual</option>
            <option value="Bisnis Digital">Bisnis Digital</option>
          </select>
          {isError('jurusan') && <span className="error-text">{errors.jurusan}</span>}
        </div>

        {/* Semester */}
        <div className="form-group">
          <label htmlFor="semester" className="form-label">
            Semester
          </label>
          <select
            id="semester"
            name="semester"
            value={formData.semester}
            onChange={handleChange}
            className="form-input form-select"
          >
            {
              [1, 2, 3, 4, 5, 6, 7, 8].map((sem) => (
                <option key={sem} value={sem.toString()}>
                  Semester {sem}
                </option>
              ))
            }
          </select>
        </div>

        {/* Checkbox */}
        <div className="form-group checkbox-group">
          <input
            type="checkbox"
            id="setuju"
            name="setuju"
            checked={formData.setuju}
            onChange={handleChange}
            className="form-checkbox"
          />
          <label htmlFor="setuju" className="checkbox-label">
            Saya ingin berlangganan newsletter
          </label>
        </div>
        
        {/* Form Buttons */}
        <div className="form-buttons">
          <button type="submit" className="btn btn-primary">
            Daftar
          </button>
          <button type="reset" className="btn btn-secondary">
            Reset
          </button>
        </div>
      </form>
      
      {/* Form Data Preview */}
      <div className="form-data-preview">
        <h3>Form Data (Live)</h3>
        <pre>{JSON.stringify(formData, null, 2)}</pre>
      </div>
    </div>
  );
};

export default FormDemo;