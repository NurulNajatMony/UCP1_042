// 1. Array untuk menampung data anggota baru (Simulasi)
let daftarAnggota = [];

// 2. Logika Form di halaman form.html
const form = document.getElementById('memberForm');
if (form) {
    form.addEventListener('submit', function(e) {
        e.preventDefault();

        const nama = document.getElementById('nama').value;
        const email = document.getElementById('email').value;
        const minat = document.getElementById('minat').value;

        // Simpan ke array
        daftarAnggota.push({ nama, email, minat });

        // Tampilkan alert dan hasil input
        alert("Selamat " + nama + ", data berhasil dikirim!");
        document.getElementById('result').innerHTML = "Input Terakhir: " + nama + " (" + minat + ")";
        
        form.reset();
    });
}

// 3. Logika Multimedia di gallery.html
function playMusic() {
    document.getElementById('myAudio').play();
}

function pauseMusic() {
    document.getElementById('myAudio').pause();
}

function changeImg() {
    document.getElementById('myImage').src = "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=400";
    alert("Gambar Galaxy diperbarui!");
}