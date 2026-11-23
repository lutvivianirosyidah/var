// ===============================
// INFORMASI STRUKTUR BUMI
// ===============================

const earthInfo = {

    bumi: {
        title: "Bumi Utuh",
        text: "Bumi merupakan planet tempat tinggal manusia. Bumi memiliki beberapa lapisan utama, yaitu kerak, mantel, inti luar, dan inti dalam."
    },

    kerak: {
        title: "Kerak Bumi",
        text: "Kerak bumi adalah lapisan terluar Bumi. Lapisan ini tersusun dari batuan padat dan menjadi tempat kehidupan berlangsung."
    },

    mantel: {
        title: "Mantel Bumi",
        text: "Mantel merupakan lapisan di bawah kerak bumi. Lapisan ini sangat tebal dan tersusun dari batuan panas yang bergerak perlahan."
    },

    intiLuar: {
        title: "Inti Luar Bumi",
        text: "Inti luar Bumi tersusun terutama dari besi dan nikel cair. Pergerakannya berperan dalam pembentukan medan magnet Bumi."
    },

    intiDalam: {
        title: "Inti Dalam Bumi",
        text: "Inti dalam merupakan bagian terdalam Bumi yang tersusun terutama dari besi dan nikel padat akibat tekanan yang sangat tinggi."
    }

};

// ===============================
// DAFTAR MODEL STRUKTUR BUMI
// ===============================

const models = {

    bumi: "earthModel",
    kerak: "kerakModel",
    mantel: "mantelModel",
    intiLuar: "intiLuarModel",
    intiDalam: "intiDalamModel"

};

// ===============================
// MENAMPILKAN STRUKTUR BUMI
// ===============================

function showInfo(layer) {

    // Sembunyikan semua model
    hideAllModels();

    // Ambil model yang dipilih
    const selectedModel = document.getElementById(models[layer]);

    // Tampilkan model
    if (selectedModel) {
        selectedModel.setAttribute("visible", true);
    }

    // Tampilkan informasi
    document.getElementById("info-title").innerText =
        earthInfo[layer].title;

    document.getElementById("info-text").innerText =
        earthInfo[layer].text;

    document.getElementById("info-panel")
        .classList.remove("hidden");

}

// ===============================
// MENU FENOMENA ALAM
// ===============================

function openNaturalMenu() {

    // Sembunyikan menu Struktur Bumi
    document.getElementById("earth-menu")
        .classList.add("hidden");

    // Tampilkan menu Fenomena Alam
    document.getElementById("natural-menu")
        .classList.remove("hidden");

    // Tutup panel informasi
    closeInfo();

    // Sembunyikan semua model
    hideAllModels();

}

// ===============================
// KEMBALI KE STRUKTUR BUMI
// ===============================

function backToEarthMenu() {

    // Sembunyikan menu Fenomena Alam
    document.getElementById("natural-menu")
        .classList.add("hidden");

    // Tampilkan menu Struktur Bumi
    document.getElementById("earth-menu")
        .classList.remove("hidden");

    // Tutup panel informasi
    closeInfo();

    // Sembunyikan semua model
    hideAllModels();

    // Tampilkan kembali Bumi Utuh
    const earth = document.getElementById("earthModel");

    if (earth) {
        earth.setAttribute("visible", true);
    }

}

// ===============================
// INFORMASI FENOMENA ALAM
// ===============================

const naturalInfo = {

    gunung: {
        title: "🌋 Gunung Meletus",
        text: "Gunung meletus merupakan peristiwa keluarnya magma, gas, abu vulkanik, dan material lainnya dari dalam Bumi melalui saluran vulkanik. Letusan dapat terjadi akibat tekanan yang meningkat di dalam magma."
    },

    tsunami: {
        title: "🌊 Tsunami",
        text: "Tsunami merupakan gelombang laut besar yang dapat terjadi akibat gangguan di dasar laut, seperti gempa bumi bawah laut. Gelombang tsunami dapat bergerak menuju daratan dan menyebabkan kerusakan."
    },

    gempa: {
        title: "🌍 Gempa Bumi",
        text: "Gempa bumi merupakan getaran pada permukaan Bumi akibat pelepasan energi dari dalam Bumi. Gempa dapat disebabkan oleh pergerakan lempeng tektonik maupun aktivitas vulkanik."
    },

    banjir: {
        title: "🌧️ Banjir",
        text: "Banjir merupakan peristiwa ketika air menggenangi wilayah daratan yang biasanya kering. Banjir dapat disebabkan oleh hujan deras, luapan sungai, atau berkurangnya kemampuan tanah menyerap air."
    }

};

// ===============================
// MENAMPILKAN GUNUNG
// ===============================

function showVolcano() {

    // Sembunyikan semua model terlebih dahulu
    hideAllModels();

    // Ambil model gunung
    const volcano = document.getElementById("volcanoModel");

    // Periksa apakah model ditemukan
    if (!volcano) {

        console.error("Model gunung tidak ditemukan!");

        alert("Model gunung tidak ditemukan. Periksa index.html.");

        return;

    }

    // Tampilkan model gunung
    volcano.setAttribute("visible", true);

    // Tampilkan informasi Gunung Meletus
    document.getElementById("info-title").innerText =
        naturalInfo.gunung.title;

    document.getElementById("info-text").innerText =
        naturalInfo.gunung.text;

    document.getElementById("info-panel")
        .classList.remove("hidden");

    // Cek apakah model berhasil dimuat
    volcano.addEventListener("model-loaded", function () {

        console.log("🌋 MODEL GUNUNG BERHASIL DIMUAT!");

    }, { once: true });

    // Cek jika model gagal dimuat
    volcano.addEventListener("model-error", function () {

        console.error("Model gunung gagal dimuat!");

        alert("Model gunung gagal dimuat. Periksa file gunung.glb.");

    }, { once: true });

}

// ===============================
// MENAMPILKAN INFORMASI FENOMENA
// ===============================

function showNaturalInfo(type) {

    // Sembunyikan semua model
    hideAllModels();

    // Ambil informasi
    const info = naturalInfo[type];

    if (!info) {
        return;
    }

    // Tampilkan informasi
    document.getElementById("info-title").innerText =
        info.title;

    document.getElementById("info-text").innerText =
        info.text;

    document.getElementById("info-panel")
        .classList.remove("hidden");

}

// ===============================
// MENYEMBUNYIKAN SEMUA MODEL
// ===============================

function hideAllModels() {

    const allModelIds = [

        "earthModel",
        "kerakModel",
        "mantelModel",
        "intiLuarModel",
        "intiDalamModel",
        "volcanoModel"

    ];

    allModelIds.forEach(function(id) {

        const model = document.getElementById(id);

        if (model) {

            model.setAttribute("visible", false);

        }

    });

}

// ===============================
// MENUTUP PANEL INFORMASI
// ===============================

function closeInfo() {

    document.getElementById("info-panel")
        .classList.add("hidden");

}
// ===============================
// INTRO SCREEN
// ===============================

function startExplorer() {

    const intro = document.getElementById("intro-screen");

    // Animasi keluar intro
    intro.classList.add("intro-exit");

    // Tunggu animasi selesai
    setTimeout(function() {

        intro.style.display = "none";

        // Tampilkan menu Struktur Bumi
        document.getElementById("earth-menu")
            .classList.remove("hidden");

    }, 800);

}