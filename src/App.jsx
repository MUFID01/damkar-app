import { useState, useEffect, useRef } from "react";
import html2canvas from "html2canvas";
import * as XLSX from "xlsx";
import { simpanOffline, ambilSemuaLaporan, hapusLaporan } from "./db";

function App() {
  const [form, setForm] = useState({});
  const [coords, setCoords] = useState(null);
  const formRef = useRef();

  // AUTO SYNC SAAT ONLINE
  useEffect(() => {
    const syncData = async () => {
      if (navigator.onLine) {
        const data = await ambilSemuaLaporan();
        if (data.length > 0) {
          // for (let item of data) {
          //   await hapusLaporan(item.id);
          // }
          alert("Data offline berhasil disinkronkan");
        }
      }
    };

    window.addEventListener("online", syncData);
    syncData();
    return () => window.removeEventListener("online", syncData);
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const getLocation = () => {
    navigator.geolocation.getCurrentPosition((pos) => {
      setCoords({
        latitude: pos.coords.latitude,
        longitude: pos.coords.longitude,
      });
    });
  };

  const handleSubmit = async () => {
    await simpanOffline({ ...form, coords });
    alert("Laporan tersimpan OFFLINE");
  };

  const downloadJPG = async () => {
    const canvas = await html2canvas(formRef.current);
    const link = document.createElement("a");
    link.download = "laporan-damkar.jpg";
    link.href = canvas.toDataURL("image/jpeg");
    link.click();
  };

const exportExcel = async () => {
  const data = await ambilSemuaLaporan();

  if (data.length === 0) {
    alert("Belum ada data laporan");
    return;
  }

  const worksheet = XLSX.utils.json_to_sheet(data);
  const workbook = XLSX.utils.book_new();

  XLSX.utils.book_append_sheet(workbook, worksheet, "Laporan");

  XLSX.writeFile(workbook, "rekap-laporan-damkar.xlsx");
};

  return (
    <div style={{ padding: 20 }} ref={formRef}>
      <h2>Sistem Laporan Damkar</h2>

      {/* a */}
      <h4>Jenis Laporan</h4>
      <select name="jenis" onChange={handleChange}>
        <option>Jaya 65</option>
        <option>Animal Rescue</option>
        <option>Penyelamatan</option>
      </select>

      {/* b */}
      <h4>Hari & Tanggal</h4>
      <input type="date" name="tanggal" onChange={handleChange} />

      {/* c */}
      <h4>Waktu Menerima Laporan</h4>
      <input type="time" name="waktu_terima" onChange={handleChange} />

      {/* d */}
      <h4>Isi Laporan</h4>
      <textarea name="isi_laporan" onChange={handleChange} />

      {/* e */}
      <h4>Nama Pelapor</h4>
      <input name="nama_pelapor" onChange={handleChange} />

      {/* f */}
      <h4>Foto KTP/SIM Pelapor</h4>
      <input type="file" accept="image/*" capture="environment" />

      {/* g */}
      <h4>Alamat Lengkap Tempat Kejadian</h4>
      <input name="alamat" onChange={handleChange} />

      {/* h */}
      <h4>Regu Anggota Bertugas</h4>
      <input name="regu" onChange={handleChange} />

      {/* i */}
      <h4>Waktu Tiba di Lokasi</h4>
      <input type="time" name="waktu_tiba" onChange={handleChange} />

      {/* j */}
      <h4>Titik Koordinat</h4>
      <button onClick={getLocation}>Ambil GPS</button>

      {coords && (
        <p>
          Latitude: {coords.latitude} <br />
          Longitude: {coords.longitude}
        </p>
      )}

      {/* k */}
      <h4>Deskripsi Tindakan</h4>
      <textarea name="tindakan" onChange={handleChange} />

      {/* l */}
      <h4>Waktu Selesai Penanganan</h4>
      <input type="time" name="waktu_selesai" onChange={handleChange} />

      {/* m */}
      <h4>Kronologi Singkat</h4>
      <textarea name="kronologi" onChange={handleChange} />

      {/* n */}
      <h4>Perkiraan Kerugian</h4>
      <input name="kerugian" onChange={handleChange} />

      {/* o */}
      <h4>Kendala Penanganan</h4>
      <textarea name="kendala" onChange={handleChange} />

      {/* p */}
      <h4>Foto Situasi Kejadian</h4>
      <input type="file" accept="image/*" capture="environment" />

      {/* q */}
      <h4>Foto Hasil Penanganan</h4>
      <input type="file" accept="image/*" capture="environment" />

      <br /><br />

      <button onClick={handleSubmit}>Simpan Laporan</button>

      <br /><br />

      <button onClick={downloadJPG}>Download Struk JPG</button>

      <br /><br />

      <button onClick={exportExcel}>Export Rekap Excel</button>

    </div>
  );
}

export default App;
