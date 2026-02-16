function goBack() {
    window.history.back();
}

const audio = document.getElementById('bgMusic');

// Musiqani yoqish/o'chirish funksiyasi
function toggleMusic() {
    if (audio.paused) {
        audio.play().catch(e => console.log("Xatolik:", e));
        localStorage.setItem('musicPlaying', 'true');
    } else {
        audio.pause();
        localStorage.setItem('musicPlaying', 'false');
    }
}

window.addEventListener('load', () => {
    const savedTime = localStorage.getItem('musicTime');
    const isPlaying = localStorage.getItem('musicPlaying');

    // 1. Vaqtni tiklash
    if (savedTime) {
        audio.currentTime = parseFloat(savedTime);
    }

    // 2. MUHIM: Sahifaning istalgan joyini bossa, musiqa davom etadi
    // Agar oldin yoniq bo'lgan bo'lsa yoki birinchi marta kirgan bo'lsa
    document.body.addEventListener('click', () => {
        if (isPlaying === 'true' || isPlaying === null) { 
            audio.play().catch(e => console.log("Ijro etish to'sildi"));
        }
    }, { once: true }); // Faqat bir marta ishlashi uchun
});

// Holatni saqlab borish
setInterval(() => {
    if (audio && !audio.paused) {
        localStorage.setItem('musicTime', audio.currentTime);
        localStorage.setItem('musicPlaying', 'true');
    }
}, 1000);