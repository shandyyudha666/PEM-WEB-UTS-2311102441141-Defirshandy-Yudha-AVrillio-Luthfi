const form = document.getElementById('formMahasiswa');
const tabel = document.getElementById('tabelMahasiswa').getElementsByTagName('tbody')[0];

// Ambil data dari localStorage atau buat array kosong
let dataMahasiswa = JSON.parse(localStorage.getItem('dataMahasiswa')) || [];

// Fungsi menampilkan data ke tabel
function tampilkanData() {
  tabel.innerHTML = ""; 
  dataMahasiswa.forEach((mhs, index) => {
    const row = tabel.insertRow();

    row.insertCell(0).innerText = index + 1;
    row.insertCell(1).innerText = mhs.nama;
    row.insertCell(2).innerText = mhs.nim;
    row.insertCell(3).innerText = mhs.semester;
    row.insertCell(4).innerText = mhs.prodi;
    row.insertCell(5).innerText = mhs.email;

    const aksiCell = row.insertCell(6);
    const btnHapus = document.createElement('button');
    btnHapus.innerText = "Hapus";
    btnHapus.classList.add('btn-hapus');
    btnHapus.onclick = () => hapusData(index);
    aksiCell.appendChild(btnHapus);
  });
}

// Simpan data ke localStorage
function simpanData() {
  localStorage.setItem('dataMahasiswa', JSON.stringify(dataMahasiswa));
}

// Hapus data
function hapusData(index) {
  if (confirm("Yakin ingin menghapus data ini?")) {
    dataMahasiswa.splice(index, 1);
    simpanData();
    tampilkanData();
  }
}

// Saat form disubmit
form.addEventListener('submit', (event) => {
  event.preventDefault();

  const nama = document.getElementById('nama').value;
  const nim = document.getElementById('nim').value;
  const semester = document.getElementById('semester').value;
  const prodi = document.getElementById('prodi').value;
  const email = document.getElementById('email').value;

  dataMahasiswa.push({ nama, nim, semester, prodi, email });
  simpanData();
  tampilkanData();

  form.reset();
});

// Tampilkan data saat halaman dibuka
tampilkanData();
