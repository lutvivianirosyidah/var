
// =====================================
// INFORMASI STRUKTUR BUMI
// =====================================

const earthInfo = {
    bumi: {
        title: "🌎 Bumi Utuh",
        text: "Bumi merupakan planet tempat tinggal manusia. Bumi memiliki beberapa lapisan utama, yaitu kerak, mantel, inti luar, dan inti dalam."
    },

    kerak: {
        title: "🪨 Kerak Bumi",
        text: "Kerak bumi adalah lapisan terluar Bumi. Lapisan ini tersusun dari batuan padat dan menjadi tempat kehidupan berlangsung."
    },

    mantel: {
        title: "🔥 Mantel Bumi",
        text: "Mantel merupakan lapisan di bawah kerak bumi. Lapisan ini sangat tebal dan tersusun dari batuan panas yang bergerak perlahan."
    },

    intiLuar: {
        title: "🧲 Inti Luar Bumi",
        text: "Inti luar Bumi tersusun terutama dari besi dan nikel cair. Pergerakannya berperan dalam pembentukan medan magnet Bumi."
    },

    intiDalam: {
        title: "💎 Inti Dalam Bumi",
        text: "Inti dalam merupakan bagian terdalam Bumi yang tersusun terutama dari besi dan nikel padat akibat tekanan yang sangat tinggi."
    }
};


// =====================================
// MODEL STRUKTUR BUMI
// =====================================

const models = {
    bumi: "earthModel",
    kerak: "kerakModel",
    mantel: "mantelModel",
    intiLuar: "intiLuarModel",
    intiDalam: "intiDalamModel"
};


// =====================================
// INFORMASI PEMANDANGAN ALAM
// =====================================

const landscapeInfo = {
    pantai: {
        title: "🏝️ Pantai",
        text: "Pantai merupakan wilayah pertemuan antara daratan dan lautan. Pantai memiliki pasir, air laut, dan berbagai ekosistem yang menjadi habitat makhluk hidup."
    },

    pegunungan: {
        title: "⛰️ Pegunungan",
        text: "Pegunungan merupakan kumpulan gunung yang membentuk wilayah dengan ketinggian berbeda-beda. Pegunungan memiliki udara yang relatif sejuk serta berbagai jenis tumbuhan dan hewan."
    },

    hutan: {
        title: "🌳 Hutan",
        text: "Hutan merupakan kawasan yang ditumbuhi berbagai jenis pepohonan dan tumbuhan. Hutan menjadi habitat bagi banyak hewan serta berperan penting dalam menjaga keseimbangan lingkungan."
    },

    airTerjun: {
        title: "🏞️ Air Terjun",
        text: "Air terjun merupakan aliran air yang jatuh dari ketinggian menuju bagian yang lebih rendah. Air terjun biasanya terbentuk di wilayah sungai atau perbukitan."
    }
};


// =====================================
// MODEL PEMANDANGAN ALAM
// =====================================

const landscapeModels = {
    pantai: "pantaiModel",
    pegunungan: "pegununganModel",
    hutan: "hutanModel",
    airTerjun: "airTerjunModel"
};


// =====================================
// DAFTAR SEMUA MODEL
// =====================================

const allModelIds = [
    "earthModel",
    "kerakModel",
    "mantelModel",
    "intiLuarModel",
    "intiDalamModel",
    "pantaiModel",
    "pegununganModel",
    "hutanModel",
    "airTerjunModel"
];


// =====================================
// FUNGSI BANTUAN
// =====================================

function getElement(id) {
    const element = document.getElementById(id);

    if (!element) {
        console.error("Elemen tidak ditemukan:", id);
    }

    return element;
}


// =====================================
// MENYEMBUNYIKAN SEMUA MODEL
// =====================================

function hideAllModels() {
    allModelIds.forEach(function(id) {
        const model = document.getElementById(id);

        if (model) {
            model.setAttribute("visible", false);
        }
    });
}


// =====================================
// MENAMPILKAN MODEL PILIHAN
// =====================================

function showModel(modelId) {
    hideAllModels();

    const selectedModel = getElement(modelId);

    if (!selectedModel) {
        return false;
    }

    selectedModel.setAttribute("visible", true);

    console.log("Model ditampilkan:", modelId);

    return true;
}


// =====================================
// MENAMPILKAN PANEL INFORMASI
// =====================================

function displayInfo(info) {
    const title = getElement("info-title");
    const text = getElement("info-text");
    const panel = getElement("info-panel");

    if (!title || !text || !panel) {
        return;
    }

    title.innerText = info.title;
    text.innerText = info.text;

    panel.classList.remove("hidden");
}


// =====================================
// MENAMPILKAN STRUKTUR BUMI
// =====================================

function showInfo(layer) {
    const info = earthInfo[layer];
    const modelId = models[layer];

    if (!info || !modelId) {
        console.error("Informasi struktur Bumi tidak ditemukan:", layer);
        return;
    }

    const success = showModel(modelId);

    if (!success) {
        return;
    }

    displayInfo(info);
    playSound("success");
}


// =====================================
// MEMBUKA MENU PEMANDANGAN ALAM
// =====================================

function openLandscapeMenu() {
    const earthMenu = getElement("earth-menu");
    const landscapeMenu = getElement("landscape-menu");

    if (!earthMenu || !landscapeMenu) {
        return;
    }

    earthMenu.classList.add("hidden");
    landscapeMenu.classList.remove("hidden");

    closeInfo();
    hideAllModels();

    playSound("success");
}


// =====================================
// KEMBALI KE MENU STRUKTUR BUMI
// =====================================

function backToEarthMenu() {
    const earthMenu = getElement("earth-menu");
    const landscapeMenu = getElement("landscape-menu");

    if (!earthMenu || !landscapeMenu) {
        return;
    }

    landscapeMenu.classList.add("hidden");
    earthMenu.classList.remove("hidden");

    closeInfo();

    showModel("earthModel");

    playSound("back");
}


// =====================================
// MENAMPILKAN PEMANDANGAN ALAM
// =====================================

function showLandscape(type) {
    const info = landscapeInfo[type];
    const modelId = landscapeModels[type];

    if (!info || !modelId) {
        console.error("Pemandangan tidak ditemukan:", type);
        return;
    }

    const success = showModel(modelId);

    if (!success) {
        alert("Model pemandangan belum tersedia di index.html.");
        return;
    }

    displayInfo(info);

    playSound("success");

    console.log("Pemandangan ditampilkan:", type);
}


// =====================================
// MENUTUP PANEL INFORMASI
// =====================================

function closeInfo() {
    const panel = document.getElementById("info-panel");

    if (panel) {
        panel.classList.add("hidden");
    }
}


// =====================================
// MEMULAI EKSPLORASI
// =====================================

function startExplorer() {
    const intro = getElement("intro-screen");
    const earthMenu = getElement("earth-menu");

    if (!intro || !earthMenu) {
        return;
    }

    playSound("success");

    intro.classList.add("intro-exit");

    setTimeout(function() {
        intro.style.display = "none";

        earthMenu.classList.remove("hidden");

        // Tampilkan model Bumi sebagai tampilan awal
        showModel("earthModel");

    }, 800);
}


// =====================================
// CEK PEMUATAN MODEL 3D
// =====================================

document.addEventListener("DOMContentLoaded", function() {

    allModelIds.forEach(function(id) {
        const model = document.getElementById(id);

        if (!model) {
            console.warn("Elemen model belum ditemukan:", id);
            return;
        }

        model.addEventListener("model-loaded", function() {
            console.log("MODEL BERHASIL DIMUAT:", id);
        });

        model.addEventListener("model-error", function(event) {
            console.error(
                "MODEL GAGAL DIMUAT:",
                id,
                event.detail
            );
        });
    });

    console.log("Earth Explorer AR siap digunakan!");
});


// =====================================
// SOUND EFFECT
// =====================================

let audioContext = null;

function playSound(type = "click") {
    try {
        const AudioContextClass =
            window.AudioContext || window.webkitAudioContext;

        if (!AudioContextClass) {
            return;
        }

        if (!audioContext) {
            audioContext = new AudioContextClass();
        }

        if (audioContext.state === "suspended") {
            audioContext.resume();
        }

        const sounds = {
            click: {
                start: 650,
                end: 420,
                duration: 0.09
            },

            success: {
                start: 520,
                end: 850,
                duration: 0.18
            },

            back: {
                start: 450,
                end: 300,
                duration: 0.12
            }
        };

        const sound = sounds[type] || sounds.click;

        const oscillator = audioContext.createOscillator();
        const gain = audioContext.createGain();

        const now = audioContext.currentTime;

        oscillator.connect(gain);
        gain.connect(audioContext.destination);

        oscillator.type = "sine";

        oscillator.frequency.setValueAtTime(
            sound.start,
            now
        );

        oscillator.frequency.exponentialRampToValueAtTime(
            sound.end,
            now + sound.duration
        );

        gain.gain.setValueAtTime(0.0001, now);

        gain.gain.exponentialRampToValueAtTime(
            0.06,
            now + 0.015
        );

        gain.gain.exponentialRampToValueAtTime(
            0.0001,
            now + sound.duration
        );

        oscillator.start(now);
        oscillator.stop(now + sound.duration);

    } catch (error) {
        console.warn("Sound tidak dapat diputar:", error);
    }
}


// =====================================
// EFEK SUARA TOMBOL
// =====================================

document.addEventListener("DOMContentLoaded", function() {

    document.querySelectorAll("button").forEach(function(button) {

        button.addEventListener("click", function() {

            // Hindari suara klik ganda pada tombol navigasi
            if (
                button.id === "start-button" ||
                button.classList.contains("navigation-button")
            ) {
                return;
            }

            playSound("click");
        });

    });

});
