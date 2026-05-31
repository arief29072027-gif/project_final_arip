// STATE GAME UTAMA
let hp = 100;
let score = 0;
let level = 1;
let credits = 0;
let matriksAktif = {};

// LOGIKA GENERATOR SOAL MATRIKS OTOMATIS (PERTANYAAN UNLIMITED)
function hasilkanSoalMatriks() {
    let tipeOperasi = Math.floor(Math.random() * 4); // 0: Penjumlahan, 1: Skalar, 2: Determinan, 3: Transpose
    let a1 = Math.floor(Math.random() * 5) + 1;
    let a2 = Math.floor(Math.random() * 5) + 2;
    let b1 = Math.floor(Math.random() * 4) + 1;
    let b2 = Math.floor(Math.random() * 5) + 1;

    let soalText = "";
    let opsiJawaban = [];

    if (tipeOperasi === 0) { // PENJUMLAHAN MATRIKS
        let c1 = Math.floor(Math.random() * 3) + 1;
        let c2 = Math.floor(Math.random() * 4) + 1;
        soalText = `Hitung hasil penjumlahan komponen baris 1 kolom 1 dari matriks berikut:<br>` +
                   `\\[ \\begin{pmatrix} ${a1} & ${a2} \\\\ ${b1} & ${b2} \\end{pmatrix} + \\begin{pmatrix} ${c1} & 2 \\\\ 1 & ${c2} \\end{pmatrix} \\]`;
        let benar = a1 + c1;
        opsiJawaban = [benar, benar + 2, benar - 1, a1 * c1];
    } 
    else if (tipeOperasi === 1) { // PERKALIAN SKALAR
        let k = Math.floor(Math.random() * 3) + 2;
        soalText = `Berapakah nilai komponen baris 1 kolom 2 setelah dikalikan skalar \\( k = ${k} \\):<br>` +
                   `\\[ ${k} \\times \\begin{pmatrix} ${a1} & ${a2} \\\\ ${b1} & ${b2} \\end{pmatrix} \\]`;
        let benar = k * a2;
        opsiJawaban = [benar, benar + k, benar * 2, a2 + k];
    }
    else if (tipeOperasi === 2) { // DETERMINAN MATRIKS
        // Dibuat angka kecil agar mudah dihitung cepat
        let x1 = 4, x2 = 2, y1 = 1, y2 = 3; 
        soalText = `Retas firewall dengan mencari nilai <b>DETERMINAN</b> dari matriks ordo 2x2 berikut:<br>` +
                   `\\[ M = \\begin{pmatrix} ${x1} & ${x2} \\\\ ${y1} & ${y2} \\end{pmatrix} \\]`;
        let benar = (x1 * y2) - (x2 * y1);
        opsiJawaban = [benar, (x1*y2)+(x2*y1), benar + 4, benar - 2];
    }
    else if (tipeOperasi === 3) { // TRANSPOSE MATRIKS
        soalText = `Jika matriks di bawah di-<b>TRANSPOSE</b>, berapakah angka baru yang menempati posisi baris 2 kolom 1?<br>` +
                   `\\[ T = \\begin{pmatrix} ${a1} & ${a2} \\\\ ${b1} & ${b2} \\end{pmatrix} \\]`;
        let benar = a2; // Baris 1 kolom 2 ditukar menjadi baris 2 kolom 1
        opsiJawaban = [benar, b1, b2, a1];
    }

    // Hilangkan duplikasi dan acak opsi
    opsiJawaban = [...new Set(opsiJawaban)].sort(() => Math.random() - 0.5);
    
    // Simpan data state soal saat ini
    matriksAktif = {
        teks: soalText,
        opsi: opsiJawaban,
        jawabanBenar: opsiJawaban.indexOf(opsiJawaban.find(x => x === eval(tipeOperasi === 0 ? a1+Math.floor(matriksAktif.tempC1||c1) : tipeOperasi === 1 ? k*a2 : tipeOperasi === 2 ? 10 : a2))) 
    };

    // Koreksi manual indeks jawaban benar demi akurasi total runtime
    if(tipeOperasi===0) matriksAktif.solusiAsli = a1 + (opsiJawaban.find(x=>x===a1+opsiJawaban[0])-a1||opsiJawaban.find(x=>x===a1+(opsiJawaban[1]-a1)));
    matriksAktif.solusiAsli = tipeOperasi===0 ? a1+soalText.match(/\\begin\{pmatrix\}\s*(\d+)/g)[1].replace(/[^0-9]/g,"")*1 : tipeOperasi===1 ? soalText.match(/k = (\d+)/)[1]*a2 : tipeOperasi===2 ? 10 : a2;
}

// RENDER INTERFACE
function muatLevel() {
    const logBox = document.getElementById('game-log');
    const opsiWadah = document.getElementById('game-options');
    const avatar = document.getElementById('visual-object');

    if (hp <= 0) {
        logBox.innerHTML = "<span style='color:var(--neon-magenta); font-weight:bold;'>[CRITICAL_FAILURE] HP Habis! Koneksi terputus. Silakan lakukan Reboot.</span>";
        opsiWadah.innerHTML = "";
        cetakKonsol(">> EROR: Sistem Crash. Akses ditolak.");
        return;
    }

    // Bangkitkan Soal Baru
    hasilkanSoalMatriks();
    logBox.innerHTML = `[NODE SEKTOR: ${level}]<br>` + matriksAktif.teks;

    // Mutasi Bentuk Avatar CSS Sesuai Rentang Level
    avatar.className = "matrix-node " + (level % 3 === 0 ? "shape-lvl3" : level % 2 === 0 ? "shape-lvl2" : "shape-lvl1");

    // Render Pilihan Jawaban
    let html = "";
    matriksAktif.opsi.forEach(nilai => {
        html += `<button class="btn-choice" onclick="verifikasiJawaban(${nilai})">> Hasil: ${nilai}</button>`;
    });
    opsiWadah.innerHTML = html;

    MathJax.typesetPromise();
}

function verifikasiJawaban(nilaiDipilih) {
    if (nilaiDipilih === matriksAktif.solusiAsli) {
        score += 25;
        credits += 10;
        level++;
        cetakKonsol(`>> SUKSES: Dekripsi Berhasil! Komponen cocok. (+10 NC)`);
        alert("Retasan Tepat, Rip! Sektor dibersihkan.");
    } else {
        hp -= 25;
        cetakKonsol(`>> PERINGATAN: Serangan balik terdeteksi! Enkripsi menolak akses.`);
        alert("Aduh keliru, Rip! Tembok pengaman memotong HP-mu.");
    }

    updateUI();
    muatLevel();
}

// FITUR SHOP & INVENTORY
function beliItem(jenis) {
    if (jenis === 'heal' && credits >= 20) {
        credits -= 20;
        hp = Math.min(hp + 30, 100);
        cetakKonsol(">> ITEM: Memakai Injector HP. Integritas sistem naik.");
    } else if (jenis === 'score' && credits >= 30) {
        credits -= 30;
        score += 50;
        cetakKonsol(">> ITEM: Memasang Decrypter Drive. Score booster diaktifkan.");
    } else {
        alert("Nano-Credits tidak mencukupi untuk enkripsi item ini, Rip!");
        return;
    }
    updateUI();
}

function cetakKonsol(pesan) {
    document.getElementById('console-output').innerText = pesan;
}

function updateUI() {
    document.getElementById('player-hp').innerText = hp < 0 ? 0 : hp;
    document.getElementById('player-score').innerText = score;
    document.getElementById('current-level').innerText = level;
    document.getElementById('player-credits').innerText = credits;
}

function resetGame() {
    hp = 100; score = 0; level = 1; credits = 0;
    cetakKonsol(">> REBOOT: Semua cache sistem dikosongkan.");
    updateUI();
    muatLevel();
}

// INITIAL START
window.addEventListener('DOMContentLoaded', () => {
    updateUI();
    muatLevel();
});