// 1. Tentukan Waktu "Sekarang" saat halaman dimuat
const startTime = new Date();

// 2. Tentukan Target: Tepat 1 Tahun dari Sekarang
const targetDate = new Date(startTime);
targetDate.setFullYear(startTime.getFullYear() + 1);

// Menampilkan teks target tanggal agar user tahu
const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' };
document.getElementById('target-date-text').innerText = targetDate.toLocaleDateString('id-ID', options);

function updateCountdown() {
    const now = new Date().getTime();
    const distance = targetDate.getTime() - now;

    // Perhitungan Waktu
    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    // Update DOM dengan format 2 digit (09, 08, dst)
    document.getElementById("days").innerText = days < 10 ? "0" + days : days;
    document.getElementById("hours").innerText = hours < 10 ? "0" + hours : hours;
    document.getElementById("minutes").innerText = minutes < 10 ? "0" + minutes : minutes;
    document.getElementById("seconds").innerText = seconds < 10 ? "0" + seconds : seconds;

    // Jika waktu habis
    if (distance < 0) {
        document.querySelector("h1").innerText = "SYSTEM ONLINE";
        document.querySelector("h1").setAttribute("data-text", "SYSTEM ONLINE");
        document.getElementById("days").innerText = "00";
        document.getElementById("hours").innerText = "00";
        document.getElementById("minutes").innerText = "00";
        document.getElementById("seconds").innerText = "00";
    }
}

// Jalankan fungsi setiap 1 detik
setInterval(updateCountdown, 1000);
updateCountdown(); // Jalankan langsung agar tidak ada delay saat load