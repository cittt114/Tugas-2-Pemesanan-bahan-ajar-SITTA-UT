new Vue({
  el: "#app",
  data: {
    pengirimanList: [
      { kode: "REG", nama: "Reguler (3-5 hari)" },
      { kode: "EXP", nama: "Ekspres (1-2 hari)" },
    ],
    paket: [
      {
        kode: "PAKET-UT-001",
        nama: "PAKET IPS Dasar",
        isi: ["EKMA4116", "EKMA4115"],
        harga: 120000,
      },
      {
        kode: "PAKET-UT-002",
        nama: "PAKET IPA Dasar",
        isi: ["BIOL4201", "FISIP4001"],
        harga: 140000,
      },
    ],

    // Menyimpan id DO yang saat ini dipilih pengguna untuk dilacak detail perjalanannya
    activeDO: "DO2025-001",

    // Struktur Data Master Pelacakan Utama
    listTracking: {
      "DO2025-001": {
        nim: "123456789",
        nama: "Rina Wulandari",
        ekspedisi: "Reguler (3-5 hari)",
        tanggalKirim: "2025-08-25",
        paket: "PAKET-UT-001",
        total: 120000,
        status: "Dalam Perjalanan", // Penambahan Status Paket bawaan Rina
        perjalanan: [
          // Array log perjalanan bawaan milik Rina
          {
            waktu: "2025-08-25 10:12:20",
            keterangan: "Penerimaan di Loket: TANGSEL",
          },
          { waktu: "2025-08-25 14:07:56", keterangan: "Tiba di Hub: JAKSEL" },
          {
            waktu: "2025-08-26 08:44:01",
            keterangan: "Diteruskan ke Kantor Tujuan",
          },
        ],
      },
    },

    selectedPaketKode: "",
    detailPaket: null,

    formDO: {
      nim: "",
      nama: "",
      ekspedisi: "",
      tanggalKirim: new Date().toISOString().split("T")[0],
    },
  },

  computed: {
    // Otomatisasi generate ID No DO Baru
    generatedDONumber() {
      const currentYear = new Date().getFullYear();
      const keys = Object.keys(this.listTracking);

      let nextSequence = 1;
      if (keys.length > 0) {
        const lastKey = keys[keys.length - 1]; // Mengambil nomor terakhir
        const parts = lastKey.split("-");
        if (parts.length === 2) {
          nextSequence = parseInt(parts[1]) + 1;
        }
      }

      const formattedSeq = String(nextSequence).padStart(3, "0");
      return `DO${currentYear}-${formattedSeq}`;
    },
  },

  methods: {
    updatePaketDetail() {
      this.detailPaket =
        this.paket.find((p) => p.kode === this.selectedPaketKode) || null;
    },

    pilihPelacakan(keyId) {
      // Mengubah target DO yang ingin diinspeksi jalurnya saat tombol Lacak diklik
      this.activeDO = keyId;
    },

    simpanDO() {
      if (!this.detailPaket) {
        alert("Silakan tentukan paket pilihan terlebih dahulu.");
        return;
      }

      const doId = this.generatedDONumber;

      // Memasukkan entri DO Baru dengan default status "Diproses" dan list perjalanan kosong []
      this.$set(this.listTracking, doId, {
        nim: this.formDO.nim,
        nama: this.formDO.nama,
        ekspedisi: this.formDO.ekspedisi,
        tanggalKirim: this.formDO.tanggalKirim,
        paket: this.selectedPaketKode,
        total: this.detailPaket.harga,
        status: "Diproses",
        perjalanan: [],
      });

      // Otomatis fokuskan pelacakan aktif ke data yang baru saja kamu input
      this.activeDO = doId;

      alert(
        `Sukses! Slip Dokumen Jalan ${doId} berhasil disimpan ke sistem logistik.`,
      );
      this.resetForm();
    },

    resetForm() {
      this.formDO.nim = "";
      this.formDO.nama = "";
      this.formDO.ekspedisi = "";
      this.formDO.tanggalKirim = new Date().toISOString().split("T")[0];
      this.selectedPaketKode = "";
      this.detailPaket = null;
    },
  },
});
