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

let activeKey = "bumi";
let activeMode = "earth"; // "earth" | "landscape"

// =====================================
// SINKRONISASI UKURAN KAMERA & CANVAS AR
// =====================================

function syncArViewport() {
    const w = window.innerWidth;
    const h = window.innerHeight;

    const scene = document.querySelector("a-scene");
    if (scene) {
        scene.style.width = w + "px";
        scene.style.height = h + "px";
        if (scene.resize) {
            try { scene.resize(); } catch (e) {}
        }
    }

    const canvas = document.querySelector("a-scene canvas");
    if (canvas) {
        canvas.style.width = w + "px";
        canvas.style.height = h + "px";
        if (scene && scene.renderer && scene.renderer.setSize) {
            try {
                scene.renderer.setSize(w, h, false);
            } catch (e) {}
        }
    }

    const video = document.getElementById("arjs-video") || document.querySelector("video");
    if (video) {
        video.style.width = w + "px";
        video.style.height = h + "px";
        video.style.top = "0px";
        video.style.left = "0px";
        video.style.objectFit = "cover";
    }
}

window.addEventListener("resize", syncArViewport);
window.addEventListener("orientationchange", function () {
    setTimeout(syncArViewport, 200);
});

// =====================================
// TEXT-TO-SPEECH (SUARA PENJELASAN)
// =====================================

let currentNarrationText = "";
let isSpeaking = false;
let speechTimer = null;

function updateSpeakButton(speaking) {
    const btn = document.getElementById("speak-button");
    const icon = document.getElementById("speak-icon");
    const label = document.getElementById("speak-label");

    if (!btn || !icon || !label) return;

    if (speaking) {
        btn.classList.add("is-speaking");
        icon.textContent = "⏹️";
        label.textContent = "Hentikan Suara";
    } else {
        btn.classList.remove("is-speaking");
        icon.textContent = "🔊";
        label.textContent = "Dengarkan Penjelasan";
    }
}

function getIndonesianVoice() {
    if (!("speechSynthesis" in window)) return null;

    const voices = window.speechSynthesis.getVoices();
    if (!voices || voices.length === 0) return null;

    return (
        voices.find(function (v) {
            return v.lang && v.lang.toLowerCase().includes("id-id");
        }) ||
        voices.find(function (v) {
            return v.lang && v.lang.toLowerCase().startsWith("id");
        }) ||
        null
    );
}

function stopNarration() {
    if (speechTimer) {
        clearTimeout(speechTimer);
        speechTimer = null;
    }

    if ("speechSynthesis" in window) {
        window.speechSynthesis.cancel();
    }

    isSpeaking = false;
    updateSpeakButton(false);
}

function speakNarration(text, shouldAutoPlay = true) {
    if (!("speechSynthesis" in window)) {
        console.warn("Browser tidak mendukung fitur Text-to-Speech.");
        return;
    }

    if (!text) return;

    stopNarration();

    if (!shouldAutoPlay) return;

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "id-ID";
    utterance.rate = 0.98;
    utterance.pitch = 1.0;
    utterance.volume = 1.0;

    const idVoice = getIndonesianVoice();
    if (idVoice) {
        utterance.voice = idVoice;
    }

    utterance.onstart = function () {
        isSpeaking = true;
        updateSpeakButton(true);
    };

    utterance.onend = function () {
        isSpeaking = false;
        updateSpeakButton(false);
    };

    utterance.onerror = function () {
        isSpeaking = false;
        updateSpeakButton(false);
    };

    window.speechSynthesis.speak(utterance);
}

function toggleSpeech() {
    if (!currentNarrationText) {
        const info = activeMode === "landscape" ? landscapeInfo[activeKey] : earthInfo[activeKey];
        if (info) currentNarrationText = info.text;
    }

    if (isSpeaking || (window.speechSynthesis && window.speechSynthesis.speaking)) {
        stopNarration();
    } else {
        speakNarration(currentNarrationText, true);
    }
}

if ("speechSynthesis" in window) {
    window.speechSynthesis.onvoiceschanged = function () {
        getIndonesianVoice();
    };
}

// =====================================
// KOMPONEN ROTASI MODEL 3D
// MOUSE DAN TOUCHSCREEN
// =====================================

AFRAME.registerComponent("drag-rotate", {

    schema: {
        speed: { type: "number", default: 0.5 },
        minX: { type: "number", default: -80 },
        maxX: { type: "number", default: 80 }
    },

    init: function () {

        this.isDragging = false;

        this.previousX = 0;
        this.previousY = 0;

        this.rotationX = 0;
        this.rotationY = 0;

        this.canvas = null;

        this.onPointerDown = this.onPointerDown.bind(this);
        this.onPointerMove = this.onPointerMove.bind(this);
        this.onPointerUp = this.onPointerUp.bind(this);

        const scene = this.el.sceneEl;

        const setupCanvas = () => {

            this.canvas = scene.canvas;
            syncArViewport();

            if (!this.canvas) return;

            this.canvas.addEventListener(
                "pointerdown",
                this.onPointerDown
            );

            window.addEventListener(
                "pointermove",
                this.onPointerMove
            );

            window.addEventListener(
                "pointerup",
                this.onPointerUp
            );

            window.addEventListener(
                "pointercancel",
                this.onPointerUp
            );
        };

        if (scene.canvas) {
            setupCanvas();
        } else {
            scene.addEventListener("renderstart", setupCanvas, {
                once: true
            });
        }
    },

    onPointerDown: function (event) {

        if (this.el.getAttribute("visible") !== true) return;

        if (event.button !== undefined && event.button !== 0) return;

        this.isDragging = true;

        this.previousX = event.clientX;
        this.previousY = event.clientY;
    },

    onPointerMove: function (event) {

        if (!this.isDragging) return;

        if (this.el.getAttribute("visible") !== true) return;

        const deltaX = event.clientX - this.previousX;
        const deltaY = event.clientY - this.previousY;

        this.previousX = event.clientX;
        this.previousY = event.clientY;

        this.rotationY += deltaX * this.data.speed;
        this.rotationX += deltaY * this.data.speed;

        this.rotationX = Math.max(
            this.data.minX,
            Math.min(this.data.maxX, this.rotationX)
        );

        this.el.setAttribute("rotation", {
            x: this.rotationX,
            y: this.rotationY,
            z: 0
        });
    },

    onPointerUp: function () {
        this.isDragging = false;
    },

    remove: function () {

        if (this.canvas) {
            this.canvas.removeEventListener(
                "pointerdown",
                this.onPointerDown
            );
        }

        window.removeEventListener(
            "pointermove",
            this.onPointerMove
        );

        window.removeEventListener(
            "pointerup",
            this.onPointerUp
        );

        window.removeEventListener(
            "pointercancel",
            this.onPointerUp
        );
    }
});

// =====================================
// FUNGSI MENCARI ELEMEN HTML
// =====================================

function getElement(id) {

    const element = document.getElementById(id);

    if (!element) {
        console.error("Elemen tidak ditemukan:", id);
    }

    return element;
}

// =====================================
// RESET ROTASI MODEL
// =====================================

function resetModelRotation(model) {

    if (!model) return;

    model.setAttribute("rotation", {
        x: 0,
        y: 0,
        z: 0
    });

    const dragComp = model.components && model.components["drag-rotate"];
    if (dragComp) {
        dragComp.rotationX = 0;
        dragComp.rotationY = 0;
    }

}

// =====================================
// MENYEMBUNYIKAN SEMUA MODEL
// =====================================

function hideAllModels() {

    allModelIds.forEach(function (id) {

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

    const selectedModel = getElement(modelId);

    if (!selectedModel) return false;

    hideAllModels();

    resetModelRotation(selectedModel);

    selectedModel.setAttribute("visible", true);

    console.log("Model ditampilkan:", modelId);

    return true;
}

function setActiveCard(key) {
    document.querySelectorAll(".explore-card").forEach(function (card) {
        card.classList.toggle("active-card", card.dataset.key === key);
    });
}

// =====================================
// MENAMPILKAN PANEL INFORMASI + SUARA OTOMATIS
// =====================================

function displayInfo(info, autoSpeak = true) {

    const title = getElement("info-title");
    const text = getElement("info-text");
    const panel = getElement("info-panel");

    if (!title || !text || !panel) return;

    title.innerText = info.title;
    text.innerText = info.text;

    panel.classList.remove("hidden");

    currentNarrationText = info.text;
    stopNarration();

    if (autoSpeak) {
        speechTimer = setTimeout(function () {
            speakNarration(currentNarrationText, true);
        }, 250);
    }
}

// =====================================
// MENAMPILKAN STRUKTUR BUMI
// =====================================

function showInfo(layer, autoSpeak = true) {

    const info = earthInfo[layer];
    const modelId = models[layer];

    if (!info || !modelId) {
        console.error("Informasi struktur Bumi tidak ditemukan:", layer);
        return;
    }

    activeMode = "earth";
    activeKey = layer;

    const success = showModel(modelId);

    if (!success) return;

    setActiveCard(layer);
    playSound("success");
    displayInfo(info, autoSpeak);
}

// =====================================
// MEMBUKA MENU PEMANDANGAN ALAM
// =====================================

function openLandscapeMenu() {

    const earthMenu = getElement("earth-menu");
    const landscapeMenu = getElement("landscape-menu");

    if (!earthMenu || !landscapeMenu) return;

    activeMode = "landscape";
    activeKey = "pantai";

    earthMenu.classList.add("hidden");
    landscapeMenu.classList.remove("hidden");

    closeInfo();
    showModel("pantaiModel");
    setActiveCard("pantai");

    playSound("success");
}

// =====================================
// KEMBALI KE MENU STRUKTUR BUMI
// =====================================

function backToEarthMenu() {

    const earthMenu = getElement("earth-menu");
    const landscapeMenu = getElement("landscape-menu");

    if (!earthMenu || !landscapeMenu) return;

    activeMode = "earth";
    activeKey = "bumi";

    landscapeMenu.classList.add("hidden");
    earthMenu.classList.remove("hidden");

    closeInfo();

    showModel("earthModel");
    setActiveCard("bumi");

    playSound("back");
}

// =====================================
// MENAMPILKAN PEMANDANGAN ALAM
// =====================================

function showLandscape(type, autoSpeak = true) {

    const info = landscapeInfo[type];
    const modelId = landscapeModels[type];

    if (!info || !modelId) {
        console.error("Pemandangan tidak ditemukan:", type);
        return;
    }

    activeMode = "landscape";
    activeKey = type;

    const success = showModel(modelId);

    if (!success) {
        alert("Model pemandangan belum tersedia. Periksa kembali index.html.");
        return;
    }

    setActiveCard(type);
    playSound("success");
    displayInfo(info, autoSpeak);

    console.log("Pemandangan ditampilkan:", type);
}

// =====================================
// MENUTUP PANEL INFORMASI
// =====================================

function closeInfo() {

    stopNarration();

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

    if (!intro || !earthMenu) return;

    syncArViewport();
    playSound("success");

    intro.classList.add("intro-exit");

    setTimeout(function () {

        intro.style.display = "none";

        activeMode = "earth";
        activeKey = "bumi";

        earthMenu.classList.remove("hidden");

        showModel("earthModel");
        setActiveCard("bumi");
        syncArViewport();

    }, 800);
}

// =====================================
// CEK PEMUATAN MODEL 3D & MARKER
// =====================================

document.addEventListener("DOMContentLoaded", function () {

    syncArViewport();

    const observer = new MutationObserver(function () {
        const vid = document.getElementById("arjs-video") || document.querySelector("video");
        if (vid && !vid.dataset.arSynced) {
            vid.dataset.arSynced = "1";
            vid.addEventListener("loadedmetadata", syncArViewport);
            vid.addEventListener("playing", function () {
                syncArViewport();
                const guideText = document.getElementById("ar-guide-text");
                if (guideText && guideText.textContent.includes("loading")) {
                    guideText.textContent = "Arahkan kamera ke marker Hiro";
                }
            });
        }
        syncArViewport();
    });

    observer.observe(document.body, { childList: true, subtree: true });

    const marker = document.getElementById("hiro-marker");
    const statusBadge = document.getElementById("ar-status-badge");
    const statusText = document.getElementById("ar-status-text");
    const guideText = document.getElementById("ar-guide-text");

    if (marker) {
        marker.addEventListener("markerFound", function () {
            if (statusBadge) statusBadge.classList.add("marker-active");
            if (statusText) statusText.textContent = "MARKER AKTIF";
            if (guideText) guideText.textContent = "Marker Hiro terdeteksi • Geser untuk memutar 3D";

            if (activeMode === "landscape") {
                const info = landscapeInfo[activeKey] || landscapeInfo.pantai;
                const modelId = landscapeModels[activeKey] || "pantaiModel";
                showModel(modelId);
                displayInfo(info, true);
            } else {
                const info = earthInfo[activeKey] || earthInfo.bumi;
                const modelId = models[activeKey] || "earthModel";
                showModel(modelId);
                displayInfo(info, true);
            }
        });

        marker.addEventListener("markerLost", function () {
            if (statusBadge) statusBadge.classList.remove("marker-active");
            if (statusText) statusText.textContent = "LIVE AR";
            if (guideText) guideText.textContent = "Arahkan kamera ke marker Hiro";
            stopNarration();
        });
    }

    allModelIds.forEach(function (id) {

        const model = document.getElementById(id);

        if (!model) {
            console.warn("Elemen model belum ditemukan:", id);
            return;
        }

        model.setAttribute("drag-rotate", {
            speed: 0.5
        });

        model.addEventListener("model-loaded", function () {

            console.log("MODEL BERHASIL DIMUAT:", id);

        });

        model.addEventListener("model-error", function (event) {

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
            window.AudioContext ||
            window.webkitAudioContext;

        if (!AudioContextClass) return;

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

document.addEventListener("DOMContentLoaded", function () {

    document.querySelectorAll("button").forEach(function (button) {

        button.addEventListener("click", function () {

            if (
                button.id === "start-button" ||
                button.id === "speak-button" ||
                button.classList.contains("navigation-button")
            ) {
                return;
            }

            playSound("click");

        });

    });

});

// Hentikan suara jika tab ditutup atau berpindah halaman
window.addEventListener("beforeunload", stopNarration);