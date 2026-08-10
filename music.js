// =========================
// ELEMENT
// =========================

const audio = document.getElementById("audio");
const playBtn = document.getElementById("play");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");
const progress = document.getElementById("progress");
const current = document.getElementById("current");
const duration = document.getElementById("duration");
const vinyl = document.querySelector(".vinyl");
const bars = document.querySelectorAll(".visualizer span");
const needle = document.querySelector(".needle");
const skip = document.getElementById("skip");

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

// =========================
// FORMAT WAKTU
// =========================

function formatTime(time){

    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);

    return `${minutes}:${seconds < 10 ? "0" : ""}${seconds}`;

}

// =========================
// SAAT LAGU SIAP
// =========================

audio.addEventListener("loadedmetadata",()=>{

    duration.textContent = formatTime(audio.duration);

    progress.max = Math.floor(audio.duration);

});

// =========================
// UPDATE PROGRESS
// =========================

audio.addEventListener("timeupdate",()=>{

    progress.value = audio.currentTime;

    current.textContent = formatTime(audio.currentTime);

});

// =========================
// GESER PROGRESS
// =========================

progress.addEventListener("input",()=>{

    audio.currentTime = progress.value;

});

// =========================
// PLAY
// =========================

function playMusic(){

    audio.play();

    playBtn.innerHTML = "❙❙";

    vinyl.style.animationPlayState = "running";

    needle.style.transform = "rotate(18deg)";

    bars.forEach(bar=>{

        bar.style.animationPlayState = "running";

    });

}

// =========================
// PAUSE
// =========================

function pauseMusic(){

    audio.pause();

    playBtn.innerHTML = "▶";

    vinyl.style.animationPlayState = "paused";

    needle.style.transform = "rotate(28deg)";

    bars.forEach(bar=>{

        bar.style.animationPlayState = "paused";

    });

}

// =========================
// PLAY / PAUSE BUTTON
// =========================

playBtn.addEventListener("click",()=>{

    if(audio.paused){

        playMusic();

    }else{

        pauseMusic();

    }

});

// =========================
// VISUALIZER AWAL PAUSE
// =========================

bars.forEach(bar=>{

    bar.style.animationPlayState = "paused";

});

vinyl.style.animationPlayState = "paused";

// =========================
// AUTOPLAY (jika browser mengizinkan)
// =========================

window.addEventListener("load",()=>{

    audio.play().then(()=>{

        playMusic();

    }).catch(()=>{

        pauseMusic();

    });

});

// =========================
// PREVIOUS
// =========================

prevBtn.addEventListener("click",()=>{

    audio.currentTime = 0;

});

// =========================
// NEXT
// =========================

nextBtn.addEventListener("click",()=>{

    audio.currentTime = audio.duration - 1;

});

// =========================
// SAAT LAGU SELESAI
// =========================

audio.addEventListener("ended",()=>{

    pauseMusic();

});

// =========================
// SKIP
// =========================

skip.addEventListener("click",()=>{

    window.location.href = "gallery.html";

});

// =========================
// KEYBOARD
// =========================

document.addEventListener("keydown",(e)=>{

    if(e.code==="Space"){

        e.preventDefault();

        if(audio.paused){

            playMusic();

        }else{

            pauseMusic();

        }

    }

});

// =========================
// EFEK GLOW PLAY BUTTON
// =========================

setInterval(()=>{

    if(!audio.paused){

        playBtn.style.transform = "scale(1.08)";

        setTimeout(()=>{

            playBtn.style.transform = "scale(1)";

        },300);

    }

},800);

// =========================
// VOLUME
// =========================

audio.volume = 10.0;
