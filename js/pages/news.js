document.addEventListener("DOMContentLoaded", () => {

    console.log("News page loaded.");

    const filterButtons = document.querySelectorAll(".news-filter-button");
    const newsItems = document.querySelectorAll(".news-item");

    // カテゴリー切り替え
    filterButtons.forEach(button => {

        button.addEventListener("click", () => {

            const selectedCategory = button.dataset.category;

            // ボタンの選択状態を変更
            filterButtons.forEach(btn => {
                btn.classList.remove("active");
            });

            button.classList.add("active");


            // お知らせを絞り込む
            newsItems.forEach(item => {

                const itemCategory = item.dataset.category;

                if (
                    selectedCategory === "all" ||
                    itemCategory === selectedCategory
                ) {
                    item.hidden = false;
                } else {
                    item.hidden = true;
                }

            });

        });

    });

});