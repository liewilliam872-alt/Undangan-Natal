// =================================
// COUNTDOWN NATAL
// =================================

const eventDate = new Date("2026-12-20T17:00:00+07:00").getTime();

function updateCountdown() {
    const now = new Date().getTime();
    const distance = eventDate - now;

    if (distance <= 0) {
        console.log("Acara Natal sudah dimulai!");
        return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor(
        (distance % (1000 * 60 * 60 * 24)) /
        (1000 * 60 * 60)
    );
    const minutes = Math.floor(
        (distance % (1000 * 60 * 60)) /
        (1000 * 60)
    );
    const seconds = Math.floor(
        (distance % (1000 * 60)) / 1000
    );

    console.log(
        `Menuju Natal: ${days} hari ${hours} jam ${minutes} menit ${seconds} detik`
    );
}

updateCountdown();
setInterval(updateCountdown, 1000);


// =================================
// ANIMASI SALJU
// =================================

function createSnowflake() {
    const snowflake = document.createElement("div");

    snowflake.innerHTML = "❄";
    snowflake.style.position = "fixed";
    snowflake.style.top = "-20px";
    snowflake.style.left = Math.random() * 100 + "vw";
    snowflake.style.color = "white";
    snowflake.style.opacity = Math.random();
    snowflake.style.fontSize = Math.random() * 12 + 8 + "px";
    snowflake.style.pointerEvents = "none";
    snowflake.style.zIndex = "9999";

    document.body.appendChild(snowflake);

    const duration = Math.random() * 5000 + 5000;

    const animation = snowflake.animate(
        [
            { transform: "translateY(0) rotate(0deg)" },
            { transform: `translateY(${window.innerHeight + 50}px) rotate(360deg)` }
        ],
        {
            duration: duration,
            easing: "linear"
        }
    );

    animation.onfinish = () => {
        snowflake.remove();
    };
}

// Buat salju setiap 300 milidetik
if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    setInterval(createSnowflake, 300);
}


// =================================
// ANIMASI SCROLL
// =================================

const sections = document.querySelectorAll(
    ".about, .event, .gallery"
);

const observer = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("show");
            }
        });
    },
    {
        threshold: 0.15
    }
);

sections.forEach((section) => {
    section.classList.add("hidden");
    observer.observe(section);
});