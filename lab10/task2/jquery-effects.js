/* ============================================================
   Лабораторная работа № 10. Дополнительное задание
   Элементы jQuery на сайте-визитке:
   1) плавная прокрутка по пунктам меню — .animate({ scrollTop });
   2) появление карточек при прокрутке — .animate({ opacity, top }) + .delay();
   3) заполнение полосок навыков и счётчик процентов — .animate() со step;
   4) счётчики чисел в «Моих достижениях» — $({}).animate();
   5) счётчик символов в отзыве — .on("input"), .text(), .toggleClass();
   6) раскрывающийся блок «Как я работаю» — .slideToggle().
   ============================================================ */

$(function () {

    const $window = $(window);

    // Если в системе включено «уменьшение движения» — анимации делаем мгновенными
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) {
        $.fx.off = true;
    }

    // Высота липкой шапки, чтобы заголовок раздела не прятался под ней
    function headerHeight() {
        return $("#siteHeader").outerHeight() || 0;
    }

    // Виден ли элемент на экране (верх элемента выше нижних 10% окна)
    function isInView($el) {
        return $el.offset().top < $window.scrollTop() + $window.height() * 0.9;
    }


    /* ---------- 1. Плавная прокрутка по ссылкам-якорям ---------- */

    $('a[href^="#"]').on("click", function (event) {
        const target = $(this).attr("href");
        if (target === "#" || $(target).length === 0) return;

        event.preventDefault();

        $("html, body")
            .stop()
            .animate({ scrollTop: $(target).offset().top - headerHeight() + 1 }, 700, "swing");

        // Меняем адрес в строке браузера без «прыжка» страницы
        history.pushState(null, "", target);
    });


    /* ---------- 2. Появление карточек при прокрутке ---------- */

    const $revealItems = $(".achievement, .tech, .contacts__card, .feedback__form, .process");

    // Прячем карточки заранее (CSS-класс задаёт opacity: 0 и сдвиг вниз)
    $revealItems.addClass("js-reveal");

    function revealOnScroll() {
        $revealItems.filter(".js-reveal:not(.revealed)").each(function () {
            const $item = $(this);
            if (!isInView($item)) return;

            $item.addClass("revealed");

            // Карточки одного ряда появляются по очереди, с задержкой
            const index = $item.parent().children().index($item);

            $item
                .delay(reduceMotion ? 0 : index * 120)
                .animate({ opacity: 1, top: 0 }, 600, "swing");
        });
    }


    /* ---------- 3. Полоски навыков и проценты ---------- */

    const $techSection = $("#tech");
    let barsFilled = false;

    // Добавляем к каждой полоске подпись с процентами
    $(".tech__bar").each(function () {
        $(this).closest(".tech__level")
               .append('<span class="tech__percent">0%</span>');
    });

    function fillBars() {
        if (barsFilled || !isInView($techSection.find(".tech__grid"))) return;
        barsFilled = true;

        $(".tech__bar").each(function (i) {
            const $bar = $(this);
            const level = Number($bar.data("level"));
            const $percent = $bar.closest(".tech__level").find(".tech__percent");

            $bar.find("span")
                .css("width", 0)
                .delay(i * 150)
                .animate({ width: level + "%" }, {
                    duration: 1200,
                    easing: "swing",
                    // step вызывается на каждом кадре анимации
                    step: function (now) {
                        $percent.text(Math.round(now) + "%");
                    },
                    complete: function () {
                        $percent.text(level + "%");
                    }
                });
        });
    }


    /* ---------- 4. Счётчики чисел в «Моих достижениях» ---------- */

    let countersDone = false;

    function runCounters() {
        if (countersDone || !isInView($(".achievements__list"))) return;
        countersDone = true;

        $(".achievement__value").each(function () {
            const $value = $(this);
            const original = $value.text();               // например «30+» или «6 лет»
            const match = original.match(/\d+/);
            if (!match) return;

            const end = Number(match[0]);

            // Анимируем свойство обычного объекта, а число выводим в step
            $({ n: 0 }).animate({ n: end }, {
                duration: 1500,
                easing: "swing",
                step: function (now) {
                    $value.text(original.replace(match[0], Math.round(now)));
                },
                complete: function () {
                    $value.text(original);
                }
            });
        });
    }


    /* ---------- Общий обработчик прокрутки ---------- */

    function onScroll() {
        revealOnScroll();
        fillBars();
        runCounters();
    }

    $window.on("scroll resize", onScroll);
    onScroll();


    /* ---------- 5. Счётчик символов в поле отзыва ---------- */

    const $message = $("#fbMessage");
    const maxLength = Number($message.attr("maxlength")) || 1000;
    const $counter = $('<span class="char-counter"></span>');

    $message.after($counter);

    function updateCounter() {
        const length = $message.val().length;
        $counter.text(length + " / " + maxLength);
        // Ближе к лимиту счётчик становится оранжевым
        $counter.toggleClass("char-counter--warn", length > maxLength * 0.9);
    }

    $message.on("input", updateCounter);
    // После успешной отправки форма очищается — обнуляем и счётчик
    $("#feedbackForm").on("reset", function () {
        setTimeout(updateCounter, 0);
    });
    updateCounter();


    /* ---------- 6. Раскрывающийся блок «Как я работаю» ---------- */

    $(".process__toggle").on("click", function () {
        const $button = $(this);
        const $body = $("#processBody");
        const willOpen = !$body.is(":visible");

        $body.stop(true, true).slideToggle(400);
        $button.toggleClass("open", willOpen)
               .attr("aria-expanded", willOpen)
               .find(".process__toggle-text")
               .text(willOpen ? "Скрыть этапы" : "Показать этапы работы");
    });

    // Подсветка этапа при наведении
    $(".process__step").on("mouseenter", function () {
        $(this).addClass("active").siblings().removeClass("active");
    });
});
