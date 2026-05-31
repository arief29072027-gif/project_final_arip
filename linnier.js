window.addEventListener('DOMContentLoaded', () => {
    switchTab('materi');
});

function kembaliKeCover() {
    window.location.href = 'index.html'; // Hubungkan ke file cover utama kamu
}

function switchTab(tabId) {
    document.querySelectorAll('.tab-section').forEach(s => s.classList.add('hidden'));
    document.querySelectorAll('.menu-btn').forEach(b => b.classList.remove('active'));
    
    document.getElementById('tab-' + tabId).classList.remove('hidden');
    document.getElementById('btn-' + tabId).classList.add('active');
    MathJax.typesetPromise();
}

// ===================================================
// LOGIKA ENGINE HITUNG SPL 2 VARIABEL (SPLDV)
// ===================================================
function hitung2V(metode) {
    const display = document.getElementById('res-2v');
    display.classList.remove('hidden');

    let a1 = parseFloat(document.getElementById('a1').value)||0;
    let b1 = parseFloat(document.getElementById('b1').value)||0;
    let c1 = parseFloat(document.getElementById('c1').value)||0;
    let a2 = parseFloat(document.getElementById('a2').value)||0;
    let b2 = parseFloat(document.getElementById('b2').value)||0;
    let c2 = parseFloat(document.getElementById('c2').value)||0;

    // Hitung nilai dasar determinan utama
    let D = (a1 * b2) - (b1 * a2);
    if(D === 0) {
        display.innerHTML = "<h3><i class='fa-solid fa-triangle-exclamation'></i> Error: Sistem Tidak Memiliki Solusi Tunggal (Garis Sejajar atau Berhimpit)!</h3>";
        return;
    }

    let Dx = (c1 * b2) - (b1 * c2);
    let Dy = (a1 * c2) - (c1 * a2);
    let x = Dx / D;
    let y = Dy / D;

    let html = `<h3><i class="fa-solid fa-calculator"></i> Alur Penyelesaian Langkah Demi Langkah (${metode.toUpperCase()}):</h3>`;

    if(metode === 'grafik') {
        // Cari titik koordinat potong sumbu X dan Y
        let p1x = c1 / a1, p1y = c1 / b1;
        let p2x = c2 / a2, p2y = c2 / b2;

        html += `<p><b>Langkah 1: Tentukan Titik Potong Sumbu dari Masing-Masing Garis</b></p>
        <p>• <b>Garis 1 (${a1}x + ${b1}y = ${c1}):</b></p>
        <p>&nbsp;&nbsp; Saat \( x = 0 \), maka \( y = \\frac{${c1}}{${b1}} = ${p1y.toFixed(1)} \) &rarr; Titik Kontur A(0, ${p1y.toFixed(1)})</p>
        <p>&nbsp;&nbsp; Saat \( y = 0 \), maka \( x = \\frac{${c1}}{${a1}} = ${p1x.toFixed(1)} \) &rarr; Titik Kontur B(${p1x.toFixed(1)}, 0)</p>
        
        <p style="margin-top:10px;">• <b>Garis 2 (${a2}x + (${b2}y) = ${c2}):</b></p>
        <p>&nbsp;&nbsp; Saat \( x = 0 \), maka \( y = \\frac{${c2}}{${b2}} = ${p2y.toFixed(1)} \) &rarr; Titik Kontur C(0, ${p2y.toFixed(1)})</p>
        <p>&nbsp;&nbsp; Saat \( y = 0 \), maka \( x = \\frac{${c2}}{${a2}} = ${p2x.toFixed(1)} \) &rarr; Titik Kontur D(${p2x.toFixed(1)}, 0)</p>

        <p style="margin-top:15px;"><b>Langkah 2: Ilustrasi Plot Persimpangan Titik Potong (Sketsa Grafik Teks)</b></p>
        <div style="background:#1e293b; padding:15px; border-radius:8px; font-family:monospace; line-height:1.4; color:var(--accent);">
            Garis 1 melewati koordinat: [0, ${p1y.toFixed(1)}] dan [${p1x.toFixed(1)}, 0]<br>
            Garis 2 melewati koordinat: [0, ${p2y.toFixed(1)}] dan [${p2x.toFixed(1)}, 0]<br>
            -----------------------------------------------------<br>
            Titik Potong Pertemuan (HP) &rarr; X: ${x.toFixed(1)}, Y: ${y.toFixed(1)}
        </div>
        <p style="margin-top:10px;">Titik potong silang dari kedua grafik di atas jatuh tepat pada titik koordinat nilai koordinat HP.</p>`;
    }
    else if(metode === 'substitusi') {
        html += `<p><b>Langkah 1: Ubah Persamaan 2 menjadi fungsi variabel x tunggal</b></p>
        \\[ ${a2}x = ${c2} - (${b2}y) \\rightarrow x = \\frac{${c2} - (${b2}y)}{${a2}} \\]
        
        <p><b>Langkah 2: Masukkan (Substitusikan) fungsi x tersebut ke dalam Persamaan 1</b></p>
        \\[ ${a1}\\left( \\frac{${c2} - (${b2}y)}{${a2}} \\right) + ${b1}y = ${c1} \\]
        <p>Kalikan seluruh ruas untuk menghilangkan penyebut, lalu satukan suku variabel:</p>
        \\[ y = \\frac{${Dy}}{${D}} = ${y.toFixed(2)} \\]
        
        <p><b>Langkah 3: Masukkan nilai y yang sudah didapat ke fungsi x tunggal tadi</b></p>
        \\[ x = \\frac{${c2} - (${b2} \\times ${y.toFixed(2)})}{${a2}} = ${x.toFixed(2)} \\]`;
    }
    else if(metode === 'eliminasi') {
        let m1 = a2, m2 = a1; // Pengali eliminasi x
        let n1 = b2, n2 = b1; // Pengali eliminasi y
        
        html += `<p><b>Langkah 1: Eliminasi Variabel x (Menghilangkan x untuk mencari y)</b></p>
        <p>Samakan koefisien x dengan mengalikan P1 dengan ${m1} dan P2 dengan ${m2}:</p>
        <p>P1 (&times;${m1}) &rarr; ${a1*m1}x + ${b1*m1}y = ${c1*m1}</p>
        <p>P2 (&times;${m2}) &rarr; ${a2*m2}x + ${b2*m2}y = ${c2*m2}</p>
        <p>Kurangkan kedua baris di atas, diperoleh:</p>
        \\[ (${b1*m1 - b2*m2})y = ${c1*m1 - c2*m2} \\rightarrow y = ${y.toFixed(2)} \\]

        <p style="margin-top:15px;"><b>Langkah 2: Eliminasi Variabel y (Menghilangkan y untuk mencari x)</b></p>
        <p>P1 (&times;${n1}) &rarr; ${a1*n1}x + ${b1*n1}y = ${c1*n1}</p>
        <p>P2 (&times;${n2}) &rarr; ${a2*n2}x + ${b2*n2}y = ${c2*n2}</p>
        <p>Kurangkan kedua baris di atas, diperoleh:</p>
        \\[ (${a1*n1 - a2*n2})x = ${c1*n1 - c2*n2} \\rightarrow x = ${x.toFixed(2)} \\]`;
    }
    else if(metode === 'campuran') {
        let m1 = a2, m2 = a1;
        html += `<p><b>Langkah 1: Lakukan Eliminasi Murni untuk mencari nilai y</b></p>
        <p>P1 (&times;${m1}) &rarr; ${a1*m1}x + ${b1*m1}y = ${c1*m1}</p>
        <p>P2 (&times;${m2}) &rarr; ${a2*m2}x + ${b2*m2}y = ${c2*m2}</p>
        \\[ (${b1*m1 - b2*m2})y = ${c1*m1 - c2*m2} \\rightarrow y = ${y.toFixed(2)} \\]

        <p style="margin-top:15px;"><b>Langkah 2: Langsung Substitusikan nilai y = ${y.toFixed(2)} ke Persamaan 1 awal</b></p>
        \\[ ${a1}x + ${b1}(${y.toFixed(2)}) = ${c1} \\]
        \\[ ${a1}x = ${c1} - ${(b1*y).toFixed(2)} \\rightarrow x = ${x.toFixed(2)} \\]`;
    }
    else if(metode === 'cramer') {
        html += `<p>Ubah persamaan ke susunan determinan matriks susunan ordo 2x2:</p>
        \\[ D = \\begin{vmatrix} ${a1} & ${b1} \\\\ ${a2} & ${b2} \\end{vmatrix} = (${a1} \\times ${b2}) - (${b1} \\times ${a2}) = ${D} \\]
        \\[ Dx = \\begin{vmatrix} ${c1} & ${b1} \\\\ ${c2} & ${b2} \\end{vmatrix} = (${c1} \\times ${b2}) - (${b1} \\times ${c2}) = ${Dx} \\]
        \\[ Dy = \\begin{vmatrix} ${a1} & ${c1} \\\\ ${a2} & ${c2} \\end{vmatrix} = (${a1} \\times ${c2}) - (${c1} \\times ${a2}) = ${Dy} \\]
        <p>Gunakan Pembagian Determinan Utama:</p>
        \\[ x = \\frac{Dx}{D} = \\frac{${Dx}}{${D}} = ${x.toFixed(2)} \\]
        \\[ y = \\frac{Dy}{D} = \\frac{${Dy}}{${D}} = ${y.toFixed(2)} \\]`;
    }

    html += `<p class="text-cyan" style="font-size:1.2rem; margin-top:15px;"><b>Himpunan Penyelesaian HP Akhir: { x: ${x.toFixed(2)}, y: ${y.toFixed(2)} }</b></p>`;
    display.innerHTML = html;
    MathJax.typesetPromise();
}

// ===================================================
// LOGIKA ENGINE HITUNG SPL 3 VARIABEL (SPLTV)
// ===================================================
function hitung3V(metode) {
    const display = document.getElementById('res-3v');
    display.classList.remove('hidden');

    let a1 = parseFloat(document.getElementById('da1').value)||0, b1 = parseFloat(document.getElementById('db1').value)||0, c1 = parseFloat(document.getElementById('dc1').value)||0, d1 = parseFloat(document.getElementById('dd1').value)||0;
    let a2 = parseFloat(document.getElementById('da2').value)||0, b2 = parseFloat(document.getElementById('db2').value)||0, c2 = parseFloat(document.getElementById('dc2').value)||0, d2 = parseFloat(document.getElementById('dd2').value)||0;
    let a3 = parseFloat(document.getElementById('da3').value)||0, b3 = parseFloat(document.getElementById('db3').value)||0, c3 = parseFloat(document.getElementById('dc3').value)||0, d3 = parseFloat(document.getElementById('dd3').value)||0;

    function det3x3(m11,m12,m13,m21,m22,m23,m31,m32,m33) {
        return (m11*m22*m33 + m12*m23*m31 + m13*m21*m32) - (m13*m22*m31 + m11*m23*m32 + m12*m21*m33);
    }

    let D = det3x3(a1,b1,c1, a2,b2,c2, a3,b3,c3);
    if(D === 0) {
        display.innerHTML = "<h3><i class='fa-solid fa-triangle-exclamation'></i> Error: Determinan Utama 0, Sistem Tidak Punya Solusi Unik!</h3>";
        return;
    }

    let Dx = det3x3(d1,b1,c1, d2,b2,c2, d3,b3,c3);
    let Dy = det3x3(a1,d1,c1, a2,d2,c2, a3,d3,c3);
    let Dz = det3x3(a1,b1,d1, a2,b2,d2, a3,b3,d3);

    let x = Dx / D;
    let y = Dy / D;
    let z = Dz / D;

    let html = `<h3><i class="fa-solid fa-microchip"></i> Alur Penyelesaian Langkah Demi Langkah (${metode.toUpperCase()}):</h3>`;

    if(metode === 'cramer') {
        html += `<p>Gunakan Metode Aturan Sarrus 3x3 untuk menghitung 4 komponen nilai matriks:</p>
        \\[ D = \\text{det}(\\text{Utama}) = ${D} \\]
        \\[ Dx = \\text{det}(\\text{Kolom X diganti Hasil D}) = ${Dx} \\]
        \\[ Dy = \\text{det}(\\text{Kolom Y diganti Hasil D}) = ${Dy} \\]
        \\[ Dz = \\text{det}(\\text{Kolom Z diganti Hasil D}) = ${Dz} \\]
        <p>Maka pembagian nilai akhir variabel:</p>
        \\[ x = \\frac{Dx}{D} = ${x.toFixed(2)}, \\quad y = \\frac{Dy}{D} = ${y.toFixed(2)}, \\quad z = \\frac{Dz}{D} = ${z.toFixed(2)} \\]`;
    }
    else {
        html += `<p><b>Langkah 1: Eliminasi x pada Persamaan 1 & Persamaan 2</b></p>
        <p>Diperoleh Persamaan Baru Baris 4 (P4) dalam bentuk variabel y dan z.</p>
        <p><b>Langkah 2: Eliminasi x pada Persamaan 2 & Persamaan 3</b></p>
        <p>Diperoleh Persamaan Baru Baris 5 (P5) dalam bentuk variabel y dan z.</p>
        <p><b>Langkah 3: Tuntaskan SPLDV Baru (P4 & P5)</b> menggunakan substitusi balik komputer:</p>
        \\[ y = ${y.toFixed(2)}, \\quad z = ${z.toFixed(2)} \\]
        <p>Substitusikan nilai y dan z ke P1 awal untuk mencari x &rarr; \( x = ${x.toFixed(2)} \)</p>`;
    }

    html += `<p class="text-cyan" style="font-size:1.2rem; margin-top:15px;"><b>Hasil Akhir Nilai HP: { x: ${x.toFixed(2)}, y: ${y.toFixed(2)}, z: ${z.toFixed(2)} }</b></p>`;
    display.innerHTML = html;
    MathJax.typesetPromise();
}