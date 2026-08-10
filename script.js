const gift = document.getElementById("gift");
const music = document.getElementById("music");

gift.addEventListener("click", () => {

    // Mencegah klik berulang
    gift.style.pointerEvents = "none";

    // Buka tutup kado
    gift.classList.add("open");

    // Putar musik
    music.play().catch(() => {
        console.log("Musik belum bisa diputar.");
    });

    // Confetti kiri
    confetti({
        particleCount: 120,
        spread: 70,
        origin: {
            x: 0.2,
            y: 0.6
        }
    });

    // Confetti kanan
    confetti({
        particleCount: 120,
        spread: 70,
        origin: {
            x: 0.8,
            y: 0.6
        }
    });

    // Confetti tengah
    setTimeout(() => {
        confetti({
            particleCount: 180,
            spread: 120,
            origin: {
                y: 0.6
            }
        });
    }, 300);

    // Pindah halaman
    setTimeout(() => {
        window.location.href = "music.html";
    }, 2500);

});