// JavaScriptによるアニメーションの有効化
document.documentElement.classList.add("js-enabled");

// アニメーション対象を取得
const revealElements = document.querySelectorAll(
    ".about .reveal, .contents .reveal"
);

// スクロール監視
const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");

            // 一度表示した要素は監視を終了
            observer.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.15
});

// 各要素の監視を開始
revealElements.forEach(element => {
    revealObserver.observe(element);
});