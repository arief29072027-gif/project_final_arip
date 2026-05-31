window.addEventListener('DOMContentLoaded', () => {
    switchTab('datar');
    renderForm3D();
    muatSoalKuis();
});

function switchTab(tabId) {
    document.querySelectorAll('.tab-section').forEach(s => s.classList.add('hidden'));
    document.querySelectorAll('.menu-btn').forEach(b => b.classList.remove('active'));
    
    document.getElementById('tab-' + tabId).classList.remove('hidden');
    document.getElementById('btn-' + tabId).classList.add('active');
    MathJax.typesetPromise();
}

// ===================================================
// CORE 1: HITUNG BANGUN DATAR (2D)
// ===================================================
function hitung2D(jenis) {
    if (jenis === 'persegi') {
        let s = parseFloat(document.getElementById('2d-persegi-s').value) || 0;
        let l = s * s; let k = 4 * s;
        document.getElementById('out-2d-persegi').innerHTML = `Luas = ${l} cm²<br>Keliling = ${k} cm`;
    } 
    else if (jenis === 'pp') {
        let p = parseFloat(document.getElementById('2d-pp-p').value) || 0;
        let l = parseFloat(document.getElementById('2d-pp-l').value) || 0;
        let luas = p * l; let kel = 2 * (p + l);
        document.getElementById('out-2d-pp').innerHTML = `Luas = ${luas} cm²<br>Keliling = ${kel} cm`;
    } 
    else if (jenis === 'segitiga') {
        let a = parseFloat(document.getElementById('2d-segitiga-a').value) || 0;
        let t = parseFloat(document.getElementById('2d-segitiga-t').value) || 0;
        let sm = Math.sqrt((a*a) + (t*t));
        let luas = 0.5 * a * t; let kel = a + t + sm;
        document.getElementById('out-2d-segitiga').innerHTML = `Luas = ${luas} cm²<br>Keliling = ${kel.toFixed(1)} cm`;
    } 
    else if (jenis === 'lingkaran') {
        let r = parseFloat(document.getElementById('2d-lingkaran-r').value) || 0;
        let luas = Math.PI * r * r; let kel = 2 * Math.PI * r;
        document.getElementById('out-2d-lingkaran').innerHTML = `Luas = ${luas.toFixed(1)} cm²<br>Keliling = ${kel.toFixed(1)} cm`;
    }
}

// ===================================================
// CORE 2: FORM DINAMIS & HITUNG 3D PRO
// ===================================================
function renderForm3D() {
    const tipe = document.getElementById('select-3d').value;
    const wadah = document.getElementById('form-3d-dinamis');
    
    let html = "";
    if (tipe === 'kubus') {
        html = `<div class="input-group-3d"><input type="number" id="v3d-sisi" value="6" placeholder="Panjang Sisi (s)"></div>`;
    } else if (tipe === 'balok') {
        html = `<div class="input-group-3d">
            <input type="number" id="v3d-p" value="7" placeholder="Panjang (p)">
            <input type="number" id="v3d-l" value="4" placeholder="Lebar (l)">
            <input type="number" id="v3d-t" value="3" placeholder="Tinggi (t)">
        </div>`;
    } else if (tipe === 'tabung' || tipe === 'kerucut') {
        html = `<div class="input-group-3d">
            <input type="number" id="v3d-r" value="7" placeholder="Jari-jari Alas (r)">
            <input type="number" id="v3d-t" value="10" placeholder="Tinggi Bangun (t)">
        </div>`;
    } else if (tipe === 'bola') {
        html = `<div class="input-group-3d"><input type="number" id="v3d-r" value="14" placeholder="Jari-jari Bola (r)"></div>`;
    }
    wadah.innerHTML = html;
}

function hitung3DPro() {
    const tipe = document.getElementById('select-3d').value;
    const out = document.getElementById('res-3d');
    out.classList.remove('hidden');

    let html = "";
    let sifat = "";

    if (tipe === 'kubus') {
        let s = parseFloat(document.getElementById('v3d-sisi').value) || 0;
        sifat = "• Sisi: 6 | • Rusuk: 12 | • Titik Sudut: 8";
        html = `<h3>Karakteristik Kubus:</h3><p>${sifat}</p>
                <p>• <b>Volume:</b> \[ V = s^3 = ${s}^3 = ${Math.pow(s,3)} \\text{ cm}^3 \]</p>
                <p>• <b>Luas Permukaan:</b> \[ LP = 6 \\times s^2 = 6 \\times ${s}^2 = ${6*s*s} \\text{ cm}^2 \]</p>`;
    } 
    else if (tipe === 'balok') {
        let p = parseFloat(document.getElementById('v3d-p').value) || 0;
        let l = parseFloat(document.getElementById('v3d-l').value) || 0;
        let t = parseFloat(document.getElementById('v3d-t').value) || 0;
        sifat = "• Sisi: 6 | • Rusuk: 12 | • Titik Sudut: 8";
        let vol = p * l * t;
        let lp = 2 * ((p*l) + (p*t) + (l*t));
        html = `<h3>Karakteristik Balok:</h3><p>${sifat}</p>
                <p>• <b>Volume:</b> \[ V = p \\times l \\times t = ${vol} \\text{ cm}^3 \]</p>
                <p>• <b>Luas Permukaan:</b> \[ LP = 2(pl+pt+lt) = ${lp} \\text{ cm}^2 \]</p>`;
    }
    else if (tipe === 'tabung') {
        let r = parseFloat(document.getElementById('v3d-r').value) || 0;
        let t = parseFloat(document.getElementById('v3d-t').value) || 0;
        sifat = "• Sisi: 3 (Alas, Tutup, Selimut) | • Rusuk: 2 Melengkung | • Titik Sudut: 0";
        let vol = Math.PI * r * r * t;
        let lp = 2 * Math.PI * r * (r + t);
        html = `<h3>Karakteristik Tabung:</h3><p>${sifat}</p>
                <p>• <b>Volume:</b> \[ V = \\pi r^2 t = ${vol.toFixed(1)} \\text{ cm}^3 \]</p>
                <p>• <b>Luas Permukaan:</b> \[ LP = 2\\pi r(r+t) = ${lp.toFixed(1)} \\text{ cm}^2 \]</p>`;
    }
    else if (tipe === 'kerucut') {
        let r = parseFloat(document.getElementById('v3d-r').value) || 0;
        let t = parseFloat(document.getElementById('v3d-t').value) || 0;
        sifat = "• Sisi: 2 | • Rusuk: 1 Melengkung | • Titik Puncak: 1";
        let s = Math.sqrt((r*r) + (t*t));
        let vol = (1/3) * Math.PI * r * r * t;
        let lp = Math.PI * r * (r + s);
        html = `<h3>Karakteristik Kerucut:</h3><p>${sifat}</p>
                <p>• <b>Garis Pelukis (s):</b> \[ s = \\sqrt{r^2+t^2} = ${s.toFixed(1)} \\text{ cm} \]</p>
                <p>• <b>Volume:</b> \[ V = \\frac{1}{3}\\pi r^2 t = ${vol.toFixed(1)} \\text{ cm}^3 \]</p>
                <p>• <b>Luas Permukaan:</b> \[ LP = \\pi r(r+s) = ${lp.toFixed(1)} \\text{ cm}^2 \]</p>`;
    }
    else if (tipe === 'bola') {
        let r = parseFloat(document.getElementById('v3d-r').value) || 0;
        sifat = "• Sisi: 1 Cembung Utuh | • Rusuk: 0 | • Titik Sudut: 0";
        let vol = (4/3) * Math.PI * Math.pow(r, 3);
        let lp = 4 * Math.PI * r * r;
        html = `<h3>Karakteristik Bola:</h3><p>${sifat}</p>
                <p>• <b>Volume:</b> \[ V = \\frac{4}{3}\\pi r^3 = ${vol.toFixed(1)} \\text{ cm}^3 \]</p>
                <p>• <b>Luas Permukaan:</b> \[ LP = 4\\pi r^2 = ${lp.toFixed(1)} \\text{ cm}^2 \]</p>`;
    }

    out.innerHTML = html;
    MathJax.typesetPromise();
}

// ===================================================
// CORE 3: MINI KUIS ENGINE SYSTEM
// ===================================================
const kumpulanSoal = [
    { s: "Berapa jumlah titik sudut pada bangun ruang Kubus?", o: ["6", "8", "12", "4"], j: 1 },
    { s: "Rumus volume Bola yang tepat adalah...", o: ["π r² t", "4/3 π r³", "1/3 π r² t", "4 π r²"], j: 1 },
    { s: "Bangun ruang yang tidak memiliki titik sudut sama sekali adalah...", o: ["Prisma", "Tabung & Bola", "Limas", "Kerucut"], j: 1 }
];

let indeksSoal = 0;
let skor = 0;

function muatSoalKuis() {
    if (indeksSoal >= kumpulanSoal.length) {
        document.getElementById('kuis-container').innerHTML = `<h3 style="color:var(--accent);">Kuis Selesai!</h3><p>Kerja bagus! Evaluasi selesai.</p>`;
        document.getElementById('skor-board').innerHTML = `Total Nilai Akhir Kamu: ${skor} / ${kumpulanSoal.length * 10}`;
        return;
    }
    
    let q = kumpulanSoal[indeksSoal];
    document.getElementById('soal-teks').innerText = `${indeksSoal + 1}. ${q.s}`;
    
    let opsiHtml = "";
    q.o.forEach((opsi, i) => {
        opsiHtml += `<button class="btn-opsi" onclick="jawabKuis(${i})">${opsi}</button>`;
    });
    document.getElementById('opsi-wadah').innerHTML = opsiHtml;
}

function jawabKuis(pilihan) {
    if (pilihan === kumpulanSoal[indeksSoal].j) {
        skor += 10;
        alert("Jawabanmu Tepat, Rip! (+10 Skor)");
    } else {
        alert("Aduh, Kurang Tepat, Rip!");
    }
    indeksSoal++;
    muatSoalKuis();
}