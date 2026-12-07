/* Лабораторная работа № 10. Работа с jQuery */

// Код выполняется, когда DOM полностью построен
$(document).ready(function () {

    /* ============================================================
       Задание 1. Основы селекторов и манипуляций
       ============================================================ */

    $("#changeBtn").on("click", function () {
        // 1. Меняем текст заголовка страницы
        $("#pageTitle").text("Список дел обновлён с помощью jQuery");

        // 2. Чётные пункты — серые, нечётные — белые.
        //    :nth-child(even/odd) считает с 1, как и привычная нумерация списка
        $("#todoList li:nth-child(even)").css("background-color", "#d3d3d3");
        $("#todoList li:nth-child(odd)").css("background-color", "#ffffff");

        // 3. Добавляем новый пункт в конец списка (только один раз)
        if ($("#todoList li.new-item").length === 0) {
            const $newItem = $("<li>", { "class": "new-item", text: "Изучить jQuery" });
            $("#todoList").append($newItem);

            // Новый пункт тоже красим: по счёту он может быть чётным или нечётным
            const isEven = $("#todoList li").length % 2 === 0;
            $newItem.css("background-color", isEven ? "#d3d3d3" : "#ffffff")
                    .hide()
                    .fadeIn(400);
        }
    });


    /* ============================================================
       Задание 2. Работа с событиями и формами
       ============================================================ */

    const $name = $("#userName");
    const $nameError = $("#nameError");

    // Проверка поля «Имя»: пустое — красная рамка
    function checkName() {
        const isEmpty = $.trim($name.val()) === "";
        $name.toggleClass("invalid", isEmpty);
        $nameError.toggle(isEmpty);
        return !isEmpty;
    }

    // Событие blur — поле потеряло фокус
    $name.on("blur", checkName);

    // Как только пользователь начал печатать, убираем подсветку
    $name.on("input", function () {
        if ($.trim($name.val()) !== "") {
            $name.removeClass("invalid");
            $nameError.hide();
        }
    });

    // Отправка формы без перезагрузки страницы
    $("#loginForm").on("submit", function (event) {
        event.preventDefault();

        if (!checkName()) {
            $name.trigger("focus");
            return;
        }

        const userName = $.trim($name.val());

        // .text() безопасно вставляет текст (теги из поля не выполнятся)
        $("#greeting")
            .hide()
            .text("Привет, " + userName + "!")
            .fadeIn(400);
    });
});
