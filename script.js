
/* =========================================
   BAGIAN 1: MENGHITUNG UMUR OTOMATIS
========================================= */

// Mengambil kolom tanggal lahir dari HTML berdasarkan ID
const inputTanggal = document.getElementById("tanggalLahir");

// Mengambil semua elemen yang memiliki class umur
const tempatUmur = document.querySelectorAll(".umur");

// Membuat fungsi untuk menghitung umur berdasarkan tanggal lahir
function hitungUmur() {

    // Mengambil nilai tanggal yang dipilih pengguna
    const nilaiTanggal = inputTanggal.value;

    // Memeriksa apakah kolom tanggal lahir masih kosong
    if (nilaiTanggal === "") {

        // Mengulang semua tempat untuk menampilkan umur
        tempatUmur.forEach(function (tempat) {

            // Menampilkan tulisan jika tanggal lahir belum diisi
            tempat.textContent = "Belum diisi";
        });

        // Menghentikan fungsi jika tanggal belum diisi
        return;
    }

    // Memisahkan nilai tanggal menjadi tahun, bulan, dan tanggal
    const bagianTanggal = nilaiTanggal.split("-");

    // Mengambil bagian tahun dan mengubahnya menjadi angka
    const tahun = Number(bagianTanggal[0]);

    // Mengambil bagian bulan dan mengubahnya menjadi angka
    const bulan = Number(bagianTanggal[1]);

    // Mengambil bagian tanggal dan mengubahnya menjadi angka
    const tanggal = Number(bagianTanggal[2]);

    // Membuat objek tanggal lahir berdasarkan nilai yang dipilih
    // Bulan dikurangi 1 karena perhitungan bulan pada JavaScript dimulai dari 0
    const tanggalLahir = new Date(tahun, bulan - 1, tanggal);

    // Mengambil tanggal hari ini
    const hariIni = new Date();

    // Mengatur jam menjadi 00:00:00 agar perbandingan hanya berdasarkan tanggal
    hariIni.setHours(0, 0, 0, 0);

    // Memeriksa apakah tanggal lahir berada di masa depan
    if (tanggalLahir > hariIni) {

        // Mengulang semua tempat untuk menampilkan umur
        tempatUmur.forEach(function (tempat) {

            // Menampilkan pesan jika tanggal lahir tidak valid
            tempat.textContent = "Tanggal tidak valid";
        });

        // Menghentikan fungsi jika tanggal lahir berada di masa depan
        return;
    }

    // Menghitung selisih tahun antara tahun sekarang dan tahun lahir
    let umur = hariIni.getFullYear() - tanggalLahir.getFullYear();

    // Menghitung selisih bulan antara bulan sekarang dan bulan lahir
    const selisihBulan = hariIni.getMonth() - tanggalLahir.getMonth();

    // Memeriksa apakah ulang tahun pada tahun ini belum tiba
    if (
        selisihBulan < 0 ||
        (selisihBulan === 0 && hariIni.getDate() < tanggalLahir.getDate())
    ) {

        // Mengurangi umur satu tahun jika ulang tahun belum tiba
        umur--;
    }

    // Mengulang semua tempat yang menampilkan umur
    tempatUmur.forEach(function (tempat) {

        // Menampilkan hasil umur dalam satuan tahun
        tempat.textContent = umur + " Tahun";
    });
}

// Menjalankan perhitungan umur ketika website pertama kali dibuka
hitungUmur();

// Menjalankan kembali perhitungan ketika tanggal lahir diubah pengguna
inputTanggal.addEventListener("change", hitungUmur);


/* =========================================
   BAGIAN 2: MENAMPILKAN TANGGAL DAN WAKTU
========================================= */

// Membuat fungsi untuk menampilkan tanggal dan waktu saat ini
function tampilkanTanggal() {

    // Membuat objek tanggal berdasarkan waktu saat ini
    const sekarang = new Date();

    // Mengubah tanggal dan waktu ke format lokal Indonesia
    const waktuIndonesia = sekarang.toLocaleString("id-ID");

    // Mengambil elemen dengan ID tanggal dari HTML
    // Kemudian menampilkan tanggal dan waktu di dalam elemen tersebut
    document.getElementById("tanggal").textContent =
        "Tanggal dan Waktu: " + waktuIndonesia;
}

// Menjalankan fungsi untuk menampilkan tanggal dan waktu pertama kali
tampilkanTanggal();

// Mengulang fungsi setiap 1000 milidetik atau satu detik
setInterval(tampilkanTanggal, 1000);


/* =========================================
   BAGIAN 3: MENGGANTI MODE TERANG DAN GELAP
========================================= */

// Mengambil tombol mode gelap dari HTML berdasarkan ID
const tombolMode = document.getElementById("tombolMode");

// Menambahkan event click agar perintah berjalan ketika tombol ditekan
tombolMode.addEventListener("click", function () {

    // Menambahkan atau menghapus class gelap pada elemen body
    document.body.classList.toggle("gelap");

    // Memeriksa apakah elemen body memiliki class gelap
    if (document.body.classList.contains("gelap")) {

        // Mengubah tulisan tombol menjadi Mode Terang
        tombolMode.textContent = "Mode Terang";

    } else {

        // Mengembalikan tulisan tombol menjadi Mode Gelap
        tombolMode.textContent = "Mode Gelap";
    }
});


/* =========================================
   BAGIAN 4: TOMBOL KEMBALI KE ATAS
========================================= */

// Mengambil tombol kembali ke atas dari HTML berdasarkan ID
const tombolAtas = document.getElementById("tombolAtas");

// Menjalankan fungsi ketika pengguna menggulir halaman
window.onscroll = function () {

    // Memeriksa apakah posisi gulir halaman sudah lebih dari 200 piksel
    if (document.documentElement.scrollTop > 200) {

        // Menampilkan tombol kembali ke atas
        tombolAtas.style.display = "block";

    } else {

        // Menyembunyikan tombol ketika halaman masih berada di bagian atas
        tombolAtas.style.display = "none";
    }
};

// Menambahkan event click pada tombol kembali ke atas
tombolAtas.addEventListener("click", function () {

    // Menggulir halaman kembali ke posisi paling atas
    window.scrollTo({

        // Menentukan posisi tujuan gulir yaitu paling atas
        top: 0,

        // Membuat gerakan gulir menjadi halus
        behavior: "smooth"
    });
});


/* =========================================
   BAGIAN 5: VALIDASI FORMULIR PESAN
========================================= */

// Mengambil formulir pesan dari HTML berdasarkan ID
const formPesan = document.getElementById("formPesan");

// Mengambil elemen untuk menampilkan hasil validasi
const hasil = document.getElementById("hasil");

// Menambahkan event submit ketika formulir dikirim
formPesan.addEventListener("submit", function (event) {

    // Mencegah formulir mengirim data dengan memuat ulang halaman
    event.preventDefault();

    // Mengambil isi kolom nama dan menghapus spasi di awal serta akhir
    const nama = document.getElementById("nama").value.trim();

    // Mengambil isi kolom email dan menghapus spasi di awal serta akhir
    const email = document.getElementById("email").value.trim();

    // Mengambil isi kolom pesan dan menghapus spasi di awal serta akhir
    const pesan = document.getElementById("pesan").value.trim();

    // Memeriksa apakah kolom nama, email, atau pesan masih kosong
    if (nama === "" || email === "" || pesan === "") {

        // Menampilkan pesan jika ada kolom yang belum diisi
        hasil.textContent = "Semua kolom harus diisi!";

        // Mengubah warna pesan menjadi merah
        hasil.style.color = "red";

        // Menghentikan pemeriksaan jika masih ada kolom kosong
        return;
    }

    // Membuat pola untuk memeriksa format alamat email
    const polaEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    // Memeriksa apakah alamat email sesuai dengan pola yang ditentukan
    if (!polaEmail.test(email)) {

        // Menampilkan pesan jika format email belum benar
        hasil.textContent = "Format email belum benar!";

        // Mengubah warna pesan menjadi merah
        hasil.style.color = "red";

        // Menghentikan pemeriksaan jika format email tidak sesuai
        return;
    }

    // Menampilkan pesan jika semua kolom sudah terisi dan email sesuai
    hasil.textContent =
        "Terima kasih, " + nama + "! Pesan berhasil diperiksa.";

    // Mengubah warna pesan menjadi hijau
    hasil.style.color = "green";

    // Mengosongkan seluruh kolom formulir setelah pemeriksaan berhasil
    formPesan.reset();
});


// =============================================
// FITUR GALERI FOTO ORGANISASI DAN PENGALAMAN
// =============================================


// Mengambil semua foto galeri di dalam bagian pengalaman
const fotoGaleri = document.querySelectorAll(
    "#pengalaman .foto-galeri"
);


// Mengambil elemen modal pembesar foto
const modalSertifikat = document.getElementById(
    "modalSertifikat"
);


// Mengambil elemen tempat menampilkan foto besar
const gambarBesar = document.getElementById(
    "gambarBesar"
);


// Mengambil elemen keterangan foto
const keteranganSertifikat = document.getElementById(
    "keteranganSertifikat"
);


// Mengambil tombol untuk menutup modal
const tutupSertifikat = document.getElementById(
    "tutupSertifikat"
);


// =============================================
// MEMBUKA FOTO KETIKA DIKLIK
// =============================================


// Mengulang setiap foto yang ditemukan
fotoGaleri.forEach(function(foto) {

    // Menambahkan perintah ketika foto diklik
    foto.addEventListener("click", function() {

        // Menampilkan modal pembesar foto
        modalSertifikat.style.display = "flex";

        // Mengambil alamat foto yang dipilih
        gambarBesar.src = foto.src;

        // Mengambil teks alternatif foto sebagai keterangan
        keteranganSertifikat.textContent = foto.alt;

        // Mengatur deskripsi gambar besar
        gambarBesar.alt = foto.alt;

    });

});


// =============================================
// MENUTUP FOTO DENGAN TOMBOL SILANG
// =============================================


// Menambahkan perintah ketika tombol silang diklik
tutupSertifikat.addEventListener("click", function() {

    // Menyembunyikan modal pembesar foto
    modalSertifikat.style.display = "none";

});


// =============================================
// MENUTUP FOTO DENGAN KLIK LATAR BELAKANG
// =============================================


// Menambahkan perintah klik pada area modal
modalSertifikat.addEventListener("click", function(event) {

    // Memeriksa apakah bagian yang diklik adalah latar belakang
    if (event.target === modalSertifikat) {

        // Menyembunyikan modal pembesar foto
        modalSertifikat.style.display = "none";

    }

});


// =============================================
// MENUTUP FOTO DENGAN TOMBOL ESCAPE
// =============================================


// Menambahkan perintah untuk mendeteksi tombol keyboard
document.addEventListener("keydown", function(event) {

    // Memeriksa apakah tombol Escape ditekan
    if (event.key === "Escape") {

        // Menyembunyikan modal pembesar foto
        modalSertifikat.style.display = "none";

    }

});
