new Vue({
  el: "#app",
  data: {
    // Membawa data dummy terstruktur sesuai dengan template dosen
    upbjjList: ["Jakarta", "Surabaya", "Makassar", "Padang", "Denpasar"],
    kategoriList: ["MK Wajib", "MK Pilihan", "Praktikum", "Problem-Based"],
    stok: [
      {
        kode: "EKMA4116",
        judul: "Pengantar Manajemen",
        kategori: "MK Wajib",
        upbjj: "Jakarta",
        lokasiRak: "R1-A3",
        harga: 65000,
        qty: 28,
        safety: 20,
        catatanHTML: "<em>Edisi 2024, cetak ulang</em>",
      },
      {
        kode: "EKMA4115",
        judul: "Pengantar Akuntansi",
        kategori: "MK Wajib",
        upbjj: "Jakarta",
        lokasiRak: "R1-A4",
        harga: 60000,
        qty: 7,
        safety: 15,
        catatanHTML: "<strong>Cover baru</strong>",
      },
      {
        kode: "BIOL4201",
        judul: "Biologi Umum (Praktikum)",
        kategori: "Praktikum",
        upbjj: "Surabaya",
        lokasiRak: "R3-B2",
        harga: 80000,
        qty: 12,
        safety: 10,
        catatanHTML: "Butuh <u>pendingin</u> untuk kit basah",
      },
      {
        kode: "FISIP4001",
        judul: "Dasar-Dasar Sosiologi",
        kategori: "MK Pilihan",
        upbjj: "Makassar",
        lokasiRak: "R2-C1",
        harga: 55000,
        qty: 2,
        safety: 8,
        catatanHTML: "Stok <i>menipis</i>, prioritaskan reorder",
      },
    ],
    // State Filter & Sorting
    filterUPBJJ: "",
    filterKategori: "",
    onlyLowStock: false,
    sortBy: "",

    // Model Form Tambah Data
    formBaru: {
      kode: "",
      judul: "",
      kategori: "",
      upbjj: "",
      lokasiRak: "",
      harga: 0,
      qty: 0,
      safety: 0,
      catatanHTML: "",
    },
  },

  computed: {
    // Indikator 4: Menggunakan Dependent Options tanpa Re-Compute Semua Filter
    availableKategori() {
      if (!this.filterUPBJJ) {
        return this.kategoriList;
      }
      // Dapatkan daftar kategori unik yang hanya tersedia pada UPBJJ yang dipilih saat ini
      const filteredByCity = this.stok.filter(
        (item) => item.upbjj === this.filterUPBJJ,
      );
      const categories = filteredByCity.map((item) => item.kategori);
      return [...new Set(categories)]; // Menghilangkan duplikat
    },

    // Core Engine Filtering & Sorting Data
    filteredStok() {
      let result = [...this.stok];

      // 1. Filter berdasar Kota UPBJJ
      if (this.filterUPBJJ) {
        result = result.filter((item) => item.upbjj === this.filterUPBJJ);
      }

      // 2. Filter berdasar Kategori Bahan Ajar
      if (this.filterKategori) {
        result = result.filter((item) => item.kategori === this.filterKategori);
      }

      // 3. Filter Stok Menipis/Kosong (qty < safety ATAU qty == 0)
      if (this.onlyLowStock) {
        result = result.filter(
          (item) => item.qty < item.safety || item.qty === 0,
        );
      }

      // 4. Pengurutan Data (Sorting)
      if (this.sortBy === "judul") {
        result.sort((a, b) => a.judul.localeCompare(b.judul));
      } else if (this.sortBy === "qty") {
        result.sort((a, b) => a.qty - b.qty);
      } else if (this.sortBy === "harga") {
        result.sort((a, b) => a.harga - b.harga);
      }

      return result;
    },
  },

  watch: {
    // Indikator 5: Watcher untuk memantau perubahan data kritis
    stok: {
      deep: true,
      handler(newVal) {
        // Mendeteksi jika ada stok bahan ajar yang menyentuh angka 0
        const outOfStockItems = newVal.filter((item) => item.qty === 0);
        if (outOfStockItems.length > 0) {
          console.warn(
            `Peringatan Logistik: Ada ${outOfStockItems.length} buku pelajaran dengan stok kosong!`,
          );
        }
      },
    },
    filterUPBJJ(newVal) {
      console.log(
        `Pengguna mengganti filter wilayah ke: ${newVal || "Semua Daerah"}`,
      );
    },
  },

  methods: {
    // Jalankan reset jika pilihan kota diganti agar dependent option sinkron
    handleUPBJJChange() {
      this.filterKategori = "";
    },
    resetFilter() {
      this.filterUPBJJ = "";
      this.filterKategori = "";
      this.onlyLowStock = false;
      this.sortBy = "";
    },
    tambahBahanAjar() {
      // Sederhana validasi kode duplikat
      const isDuplicate = this.stok.some(
        (item) => item.kode.toUpperCase() === this.formBaru.kode.toUpperCase(),
      );
      if (isDuplicate) {
        alert("Gagal! Kode mata kuliah sudah terdaftar di sistem.");
        return;
      }

      // Gabungkan data form ke dalam array list stok utama
      this.stok.push({
        ...this.formBaru,
        kode: this.formBaru.kode.toUpperCase(),
        catatanHTML: this.formBaru.catatanHTML || " Tidak ada catatan.",
      });

      alert("Berhasil! Data Stok Bahan Ajar baru telah ditambahkan.");
      this.resetForm();
    },
    hapusStok(kode) {
      if (confirm(`Apakah Anda yakin ingin menghapus data modul ${kode}?`)) {
        this.stok = this.stok.filter((item) => item.kode !== kode);
      }
    },
    resetForm() {
      this.formBaru = {
        kode: "",
        judul: "",
        kategori: "",
        upbjj: "",
        lokasiRak: "",
        harga: 0,
        qty: 0,
        safety: 0,
        catatanHTML: "",
      };
    },
  },
});
