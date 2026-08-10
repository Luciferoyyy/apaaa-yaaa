// ===============================
// Ambil Semua Foto
// ===============================

const photos = document.querySelectorAll(".photo-card");

// ===============================
// Animasi Muncul
// ===============================

photos.forEach((photo,index)=>{

    setTimeout(()=>{

        photo.classList.add("show");

    },index*150);

});

// ===============================
// Efek Melayang (Smooth)
// ===============================

photos.forEach((photo) => {

    const start = Math.random() * Math.PI * 2;

    function float() {

        const time = performance.now() * 0.001;

        const y = Math.sin(time * 0.7 + start) * 5;

        photo.style.setProperty("--float-y", `${y}px`);

        requestAnimationFrame(float);
    }

    float();

});

// ===============================
// Klik Foto
// ===============================

photos.forEach(photo=>{

    photo.addEventListener("click",()=>{

        if(photo.classList.contains("active")){

            photo.classList.remove("active");

        }else{

            photos.forEach(p=>p.classList.remove("active"));

            photo.classList.add("active");

        }

    });

});

// ===============================
// Tombol Lanjut
// ===============================

const nextBtn=document.getElementById("nextBtn");

nextBtn.addEventListener("click",()=>{

    document.body.style.opacity="0";

    setTimeout(()=>{

        location.href="kue.html";

    },800);

});

const starsContainer = document.getElementById("stars");

const totalStars = 250;

for (let i = 0; i < totalStars; i++) {
    const star = document.createElement("div");
    star.classList.add("star");

    // Posisi random
    star.style.left = Math.random() * 100 + "vw";
    star.style.top = Math.random() * 100 + "vh";

    // Ukuran random
    const size = Math.random() * 3 + 1;
    star.style.width = size + "px";
    star.style.height = size + "px";

    // Durasi animasi random
    star.style.animationDuration = (Math.random() * 3 + 2) + "s";

    // Delay random supaya tidak berkedip bersamaan
    star.style.animationDelay = (Math.random() * 5) + "s";

    starsContainer.appendChild(star);
}