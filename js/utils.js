/**
 * Menghitung total jumlah barang dari array objek
 */
export function hitungTotal(items) {
    if (!Array.isArray(items)) {
        throw new TypeError("Data harus berupa array");
    }

    return items.reduce(
        (total, item) => total + (item.jumlah || 0),
        0
    );
}


/**
 * Memfilter inventaris berdasarkan kondisi
 */
export function filterBerdasarkanKondisi(items, kondisi) {
    if (!Array.isArray(items)) {
        throw new TypeError("Data harus berupa array");
    }

    if (!kondisi || kondisi === "Semua") {
        return items;
    }

    return items.filter(
        item =>
            item.kondisi &&
            item.kondisi.toLowerCase() === kondisi.toLowerCase()
    );
}


/**
 * Format teks menjadi Capital Case
 */
export function formatCapitalCase(str) {
    if (typeof str !== "string") return "";

    return str
        .toLowerCase()
        .split(" ")
        .map(
            word =>
                word.charAt(0).toUpperCase() +
                word.slice(1)
        )
        .join(" ");
}


/**
 * Mencari barang berdasarkan nama
 */
export function cariBarangMelaluiNama(items, nama) {
    if (!Array.isArray(items)) {
        throw new TypeError("Data harus berupa array");
    }

    if (typeof nama !== "string") {
        return undefined;
    }

    return items.find(
        item =>
            item.nama.toLowerCase() ===
            nama.toLowerCase()
    );
}


/**
 * Mengambil daftar nama barang
 */
export function ambilDaftarNama(items) {
    if (!Array.isArray(items)) {
        throw new TypeError("Data harus berupa array");
    }

    return items.map(item => item.nama);
}


/**
 * Memfilter inventaris berdasarkan kategori
 */
export function filterBerdasarkanKategori(
    items,
    kategori
) {
    if (!Array.isArray(items)) {
        throw new TypeError("Data harus berupa array");
    }

    if (!kategori || kategori === "Semua") {
        return items;
    }

    return items.filter(
        item =>
            item.kategori &&
            item.kategori.toLowerCase() ===
                kategori.toLowerCase()
    );
}


/* ==========================================
   VALIDASI FORM DATA ALAT
   ========================================== */

export function validateForm(data) {

    const errors = {};

    const nama =
        String(data.nama ?? "").trim();

    const kategori =
        String(data.kategori ?? "").trim();

    const jumlah =
        String(data.jumlah ?? "").trim();

    const kondisi =
        String(data.kondisi ?? "").trim();

    const tanggal =
        String(data.tanggal ?? "").trim();


    // ======================================
    // VALIDASI NAMA
    // ======================================

    if (!nama) {

        errors.nama =
            "Nama alat wajib diisi.";

    } else if (nama.length < 3) {

        errors.nama =
            "Nama alat tidak valid. Minimal 3 karakter.";

    }


    // ======================================
    // VALIDASI KATEGORI
    // ======================================

    const kategoriTersedia = [
        "Jaringan",
        "Elektronika",
        "Komputer"
    ];

    if (!kategori) {

        errors.kategori =
            "Kategori wajib dipilih.";

    } else if (
        !kategoriTersedia.includes(kategori)
    ) {

        errors.kategori =
            "Kategori tidak valid. Pilih kategori yang tersedia.";

    }


    // ======================================
    // VALIDASI JUMLAH
    // ======================================

    if (!jumlah) {

        errors.jumlah =
            "Jumlah wajib diisi.";

    } else if (
        !/^\d+$/.test(jumlah) ||
        Number(jumlah) < 0
    ) {

        errors.jumlah =
            "Jumlah tidak valid. Masukkan bilangan bulat 0 atau lebih.";

    }


    // ======================================
    // VALIDASI KONDISI
    // ======================================

    const kondisiTersedia = [
        "Baik",
        "Perlu Cek",
        "Rusak"
    ];

    if (!kondisi) {

        errors.kondisi =
            "Kondisi wajib dipilih.";

    } else if (
        !kondisiTersedia.includes(kondisi)
    ) {

        errors.kondisi =
            "Kondisi tidak valid. Pilih kondisi yang tersedia.";

    }


    // ======================================
    // VALIDASI TANGGAL
    // ======================================

    if (!tanggal) {

        errors.tanggal =
            "Tanggal perolehan wajib diisi.";

    } else if (
        !/^\d{4}-\d{2}-\d{2}$/.test(tanggal)
    ) {

        errors.tanggal =
            "Format tanggal tidak valid.";

    } else {

        const tanggalInput =
            new Date(`${tanggal}T00:00:00`);

        const sekarang =
            new Date();

        const tahun =
            sekarang.getFullYear();

        const bulan =
            String(
                sekarang.getMonth() + 1
            ).padStart(2, "0");

        const hari =
            String(
                sekarang.getDate()
            ).padStart(2, "0");

        const tanggalHariIni =
            `${tahun}-${bulan}-${hari}`;


        // ======================================
        // LATIHAN NOMOR 1
        // TANGGAL TIDAK BOLEH MELEBIHI HARI INI
        // ======================================

        if (tanggal > tanggalHariIni) {

            errors.tanggal =
                "Tanggal perolehan tidak boleh melebihi tanggal hari ini.";

        } else if (
            Number.isNaN(
                tanggalInput.getTime()
            )
        ) {

            errors.tanggal =
                "Tanggal tidak valid.";

        }

    }


    return errors;
}


