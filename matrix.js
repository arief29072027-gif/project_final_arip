// ===================================================
// 1. KONTROL ENGINE DASHBOARD
// ===================================================
window.addEventListener("DOMContentLoaded", () => {
  const urlParams = new URLSearchParams(window.location.search);
  const tabTujuan = urlParams.get("tab") || "materi";
  switchTab(tabTujuan);
});

function kembaliKeCover() {
  window.location.href = "index.html";
}

function switchTab(tabId) {
  document
    .querySelectorAll(".tab-section")
    .forEach((s) => s.classList.add("hidden"));
  document
    .querySelectorAll(".menu-btn")
    .forEach((b) => b.classList.remove("active"));

  const target = document.getElementById("tab-" + tabId);
  if (target) target.classList.remove("hidden");

  const activeBtn = document.getElementById("btn-" + tabId);
  if (activeBtn) activeBtn.classList.add("active");

  if (tabId === "kuis") genKuis();

  document.querySelector(".content-area").scrollTop = 0;
  MathJax.typesetPromise();
}

function acakAngka(ordo) {
  let target =
    ordo === 2
      ? ["a11", "a12", "a21", "a22", "b11", "b12", "b21", "b22"]
      : ["c11", "c12", "c13", "c21", "c22", "c23", "c31", "c32", "c33"];
  target.forEach((id) => {
    document.getElementById(id).value = Math.floor(Math.random() * 5) + 1;
  });
}

// ===================================================
// 2. MODUL MATRIKS 2X2 (DET, ADJOIN, INVERS)
// ===================================================
function proses2x2(op) {
  const res = document.getElementById("res-2x2");
  res.classList.remove("hidden");

  let a11 = parseFloat(document.getElementById("a11").value) || 0,
    a12 = parseFloat(document.getElementById("a12").value) || 0;
  let a21 = parseFloat(document.getElementById("a21").value) || 0,
    a22 = parseFloat(document.getElementById("a22").value) || 0;
  let b11 = parseFloat(document.getElementById("b11").value) || 0,
    b12 = parseFloat(document.getElementById("b12").value) || 0;
  let b21 = parseFloat(document.getElementById("b21").value) || 0,
    b22 = parseFloat(document.getElementById("b22").value) || 0;

  let detA = a11 * a22 - a12 * a21;
  let html =
    "<h3><i class='fa-solid fa-code-branch'></i> Solusi Langkah demi Langkah:</h3>";

  if (op === "tambah") {
    html += `<p><b>Penjumlahan Elemen Seletak:</b></p>
                \\[ \\begin{bmatrix} ${a11}+${b11} & ${a12}+${b12} \\\\ ${a21}+${b21} & ${a22}+${b22} \\end{bmatrix} = \\begin{bmatrix} ${a11 + b11} & ${a12 + b12} \\\\ ${a21 + b21} & ${a22 + b22} \\end{bmatrix} \\]`;
  } else if (op === "kali") {
    let h11 = a11 * b11 + a12 * b21,
      h12 = a11 * b12 + a12 * b22;
    let h21 = a21 * b11 + a22 * b21,
      h22 = a21 * b12 + a22 * b22;
    html += `<p><b>Perkalian Aturan Baris &times; Kolom:</b></p>
                <p>Baris 1 &times; Kolom 1 = (${a11} &times; ${b11}) + (${a12} &times; ${b21}) = ${h11}</p>
                <p>Baris 1 &times; Kolom 2 = (${a11} &times; ${b12}) + (${a12} &times; ${b22}) = ${h12}</p>
                <p>Baris 2 &times; Kolom 1 = (${a21} &times; ${b11}) + (${a22} &times; ${b21}) = ${h21}</p>
                <p>Baris 2 &times; Kolom 2 = (${a21} &times; ${b12}) + (${a22} &times; ${b22}) = ${h22}</p>
                <p><b>Matriks Hasil Akhir:</b></p>\\[ \\begin{bmatrix} ${h11} & ${h12} \\\\ ${h21} & ${h22} \\end{bmatrix} \\]`;
  } else if (op === "det") {
    html += `<p><b>Rumus Determinan Det(A) = (a &times; d) - (b &times; c):</b></p>
                <p>Det(A) = (${a11} &times; ${a22}) - (${a12} &times; ${a21})</p>
                <p>Det(A) = ${a11 * a22} - ${a12 * a21} = <b class='text-purple'>${detA}</b></p>`;
  } else if (op === "adj") {
    html += `<p><b>Aturan Adjoin 2x2:</b> Tukar tempat diagonal utama (a dan d), lalu kalikan dengan negatif pada elemen diagonal sekunder (b dan c).</p>
                <p>Matriks Asal:</p> \\[ \\begin{bmatrix} ${a11} & ${a12} \\\\ ${a21} & ${a22} \\end{bmatrix} \\]
                <p><b>Hasil Adjoin A:</b></p> \\[ \\begin{bmatrix} ${a22} & ${-a12} \\\\ ${-a21} & ${a11} \\end{bmatrix} \\]`;
  } else if (op === "inv") {
    if (detA === 0) {
      html += `<p class='text-purple'><b>Matriks Singular!</b> Determinan bernilai 0, sehingga invers tidak terdefinisi.</p>`;
    } else {
      let i11 = Number((a22 / detA).toFixed(2)),
        i12 = Number((-a12 / detA).toFixed(2));
      let i21 = Number((-a21 / detA).toFixed(2)),
        i22 = Number((a11 / detA).toFixed(2));
      html += `<p><b>Rumus Invers: A&sup1; = (1 / Det(A)) &times; Adj(A)</b></p>
                    <p>A&sup1; = (1 / ${detA}) &times; Adjoin</p>
                    <p><b>Hasil Akhir Invers (Desimal):</b></p>\\[ \\begin{bmatrix} ${i11} & ${i12} \\\\ ${i21} & ${i22} \\end{bmatrix} \\]`;
    }
  }

  res.innerHTML = html;
  MathJax.typesetPromise();
}

// ===================================================
// 3. MODUL MATRIKS 3X3 (DET, ADJOIN, INVERS, & OBE)
// ===================================================
function proses3x3(op) {
  const res = document.getElementById("res-3x3");
  res.classList.remove("hidden");

  let c11 = parseFloat(document.getElementById("c11").value) || 0,
    c12 = parseFloat(document.getElementById("c12").value) || 0,
    c13 = parseFloat(document.getElementById("c13").value) || 0;
  let c21 = parseFloat(document.getElementById("c21").value) || 0,
    c22 = parseFloat(document.getElementById("c22").value) || 0,
    c23 = parseFloat(document.getElementById("c23").value) || 0;
  let c31 = parseFloat(document.getElementById("c31").value) || 0,
    c32 = parseFloat(document.getElementById("c32").value) || 0,
    c33 = parseFloat(document.getElementById("c33").value) || 0;

  let html =
    "<h3><i class='fa-solid fa-code-branch'></i> Solusi Langkah demi Langkah:</h3>";

  let dKanan = c11 * c22 * c33 + c12 * c23 * c31 + c13 * c21 * c32;
  let dKiri = c13 * c22 * c31 + c11 * c23 * c32 + c12 * c21 * c33;
  let det3x3 = dKanan - dKiri;

  let k11 = c22 * c33 - c23 * c32,
    k12 = -(c21 * c33 - c23 * c31),
    k13 = c21 * c32 - c22 * c31;
  let k21 = -(c12 * c33 - c13 * c32),
    k22 = c11 * c33 - c13 * c31,
    k23 = -(c11 * c32 - c12 * c31);
  let k31 = c12 * c23 - c13 * c22,
    k32 = -(c11 * c23 - c13 * c21),
    k33 = c11 * c22 - c12 * c21;

  let adj11 = k11,
    adj12 = k21,
    adj13 = k31;
  let adj21 = k12,
    adj22 = k22,
    adj23 = k32;
  let adj31 = k13,
    adj32 = k23,
    adj33 = k33;

  if (op === "det") {
    html += `
            <p><b>Metode Sarrus (Ekspansi Kolom):</b></p>
            \\[ \\begin{bmatrix} ${c11} & ${c12} & ${c13} \\\\ ${c21} & ${c22} & ${c23} \\\\ ${c31} & ${c32} & ${c33} \\end{bmatrix} \\begin{array}{ccc} ${c11} & ${c12} \\\\ ${c21} & ${c22} \\\\ ${c31} & ${c32} \\end{array} \\]
            <p><span style='color:#2ecc71;'><b>Diagonal Kanan (+):</b> (${c11}×${c22}×${c33}) + (${c12}×${c23}×${c31}) + (${c13}×${c21}×${c32}) = ${dKanan}</span></p>
            <p><span style='color:#ff6b6b;'><b>Diagonal Kiri (-):</b> (${c13}×${c22}×${c31}) + (${c11}×${c23}×${c32}) + (${c12}×${c21}×${c33}) = ${dKiri}</span></p>
            <p><b>Hasil Akhir Determinan:</b> ${dKanan} - ${dKiri} = <b class='text-cyan'>${det3x3}</b></p>
        `;
  } else if (op === "adj") {
    html += `
            <p><b>Matriks Kofaktor Hasil:</b></p>
            \\[ \\begin{bmatrix} ${k11} & ${k12} & ${k13} \\\\ ${k21} & ${k22} & ${k23} \\\\ ${k31} & ${k32} & ${k33} \\end{bmatrix} \\]
            <p><b>Matriks Adjoin Akhir (Transpos dari Kofaktor):</b></p>
            \\[ \\begin{bmatrix} ${adj11} & ${adj12} & ${adj13} \\\\ ${adj21} & ${adj22} & ${adj23} \\\\ ${adj31} & ${adj32} & ${adj33} \\end{bmatrix} \\]
        `;
  } else if (op === "inv") {
    if (det3x3 === 0) {
      html += `<p class='text-purple'><b>Matriks Singular!</b> Determinan bernilai 0, matriks ini tidak memiliki invers.</p>`;
    } else {
      html += `
                <p><b>Rumus Invers: A&sup1; = (1 / Det(A)) &times; Adj(A)</b></p>
                <p>A&sup1; = (1 / ${det3x3}) &times; Adjoin</p>
                <p><b>Matriks Invers Hasil Akhir (Desimal):</b></p>
                \\[ \\begin{bmatrix} ${(adj11 / det3x3).toFixed(2)} & ${(adj12 / det3x3).toFixed(2)} & ${(adj13 / det3x3).toFixed(2)} \\\\ ${(adj21 / det3x3).toFixed(2)} & ${(adj22 / det3x3).toFixed(2)} & ${(adj23 / det3x3).toFixed(2)} \\\\ ${(adj31 / det3x3).toFixed(2)} & ${(adj32 / det3x3).toFixed(2)} & ${(adj33 / det3x3).toFixed(2)} \\end{bmatrix} \\]
            `;
    }
  } else {
    let M = [
      [c11, c12, c13],
      [c21, c22, c23],
      [c31, c32, c33],
    ];
    function fM(row) {
      return row.map((n) => Number(n.toFixed(2))).join(" & ");
    }

    html += `<p><b>Matriks Awal:</b></p>\\[ \\begin{bmatrix} ${fM(M[0])} \\\\ ${fM(M[1])} \\\\ ${fM(M[2])} \\end{bmatrix} \\]`;

    if (M[0][0] === 0 && M[1][0] !== 0) {
      [M[0], M[1]] = [M[1], M[0]];
      html += `<p>OBE: Tukar Baris 1 & Baris 2</p>\\[ \\begin{bmatrix} ${fM(M[0])} \\\\ ${fM(M[1])} \\\\ ${fM(M[2])} \\end{bmatrix} \\]`;
    }
    if (M[0][0] !== 1 && M[0][0] !== 0) {
      let p = M[0][0];
      M[0] = M[0].map((x) => x / p);
      html += `<p>OBE: Baris 1 = Baris 1 / ${p.toFixed(2)}</p>\\[ \\begin{bmatrix} ${fM(M[0])} \\\\ ${fM(M[1])} \\\\ ${fM(M[2])} \\end{bmatrix} \\]`;
    }
    if (M[1][0] !== 0) {
      let f = M[1][0];
      M[1] = M[1].map((x, i) => x - f * M[0][i]);
      html += `<p>OBE: Baris 2 = Baris 2 - (${f.toFixed(2)}) Baris 1</p>\\[ \\begin{bmatrix} ${fM(M[0])} \\\\ ${fM(M[1])} \\\\ ${fM(M[2])} \\end{bmatrix} \\]`;
    }
    if (M[2][0] !== 0) {
      let f = M[2][0];
      M[2] = M[2].map((x, i) => x - f * M[0][i]);
      html += `<p>OBE: Baris 3 = Baris 3 - (${f.toFixed(2)}) Baris 1</p>\\[ \\begin{bmatrix} ${fM(M[0])} \\\\ ${fM(M[1])} \\\\ ${fM(M[2])} \\end{bmatrix} \\]`;
    }
    if (M[1][1] !== 1 && M[1][1] !== 0) {
      let p = M[1][1];
      M[1] = M[1].map((x) => x / p);
      html += `<p>OBE: Baris 2 = Baris 2 / ${p.toFixed(2)}</p>\\[ \\begin{bmatrix} ${fM(M[0])} \\\\ ${fM(M[1])} \\\\ ${fM(M[2])} \\end{bmatrix} \\]`;
    }
    if (M[2][1] !== 0) {
      let f = M[2][1];
      M[2] = M[2].map((x, i) => x - f * M[1][i]);
      html += `<p>OBE: Baris 3 = Baris 3 - (${f.toFixed(2)}) Baris 2</p>\\[ \\begin{bmatrix} ${fM(M[0])} \\\\ ${fM(M[1])} \\\\ ${fM(M[2])} \\end{bmatrix} \\]`;
    }
    if (M[2][2] !== 1 && M[2][2] !== 0) {
      let p = M[2][2];
      M[2] = M[2].map((x) => x / p);
      html += `<p>OBE: Baris 3 = Baris 3 / ${p.toFixed(2)}</p>\\[ \\begin{bmatrix} ${fM(M[0])} \\\\ ${fM(M[1])} \\\\ ${fM(M[2])} \\end{bmatrix} \\]`;
    }

    if (op === "gauss") {
      html += `<h4 class='text-cyan'><i class="fa-solid fa-square-check"></i> Hasil Eselon Baris (Gauss):</h4>\\[ \\begin{bmatrix} ${fM(M[0])} \\\\ ${fM(M[1])} \\\\ ${fM(M[2])} \\end{bmatrix} \\]`;
    } else if (op === "jordan") {
      if (M[1][2] !== 0) {
        let f = M[1][2];
        M[1] = M[1].map((x, i) => x - f * M[2][i]);
      }
      if (M[0][2] !== 0) {
        let f = M[0][2];
        M[0] = M[0].map((x, i) => x - f * M[2][i]);
      }
      if (M[0][1] !== 0) {
        let f = M[0][1];
        M[0] = M[0].map((x, i) => x - f * M[1][i]);
      }
      html += `<h4 class='text-cyan'><i class="fa-solid fa-square-check"></i> Hasil Akhir Gauss-Jordan:</h4>\\[ \\begin{bmatrix} ${fM(M[0])} \\\\ ${fM(M[1])} \\\\ ${fM(M[2])} \\end{bmatrix} \\]`;
    }
  }

  res.innerHTML = html;
  MathJax.typesetPromise();
}

// ===================================================
// 4. GENERATOR EVALUASI KUIS
// ===================================================
let kunci = 0;
function genKuis() {
  let a = Math.floor(Math.random() * 4) + 1,
    b = Math.floor(Math.random() * 4) + 1;
  let c = Math.floor(Math.random() * 4) + 1,
    d = Math.floor(Math.random() * 4) + 1;
  kunci = a * d - b * c;
  document.getElementById("kuis-soal").innerHTML = `
        <p style='color:var(--muted); font-size:1.1rem; margin-bottom:15px;'>Berapakah nilai <b>Determinan</b> dari Matriks 2x2 berikut?</p>
        \\[ M = \\begin{bmatrix} ${a} & ${b} \\\\ ${c} & ${d} \\end{bmatrix} \\]
    `;
  document.getElementById("ans-user").value = "";
  document.getElementById("kuis-msg").innerHTML = "";
  MathJax.typesetPromise();
}

function cekKuis() {
  let u = parseFloat(document.getElementById("ans-user").value);
  let msg = document.getElementById("kuis-msg");
  if (u === kunci) {
    msg.innerHTML =
      "<span style='color:#2ecc71; font-weight:bold;'><i class='fa-solid fa-circle-check'></i> Jawaban Kamu Benar! Hebat.</span>";
  } else {
    msg.innerHTML =
      "<span style='color:#ff4d4d; font-weight:bold;'><i class='fa-solid fa-circle-xmark'></i> Kurang tepat, hitung lagi dengan rumus (a &times; d) - (b &times; c)!</span>";
  }
}
