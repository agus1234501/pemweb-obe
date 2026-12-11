/* Pemweb-OBE: integrasi REST API, autentikasi, CRUD, pencarian, dan pagination. */
const API_ALAT = "api/alats.php";
let inventoryItems = [];
let currentPage = 1;
let csrfToken = "";

function setText(selector, message) {
    const element = document.querySelector(selector);
    if (element) element.textContent = message;
}

async function readApiResponse(response) {
    const raw = await response.text();
    let result;
    try {
        result = raw ? JSON.parse(raw) : {};
    } catch (error) {
        throw new Error(`Server mengirim respons bukan JSON (HTTP ${response.status}). Periksa PHP error log.`);
    }
    if (!response.ok) {
        throw new Error(result.message || result.error || `Permintaan gagal (HTTP ${response.status}).`);
    }
    return result;
}

function secureHeaders(extra = {}) {
    const headers = { Accept: "application/json", ...extra };
    if (csrfToken) headers["X-CSRF-Token"] = csrfToken;
    return headers;
}

function getPageSize() {
    const select = document.querySelector("#per-page");
    const value = Number(select?.value || 5);
    return [5, 10, 20].includes(value) ? value : 5;
}

function renderInventaris() {
    const tbody = document.querySelector("#tabel-inventaris tbody");
    if (!tbody) return;

    const pageSize = getPageSize();
    const total = inventoryItems.length;
    const totalPages = Math.max(1, Math.ceil(total / pageSize));
    currentPage = Math.min(Math.max(1, currentPage), totalPages);
    const start = (currentPage - 1) * pageSize;
    const visibleItems = inventoryItems.slice(start, start + pageSize);
    tbody.replaceChildren();

    if (!visibleItems.length) {
        const row = document.createElement("tr");
        const cell = document.createElement("td");
        cell.colSpan = 6;
        cell.textContent = "Belum ada data inventaris.";
        row.appendChild(cell);
        tbody.appendChild(row);
    }

    visibleItems.forEach((item) => {
        const row = document.createElement("tr");
        [item.id, item.nama, item.kategori, item.jumlah, item.kondisi].forEach((value) => {
            const cell = document.createElement("td");
            cell.textContent = String(value ?? "");
            row.appendChild(cell);
        });

        const actionCell = document.createElement("td");
        const detailButton = document.createElement("button");
        detailButton.type = "button";
        detailButton.className = "btn btn-sm btn-info btn-detail";
        detailButton.dataset.id = String(item.id);
        detailButton.textContent = "Detail";

        const editButton = document.createElement("button");
        editButton.type = "button";
        editButton.className = "btn btn-sm btn-primary btn-edit";
        editButton.dataset.id = String(item.id);
        editButton.textContent = "Edit";

        const deleteButton = document.createElement("button");
        deleteButton.type = "button";
        deleteButton.className = "btn btn-sm btn-danger btn-hapus";
        deleteButton.dataset.id = String(item.id);
        deleteButton.textContent = "Hapus";
        actionCell.append(detailButton, " ", editButton, " ", deleteButton);
        row.appendChild(actionCell);
        tbody.appendChild(row);
    });

    const prev = document.querySelector("#btn-prev-page");
    const next = document.querySelector("#btn-next-page");
    if (prev) prev.disabled = currentPage <= 1;
    if (next) next.disabled = currentPage >= totalPages;
    setText("#pagination-info", `Halaman ${currentPage} dari ${totalPages} | ${total} data`);
}

async function loadAlatFromAPI() {
    const kategori = document.querySelector("#filter-kategori")?.value || "";
    const search = document.querySelector("#input-cari")?.value.trim() || "";
    const params = new URLSearchParams();
    if (kategori && kategori !== "Semua") params.set("kategori", kategori);
    if (search) params.set("search", search);

    try {
        const url = params.toString() ? `${API_ALAT}?${params.toString()}` : API_ALAT;
        const response = await fetch(url, { headers: secureHeaders() });
        const result = await readApiResponse(response);
        if (!result.success) throw new Error(result.message || "Data inventaris tidak dapat dimuat.");
        inventoryItems = Array.isArray(result.data) ? result.data : [];
        currentPage = 1;
        renderInventaris();
        setText("#form-status", `${result.total ?? inventoryItems.length} data inventaris dimuat.`);
    } catch (error) {
        inventoryItems = [];
        renderInventaris();
        setText("#form-status", error.message);
        console.error(error);
    }
}

function setupInventoryControls() {
    document.querySelector("#filter-kategori")?.addEventListener("change", loadAlatFromAPI);
    document.querySelector("#input-cari")?.addEventListener("input", () => {
        window.clearTimeout(window.__inventorySearchTimer);
        window.__inventorySearchTimer = window.setTimeout(loadAlatFromAPI, 250);
    });
    document.querySelector("#per-page")?.addEventListener("change", () => {
        currentPage = 1;
        renderInventaris();
    });
    document.querySelector("#btn-prev-page")?.addEventListener("click", () => {
        if (currentPage > 1) currentPage--;
        renderInventaris();
    });
    document.querySelector("#btn-next-page")?.addEventListener("click", () => {
        const pages = Math.max(1, Math.ceil(inventoryItems.length / getPageSize()));
        if (currentPage < pages) currentPage++;
        renderInventaris();
    });

    document.querySelector("#tabel-inventaris tbody")?.addEventListener("click", async (event) => {
        const button = event.target.closest("button[data-id]");
        if (!button) return;
        const id = Number(button.dataset.id);
        const item = inventoryItems.find((entry) => Number(entry.id) === id);
        if (!item) return;

        if (button.classList.contains("btn-detail")) {
            alert(`Detail Alat\nID: ${item.id}\nNama: ${item.nama}\nKategori: ${item.kategori}\nJumlah: ${item.jumlah}\nKondisi: ${item.kondisi}`);
            return;
        }

        if (button.classList.contains("btn-edit")) {
            if (!csrfToken) {
                alert("Login sebagai admin terlebih dahulu.");
                return;
            }
            const nama = prompt("Nama alat:", item.nama);
            if (nama === null) return;
            const kategori = prompt("Kategori (Elektronik, Mebel, Alat Tulis, Jaringan):", item.kategori);
            if (kategori === null) return;
            const jumlahText = prompt("Jumlah stok:", String(item.jumlah));
            if (jumlahText === null) return;
            const kondisi = prompt("Kondisi (Baik, Perlu Cek, Rusak):", item.kondisi);
            if (kondisi === null) return;
            const payload = { id, nama: nama.trim(), kategori: kategori.trim(), jumlah: Number(jumlahText), kondisi: kondisi.trim() };
            if (payload.nama.length < 3 || !Number.isInteger(payload.jumlah) || payload.jumlah < 0) {
                alert("Nama minimal 3 karakter dan jumlah harus bilangan bulat tidak negatif.");
                return;
            }
            try {
                const response = await fetch(API_ALAT, {
                    method: "PUT",
                    headers: secureHeaders({ "Content-Type": "application/json" }),
                    body: JSON.stringify(payload)
                });
                const result = await readApiResponse(response);
                alert(result.message || "Data berhasil diperbarui.");
                await loadAlatFromAPI();
            } catch (error) {
                alert(error.message);
            }
            return;
        }

        if (button.classList.contains("btn-hapus")) {
            if (!confirm(`Hapus inventaris "${item.nama}"?`)) return;
            try {
                const response = await fetch(`${API_ALAT}?id=${encodeURIComponent(id)}`, {
                    method: "DELETE",
                    headers: secureHeaders()
                });
                const result = await readApiResponse(response);
                setText("#form-status", result.message || "Data berhasil dihapus.");
                await loadAlatFromAPI();
            } catch (error) {
                alert(error.message);
            }
        }
    });
}

function setupInventoryForm() {
    const form = document.querySelector("#form-tambah-barang");
    if (!form) return;
    form.addEventListener("submit", async (event) => {
        event.preventDefault();
        const payload = {
            nama: document.querySelector("#input-nama")?.value.trim() || "",
            kategori: document.querySelector("#input-kategori")?.value || "",
            jumlah: Number(document.querySelector("#input-stok")?.value),
            kondisi: document.querySelector("#input-kondisi")?.value || "Baik"
        };
        if (!csrfToken) {
            setText("#form-status", "Login sebagai administrator sebelum menambah data.");
            return;
        }
        if (payload.nama.length < 3 || !payload.kategori || !Number.isInteger(payload.jumlah) || payload.jumlah < 0) {
            setText("#form-status", "Periksa kembali nama, kategori, dan jumlah alat.");
            return;
        }
        try {
            const response = await fetch(API_ALAT, {
                method: "POST",
                headers: secureHeaders({ "Content-Type": "application/json" }),
                body: JSON.stringify(payload)
            });
            const result = await readApiResponse(response);
            form.reset();
            setText("#form-status", result.message || "Data inventaris berhasil ditambahkan.");
            await loadAlatFromAPI();
        } catch (error) {
            setText("#form-status", error.message);
        }
    });
}

async function refreshAdminSession() {
    const logoutButton = document.querySelector("#btn-logout-admin");
    const loginForm = document.querySelector("#form-login-admin");
    const submitButton = loginForm?.querySelector('button[type="submit"]');
    try {
        const response = await fetch("api/me.php", { headers: { Accept: "application/json" } });
        const result = await readApiResponse(response);
        if (result.user) {
            csrfToken = result.csrf_token || "";
            setText("#admin-auth-message", `Berhasil login sebagai ${result.user.name || result.user.email || "admin"} (${result.user.role}).`);
            if (logoutButton) logoutButton.hidden = false;
            if (submitButton) submitButton.hidden = true;
        }
    } catch (error) {
        csrfToken = "";
        if (responseStatusUnauthorized(error)) setText("#admin-auth-message", "Silakan login sebagai administrator.");
    }
}

function responseStatusUnauthorized(error) {
    return /HTTP 401|Autentikasi diperlukan/i.test(error.message);
}

function setupAdminLogin() {
    const form = document.querySelector("#form-login-admin");
    const logoutButton = document.querySelector("#btn-logout-admin");
    form?.addEventListener("submit", async (event) => {
        event.preventDefault();
        const email = document.querySelector("#admin-email")?.value.trim() || "";
        const password = document.querySelector("#admin-password")?.value || "";
        try {
            const response = await fetch("api/login.php", {
                method: "POST",
                headers: { "Content-Type": "application/json", Accept: "application/json" },
                body: JSON.stringify({ email, password })
            });
            const result = await readApiResponse(response);
            csrfToken = result.csrf_token || "";
            setText("#admin-auth-message", `Berhasil login sebagai ${result.user.nama} (${result.user.role}).`);
            form.reset();
            if (logoutButton) logoutButton.hidden = false;
            const submitButton = form.querySelector('button[type="submit"]');
            if (submitButton) submitButton.hidden = true;
            await loadAlatFromAPI();
        } catch (error) {
            setText("#admin-auth-message", error.message);
        }
    });

    logoutButton?.addEventListener("click", async () => {
        try {
            const response = await fetch("api/logout.php", {
                method: "POST",
                headers: secureHeaders()
            });
            const result = await readApiResponse(response);
            csrfToken = "";
            setText("#admin-auth-message", result.message || "Sesi admin sudah berakhir.");
            logoutButton.hidden = true;
            const submitButton = form?.querySelector('button[type="submit"]');
            if (submitButton) submitButton.hidden = false;
            await loadAlatFromAPI();
        } catch (error) {
            setText("#admin-auth-message", error.message);
        }
    });
    refreshAdminSession();
}

async function loadPublicUsers() {
    const output = document.querySelector("#api-output");
    const message = document.querySelector("#api-message");
    if (!output || !message) return;
    const fallbackUsers = [
        { name: "Pengguna Demo 1", email: "demo1@example.test", company: { name: "Kelompok Praktikum" } },
        { name: "Pengguna Demo 2", email: "demo2@example.test", company: { name: "Pemrograman Web" } },
        { name: "Pengguna Demo 3", email: "demo3@example.test", company: { name: "Universitas" } }
    ];
    let users = fallbackUsers;
    try {
        const response = await fetch("https://jsonplaceholder.typicode.com/users");
        if (!response.ok) throw new Error("API publik tidak merespons.");
        users = await response.json();
        message.textContent = "Data ditampilkan dari API publik JSONPlaceholder.";
    } catch (error) {
        message.textContent = "Koneksi eksternal tidak tersedia. Menampilkan data contoh lokal.";
    }
    output.replaceChildren();
    users.slice(0, 6).forEach((user) => {
        const item = document.createElement("li");
        const name = document.createElement("strong");
        const email = document.createElement("p");
        const company = document.createElement("small");
        name.textContent = user.name || "Pengguna";
        email.textContent = user.email || "";
        company.textContent = user.company?.name || "";
        item.append(name, email, company);
        output.appendChild(item);
    });
}

function setupThemeToggle() {
    const button = document.querySelector("#btn-theme-toggle");
    if (!button) return;
    const savedTheme = localStorage.getItem("pemwebObeTheme") || "light";
    document.body.classList.toggle("dark-theme", savedTheme === "dark");
    button.addEventListener("click", () => {
        const dark = document.body.classList.toggle("dark-theme");
        localStorage.setItem("pemwebObeTheme", dark ? "dark" : "light");
    });
}

function setupContactForm() {
    const form = document.querySelector("#form-kontak");
    form?.addEventListener("submit", (event) => {
        event.preventDefault();
        const nama = form.querySelector("#nama")?.value.trim();
        const email = form.querySelector("#email")?.value.trim();
        const pesan = form.querySelector("#pesan")?.value.trim();
        if (!nama || !email || !pesan) {
            setText("#kontak-message", "Nama, email, dan pesan wajib diisi.");
            return;
        }
        setText("#kontak-message", "Form berhasil divalidasi. Pengiriman ke server belum diaktifkan.");
        form.reset();
    });
}

document.addEventListener("DOMContentLoaded", () => {
    setupThemeToggle();
    setupInventoryControls();
    setupInventoryForm();
    setupAdminLogin();
    setupContactForm();
    loadAlatFromAPI();
    loadPublicUsers();
});
