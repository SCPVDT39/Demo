document.addEventListener("DOMContentLoaded", () => {

    console.log("Stage page loaded.");

    const dayButtons = document.querySelectorAll(".stage-day-button");
    const stageItems = document.querySelectorAll(".stage-item");

    dayButtons.forEach(button => {

        button.addEventListener("click", () => {

            const selectedDay = button.dataset.day;

            // ボタンの選択状態を変更
            dayButtons.forEach(btn => {
                btn.classList.remove("active");
            });

            button.classList.add("active");


            // 選択した日のスケジュールだけ表示
            stageItems.forEach(item => {

                if (item.dataset.day === selectedDay) {
                    item.hidden = false;
                } else {
                    item.hidden = true;
                }

            });

        });

    });

});