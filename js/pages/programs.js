// =========================
// PROGRAMS PAGE
// =========================

document.addEventListener("DOMContentLoaded", () => {

    console.log("Programs page loaded.");

    const dayButtons = document.querySelectorAll(".day-button");
    const scheduleItems = document.querySelectorAll(".schedule-item");

    // DAY切り替え
    dayButtons.forEach(button => {

        button.addEventListener("click", () => {

            const selectedDay = button.dataset.day;

            // ボタンの状態を変更
            dayButtons.forEach(btn => {
                btn.classList.remove("active");
            });

            button.classList.add("active");

            // スケジュールを切り替え
            scheduleItems.forEach(item => {

                if (item.dataset.day === selectedDay) {
                    item.hidden = false;
                } else {
                    item.hidden = true;
                }

            });

        });

    });

});