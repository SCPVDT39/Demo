// =========================
// Hamburger Menu
// =========================

const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");

// メニューの開閉
menuToggle.addEventListener("click", () => {
    nav.classList.toggle("active");
    menuToggle.classList.toggle("active");

    // アクセシビリティ対応
    const isOpen = nav.classList.contains("active");
    menuToggle.setAttribute("aria-expanded", isOpen);
});

// メニュー内のリンクをクリックしたら閉じる
nav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
        nav.classList.remove("active");
        menuToggle.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
    });
});

// メニュー外をクリックしたら閉じる
document.addEventListener("click", (event) => {
    if (
        !menuToggle.contains(event.target) &&
        !nav.contains(event.target)
    ) {
        nav.classList.remove("active");
        menuToggle.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
    }
});