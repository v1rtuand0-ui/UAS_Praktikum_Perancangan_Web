// ===== Pencarian, filter, dan reset =====
const inputCari = document.getElementById("cari");
const pilihKategori = document.getElementById("kategori");
const tombolReset = document.getElementById("reset");
const daftarKartu = document.querySelectorAll(".kartu");
const pesanKosong = document.getElementById("kosong");
const teksJumlah = document.getElementById("jumlah");

function saringKartu() {
  const kata = inputCari.value.trim().toLowerCase();
  const kategori = pilihKategori.value;
  let jumlah = 0;

  daftarKartu.forEach((kartu) => {
    const cocokKata = kartu.textContent.toLowerCase().includes(kata);
    const cocokKategori = kategori === "semua" || kartu.dataset.kategori === kategori;
    kartu.hidden = !(cocokKata && cocokKategori);
    if (!kartu.hidden) jumlah++;
  });

  pesanKosong.hidden = jumlah > 0;
  teksJumlah.textContent = `Menampilkan ${jumlah} dari ${daftarKartu.length} kartu`;
}

inputCari.addEventListener("input", saringKartu);
pilihKategori.addEventListener("change", saringKartu);
tombolReset.addEventListener("click", () => {
  inputCari.value = "";
  pilihKategori.value = "semua";
  saringKartu();
  inputCari.focus();
});
saringKartu();

// ===== Validasi formulir =====
const form = document.getElementById("form-minat");
const pesanSukses = document.getElementById("sukses");

// Setiap aturan mengembalikan teks error, atau "" jika valid
const aturan = {
  nama: (v) => (v.length >= 3 ? "" : "Isi nama minimal 3 karakter."),
  email: (v) => (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? "" : "Isi email yang valid, contoh: nama@email.com."),
  topik: (v) => (v ? "" : "Pilih salah satu topik."),
  pesan: (v) => (v.length >= 10 ? "" : "Isi pesan minimal 10 karakter."),
};

function cekKolom(id) {
  const kolom = document.getElementById(id);
  const error = aturan[id](kolom.value.trim());
  document.getElementById(`err-${id}`).textContent = error;
  kolom.setAttribute("aria-invalid", error ? "true" : "false");
  return !error;
}

Object.keys(aturan).forEach((id) => {
  document.getElementById(id).addEventListener("input", () => {
    pesanSukses.textContent = "";
    if (document.getElementById(id).getAttribute("aria-invalid") === "true") cekKolom(id);
  });
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  pesanSukses.textContent = "";
  const salah = Object.keys(aturan).filter((id) => !cekKolom(id));

  if (salah.length > 0) {
    document.getElementById(salah[0]).focus();
    return;
  }

  const nama = document.getElementById("nama").value.trim();
  const topik = document.getElementById("topik").value;
  form.reset();
  Object.keys(aturan).forEach((id) => document.getElementById(id).removeAttribute("aria-invalid"));
  pesanSukses.textContent = `Terima kasih, ${nama}. Pertanyaan tentang ${topik.toLowerCase()} berhasil dikirim (simulasi).`;
});
