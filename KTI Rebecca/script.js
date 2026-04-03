// script.js - PilahIn | Teachable Machine + Hardcoded Plastic Data

// ─── Config ───────────────────────────────────────────────────────────────────
const MODEL_URL = "https://teachablemachine.withgoogle.com/models/CHq0uLAmV/";

// ─── Plastic Data ──────────────────────────────────────────────────────────────
// Key harus PERSIS sama dengan className dari Teachable Machine
const plasticData = {
  "PET/PETE (Kode 1)": {
    nama: "PET / Polyethylene Terephthalate",
    kode: "1 - PET",
    ciriUtama: "Ringan, transparan, kuat, dan tahan air. Biasanya berbentuk botol",
    contohProduk: "Botol air mineral, botol soda, kemasan makanan",
    prosesDaurUlang: "Dikumpulkan, dibersihkan, dicacah, lalu dilelehkan",
    sebaiknya: "Pisahkan, bilas sebelum dibuang, masukkan ke tempat daur ulang",
    hasilDaurUlang: "Serat poliester (pakaian), botol baru, karpet",
    lingkungan: "Beralih ke PET daur ulang (rPET) dapat mengurangi penggunaan energi dan gas rumah kaca dibandingkan dengan plastik baru.",
  },
  "HDPE (Kode 2)": {
    nama: "HDPE / High-Density Polyethylene",
    kode: "2 - HDPE",
    ciriUtama: "Tebal, lebih tidak transparan, kuat",
    contohProduk: "Botol susu, botol shampoo, botol deterjen",
    prosesDaurUlang: "Dilelehkan dan dibentuk ulang",
    sebaiknya: "Gunakan ulang jika bisa, lalu daur ulang",
    hasilDaurUlang: "Pulpen, Pipa, botol deterjen baru, bahan bangunan",
    lingkungan: "Memilah produk yang jangka waktu pakainya lama dapat menambah ketahanan dan mengurangi penggantian plastik baru",
  },
  "PVC (Kode 3)": {
    nama: "PVC / Polyvinyl Chloride",
    kode: "3 - PVC",
    ciriUtama: "Kaku atau fleksibel tergantung campuran",
    contohProduk: "Pipa, lantai vinyl, bahan bangunan, kabel listrik",
    prosesDaurUlang: "Jarang didaur ulang karena prosesnya kompleks dan mahal, biasanya dibuang ke TPA",
    sebaiknya: "Hindari penggunaan khususnya untuk makanan, jangan dibakar, buang ke fasilitas limbah khusus",
    hasilDaurUlang: "Kabel listrik, pipa, bahan bangunan",
    lingkungan: "Mengurangi penggunaan PVC dalam kemasan dan menggunakan alternatif lain untuk menghindari pencemaran bahan kimia beracun (klorin)",
  },
  "LDPE (Kode 4)": {
    nama: "LDPE / Low-Density Polyethylene",
    kode: "4 - LDPE",
    ciriUtama: "Fleksibel, tipis, ringan",
    contohProduk: "Kantong plastik, cling wrap, botol squeeze",
    prosesDaurUlang: "Dikumpulkan dan didaur ulang di fasilitas khusus, mulai lebih banyak diterima",
    sebaiknya:
      "Kurangi pemakaian, gunakan ulang plastik jenis ini sebanyak mungkin. Apabila rusak, kumpulkan dan buang ke dropbox plastik di bank sampah tertentu",
    hasilDaurUlang: "Kantong plastik baru, tas belanja, tempat sampah",
    lingkungan: "Menggunakan alternatif lain yang ramah lingkungan untuk mengurangi ketergantungan pada plastik jenis LDPE, sehingga dapat mengurangi limbah yang dibuang ke TPA",
  },
  "PP (Kode 5)": {
    nama: "PP / Polypropylene",
    kode: "5 - PP",
    ciriUtama: "Kuat, ringan, tahan panas",
    contohProduk: "Wadah makanan, sedotan, tutup botol, wadah yogurt",
    prosesDaurUlang: "Dikumpulkan dan diproses ulang di fasilitas tertentu, mulai lebih banyak diterima",
    sebaiknya: "Bersihkan dari sisa makanan, keringkan, lalu buang ke bank sampah atau fasilitas daur ulang sampah plastik jenis PP",
    hasilDaurUlang: "Wadah penyimpanan, sapu, sikat",
    lingkungan: "Plastik jenis PP dapat menjadi alternatif yang efisien untuk barang berbahan campuran plastik yang lebih kompleks, sehingga dapat mengurangi penggunaan plastik jenis lain yang lebih sulit didaur ulang",
  },
  "PS (Kode 6)": {
    nama: "PS / Polystyrene",
    kode: "6 - PS",
    ciriUtama: "Ringan, rapuh, sering berbentuk busa",
    contohProduk: "Styrofoam, gelas sekali pakai, wadah makanan sekali pakai",
    prosesDaurUlang: "Sangat jarang didaur ulang, biasanya langsung dibuang",
    sebaiknya:
      "Hindari penggunaan, cari alternatif lain. Jika sudah ada, kumpulkan lalubuang ke sampah residu (bukan daur ulang) karena sulit diolah",
    hasilDaurUlang: "Styrofoam packaging, penggaris, insulasi bangunan",
    lingkungan: "Sulit terurai, berbahaya jika dibakar",
  },
  "Others (Kode 7)": {
    nama: "Others / Plastik Lainnya",
    kode: "7 - Others",
    ciriUtama: "Beragam , bisa keras atau fleksibel karena merupakan campuran berbagai jenis plastik",
    contohProduk: "Botol bagi, galon, produk elektronik",
    prosesDaurUlang: "Sulit dipisahkan dan didaur ulang karena terdiri dari berbagai jenis plastik",
    sebaiknya: "Pisahkan dari sampah plastik lain, cari tahu jenis spesifiknya jika memungkinkan, lalu buang ke sampah residu atau ke fasilitas limbah khusus jika tersedia",
    hasilDaurUlang: "Sangat terbatas, tergantung jenis spesifiknya",
    lingkungan: "Pilihlah bahan-bahan yang daur ulangnya jelas. Hindari mencampur berbagai jenis bahan karena akan mempersulit proses daur ulang. Karena sulit diidentifikasi dan diolah, hindari sebisa mungkin",
  },
};

// ─── Fakta Unik ────────────────────────────────────────────────────────────────
const facts = [
  "Plastik PET sering digunakan untuk botol minuman dan mudah didaur ulang.",
  "HDPE dikenal sangat tahan terhadap bahan kimia dan kelembapan, sehingga sering digunakan untuk kemasan produk pembersih.",
  "Plastik HDPE memiliki struktur molekul yang rapat, membuatnya lebih kuat dibanding banyak plastik lain.",
  "HDPE kuat dan sering digunakan untuk ember, botol sabun, dan pipa.",
  "PVC sering ditambahkan plasticizer agar menjadi fleksibel, misalnya pada kabel atau lantai vinyl.",
  "Produksi PVC termasuk salah satu yang paling kontroversial dalam industri plastik karena dampak lingkungannya.",
  "PVC dapat bertahan sangat lama di lingkungan karena sifatnya yang tahan terhadap degradasi alami.",
  "PVC berbahaya jika dibakar karena dapat menghasilkan gas beracun.",
  "Sekitar 70% serat poliester di dunia berasal dari bahan turunan PET.",
  "PET tidak dirancang untuk penggunaan berulang jangka panjang karena dapat menurunkan kualitas dan keamanan.",
  "PP tahan panas, makanya sering dipakai buat wadah makanan panas.",
  "Styrofoam (PS) butuh ratusan tahun untuk terurai di lingkungan.",
  "Plastik mikroskopis (microplastics) bisa masuk ke rantai makanan manusia.",
  "Mencuci plastik sebelum didaur ulang meningkatkan kualitas material hasil daur ulang.",
];

// ─── DOM Elements ──────────────────────────────────────────────────────────────
const navHome = document.getElementById("nav-home");
const navScan = document.getElementById("nav-scan");
const navEdukasi = document.getElementById("nav-edukasi");
const homeSection = document.getElementById("home");
const scanSection = document.getElementById("scan");
const resultSection = document.getElementById("result");
const edukasiSection = document.getElementById("edukasi");
const startScanBtn = document.getElementById("start-scan");
const openEdukasiBtn = document.getElementById("open-edukasi");
const webcamElement = document.getElementById("webcam");
const captureCanvas = document.getElementById("capture-canvas");
const scanBtn = document.getElementById("scan-btn");
const scanStatus = document.getElementById("scan-status");
const predictionCard = document.getElementById("prediction-card");
const scanAgainBtn = document.getElementById("scan-again");
const backHomeBtn = document.getElementById("back-home");
const stopCameraBtn = document.getElementById("stop-camera");
const factBox = document.getElementById("fact-box");

// ─── State ─────────────────────────────────────────────────────────────────────
let webcamStream = null;
let tmModel = null;

// ─── Navigation ────────────────────────────────────────────────────────────────
function showSection(section) {
  [homeSection, scanSection, resultSection, edukasiSection].forEach((s) => {
    s.classList.add("hidden");
    s.classList.remove("fade-in");
  });
  section.classList.remove("hidden");
  // Trigger reflow biar animasi jalan ulang
  void section.offsetWidth;
  section.classList.add("fade-in");

  if (section === scanSection) {
    if (!webcamStream) startWebcam();
  } else {
    if (webcamStream) stopWebcam();
  }
}

navHome.addEventListener("click", () => showSection(homeSection));
navScan.addEventListener("click", () => showSection(scanSection));
navEdukasi.addEventListener("click", () => showSection(edukasiSection));
startScanBtn.addEventListener("click", () => showSection(scanSection));
openEdukasiBtn.addEventListener("click", () => showSection(edukasiSection));

// ─── Kamera ────────────────────────────────────────────────────────────────────
async function startWebcam() {
  try {
    webcamStream = await navigator.mediaDevices.getUserMedia({
      video: { facingMode: "environment" },
      audio: false,
    });
    webcamElement.srcObject = webcamStream;
    scanStatus.textContent = "Kamera aktif. Siapkan objek untuk dipindai.";
  } catch (err) {
    console.error("Gagal mengakses kamera", err);
    scanStatus.textContent =
      "Gagal mengakses kamera. Periksa izin dan perangkat.";
  }
}

function stopWebcam() {
  if (webcamStream) {
    webcamStream.getTracks().forEach((t) => t.stop());
    webcamStream = null;
    webcamElement.srcObject = null;
    scanStatus.textContent = "Kamera dihentikan.";
  }
}

stopCameraBtn.addEventListener("click", stopWebcam);

// ─── Capture Frame ─────────────────────────────────────────────────────────────
function captureFrame() {
  // Resize ke 224x224 sesuai input Teachable Machine
  captureCanvas.width = 224;
  captureCanvas.height = 224;
  const ctx = captureCanvas.getContext("2d");
  ctx.drawImage(webcamElement, 0, 0, 224, 224);
  return captureCanvas;
}

// ─── Load Model ────────────────────────────────────────────────────────────────
async function loadTMModel() {
  if (typeof window.tmImage === "undefined") {
    console.warn("tmImage library tidak ditemukan.");
    return null;
  }
  try {
    const model = await window.tmImage.load(
      MODEL_URL + "model.json",
      MODEL_URL + "metadata.json",
    );
    console.log("Model Teachable Machine berhasil dimuat.");
    return model;
  } catch (err) {
    console.error("Gagal memuat model:", err);
    return null;
  }
}

// ─── Prediksi ──────────────────────────────────────────────────────────────────
async function predictFromCanvas(canvas) {
  if (!tmModel) {
    scanStatus.textContent = "Model belum siap. Coba refresh halaman.";
    return null;
  }
  const predictions = await tmModel.predict(canvas);
  predictions.sort((a, b) => b.probability - a.probability);
  const top = predictions[0];
  console.log("Label TM:", top.className, "| Confidence:", top.probability);
  return { label: top.className, confidence: top.probability };
}

// ─── Render Hasil ──────────────────────────────────────────────────────────────
function renderResult(prediction, data) {
  const { label, confidence } = prediction;
  const pct = Math.round(confidence * 100);

  if (!data) {
    predictionCard.innerHTML = `
      <h3>Jenis tidak dikenali</h3>
      <p class="small">Label: ${label} &middot; Confidence: ${pct}%</p>
      <p>Data untuk jenis plastik ini tidak tersedia.</p>
    `;
    return;
  }

  predictionCard.innerHTML = `
    <h3>${data.nama}</h3>
    <p class="small">Kode: ${data.kode} &middot; Confidence: ${pct}%</p>
    <div class="detail-grid">
      <div class="detail-row">
        <h4>Ciri Utama</h4>
        <p>${data.ciriUtama}</p>
      </div>
      <div class="detail-row">
        <h4>Contoh Produk</h4>
        <p>${data.contohProduk}</p>
      </div>
      <div class="detail-row">
        <h4>Proses Daur Ulang</h4>
        <p>${data.prosesDaurUlang}</p>
      </div>
      <div class="detail-row">
        <h4>Sebaiknya Dilakukan</h4>
        <p>${data.sebaiknya}</p>
      </div>
      <div class="detail-row">
        <h4>Hasil Daur Ulang</h4>
        <p>${data.hasilDaurUlang}</p>
      </div>
      <div class="detail-row">
        <h4>Pertimbangan Lingkungan</h4>
        <p>${data.lingkungan}</p>
      </div>
    </div>
  `;
}

// ─── Fakta Random ──────────────────────────────────────────────────────────────
function showRandomFact() {
  factBox.textContent =
    "Fakta: " + facts[Math.floor(Math.random() * facts.length)];
}

// ─── Scan Handler ──────────────────────────────────────────────────────────────
scanBtn.addEventListener("click", async () => {
  scanStatus.textContent = "Memproses...";
  scanBtn.disabled = true;

  const canvas = captureFrame();
  const prediction = await predictFromCanvas(canvas);

  if (!prediction) {
    scanBtn.disabled = false;
    return;
  }

  // Match label TM ke plasticData (exact match)
  const data = plasticData[prediction.label] || null;
  if (!data)
    console.warn("Label tidak ditemukan di plasticData:", prediction.label);

  renderResult(prediction, data);
  showSection(resultSection);
  showRandomFact();
  scanStatus.textContent = "Selesai.";
  scanBtn.disabled = false;
});

// ─── Result Actions ────────────────────────────────────────────────────────────
scanAgainBtn.addEventListener("click", () => {
  showSection(scanSection);
  scanStatus.textContent = "Siap memindai...";
});

backHomeBtn.addEventListener("click", () => {
  stopWebcam();
  showSection(homeSection);
});

// ─── Init ──────────────────────────────────────────────────────────────────────
async function init() {
  showSection(homeSection);
  scanStatus.textContent = "Memuat model...";
  tmModel = await loadTMModel();
  if (tmModel) {
    scanStatus.textContent = "Model siap. Siap memindai.";
  } else {
    scanStatus.textContent = "Gagal memuat model. Coba refresh.";
  }
}

init();
