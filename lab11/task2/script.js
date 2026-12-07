/* ============================================================
   Лабораторная работа № 11. Дополнительное задание
   Портфолио на Bootstrap: управление каруселью, фильтр карточек,
   модальное окно «Подробнее», проверка формы, тема, закрытие меню
   ============================================================ */

// Описание работ для модального окна
const LABS = {
    "4": {
        "title": "Селекторы CSS",
        "main": [
            "Универсальный селектор, селекторы по тегу, классу и id",
            "Атрибутные селекторы, псевдоклассы и псевдоэлементы",
            "Селекторы потомков и соседей"
        ],
        "extra": "Первая секция сайта-визитки — hero-блок с фото и кнопками.",
        "main_href": "../../lab4/task1/index.html",
        "extra_href": "../../lab4/task2/index.html"
    },
    "5": {
        "title": "Позиционирование и Flexbox",
        "main": [
            "Блочная модель: margin, padding, border",
            "Свойство position и смещения top / left / z-index",
            "Тренировка на Flexbox Froggy"
        ],
        "extra": "Секция «Мои достижения» на Flexbox с адаптивными карточками.",
        "main_href": "../../lab5/task1/index.html",
        "extra_href": "../../lab5/task2/index.html"
    },
    "6": {
        "title": "Вёрстка на CSS Grid",
        "main": [
            "grid-template-columns / rows и единица fr",
            "Именованные области grid-template-areas",
            "Тренировка на Grid Garden"
        ],
        "extra": "Секция «Технологии, которыми я владею» на CSS Grid с иконками.",
        "main_href": "../../lab6/task1/index.html",
        "extra_href": "../../lab6/task2/index.html"
    },
    "7": {
        "title": "Простые скрипты",
        "main": [
            "Числа, строки и булевы значения",
            "Объекты и массивы",
            "Перебор массивов: forEach и map"
        ],
        "extra": "Проверка и доработка адаптивности всех секций сайта-визитки.",
        "main_href": "../../lab7/task1/index.html",
        "extra_href": "../../lab7/task2/index.html"
    },
    "8": {
        "title": "DOM — список задач",
        "main": [
            "Создание элементов: createElement, appendChild",
            "Сохранение задач в localStorage",
            "Фильтр «Все / Выполненные / Невыполненные»"
        ],
        "extra": "Меню навигации, бургер-меню для телефонов и секция «Контакты».",
        "main_href": "../../lab8/task1/index.html",
        "extra_href": "../../lab8/task2/index.html"
    },
    "9": {
        "title": "Асинхронный JavaScript",
        "main": [
            "Три асинхронные функции и запуск через await",
            "fetch к JSONPlaceholder — заголовки постов",
            "fetch курсов валют с обработкой ошибок и CORS"
        ],
        "extra": "Форма обратной связи с отправкой отзывов в сервис getform.io.",
        "main_href": "../../lab9/task1/index.html",
        "extra_href": "../../lab9/task2/index.html"
    },
    "10": {
        "title": "Работа с jQuery",
        "main": [
            "Изменение заголовка и раскраска чётных / нечётных пунктов",
            "Добавление нового пункта в список",
            "Проверка поля при blur и приветствие после отправки"
        ],
        "extra": "jQuery-анимации на визитке: прокрутка, появление карточек, счётчики, slideToggle.",
        "main_href": "../../lab10/task1/index.html",
        "extra_href": "../../lab10/task2/index.html"
    },
    "11": {
        "title": "Адаптивная вёрстка с Bootstrap",
        "main": [
            "Сетка из 12 колонок и брейкпоинты",
            "Вложенная сетка постов 2×2",
            "Классы order-* и отступы g-4"
        ],
        "extra": "Эта страница: карусель работ, элементы управления и адаптивное меню.",
        "main_href": "../../lab11/task1/index.html",
        "extra_href": "../../lab11/task2/index.html"
    }
};


/* ---------- Подсказки (tooltip) — в Bootstrap их нужно включать вручную ---------- */

document.querySelectorAll('[data-bs-toggle="tooltip"]').forEach(function (el) {
    new bootstrap.Tooltip(el);
});


/* ---------- Карусель: кнопки «Пауза» и «Авто» ---------- */

const carouselEl = document.getElementById("worksCarousel");
const carousel = bootstrap.Carousel.getOrCreateInstance(carouselEl);
const pauseBtn = document.getElementById("carouselPause");
const playBtn = document.getElementById("carouselPlay");

function setPlaying(playing) {
    if (playing) {
        carousel.cycle();
    } else {
        carousel.pause();
    }
    pauseBtn.classList.toggle("active", !playing);
    playBtn.classList.toggle("active", playing);
}

pauseBtn.addEventListener("click", function () { setPlaying(false); });
playBtn.addEventListener("click", function () { setPlaying(true); });
playBtn.classList.add("active");


/* ---------- Фильтр карточек по темам ---------- */

const cardCols = document.querySelectorAll(".lab-card-col");

document.querySelectorAll('input[name="labFilter"]').forEach(function (radio) {
    radio.addEventListener("change", function () {
        const cat = this.value;
        cardCols.forEach(function (col) {
            const show = cat === "all" || col.dataset.cat === cat;
            // d-none — утилита Bootstrap: display: none
            col.classList.toggle("d-none", !show);
        });
    });
});


/* ---------- Модальное окно «Подробнее» ---------- */

const labModal = document.getElementById("labModal");

// Событие show.bs.modal: relatedTarget — кнопка, которая открыла окно
labModal.addEventListener("show.bs.modal", function (event) {
    const n = event.relatedTarget.dataset.lab;
    const lab = LABS[n];

    document.getElementById("labModalTitle").textContent = "Лабораторная № " + n + ". " + lab.title;

    const list = document.getElementById("labModalMain");
    list.innerHTML = "";
    lab.main.forEach(function (item) {
        const li = document.createElement("li");
        li.textContent = item;
        list.appendChild(li);
    });

    document.getElementById("labModalExtra").textContent = lab.extra;
    document.getElementById("labModalMainLink").href = lab.main_href;

    const extraLink = document.getElementById("labModalExtraLink");
    if (n === "11") {
        // Доп. задание лабы 11 — это текущая страница
        extraLink.href = "#top";
        extraLink.textContent = "Вы на этой странице";
    } else {
        extraLink.href = lab.extra_href;
        extraLink.textContent = "Доп. задание";
    }
});

// Ссылка «Вы на этой странице» просто закрывает окно
document.getElementById("labModalExtraLink").addEventListener("click", function (event) {
    if (this.getAttribute("href") === "#top") {
        event.preventDefault();
        bootstrap.Modal.getInstance(labModal).hide();
    }
});


/* ---------- Форма: проверка средствами Bootstrap ---------- */

const contactForm = document.getElementById("contactForm");
const toast = bootstrap.Toast.getOrCreateInstance(document.getElementById("sentToast"));

contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    // was-validated включает подсветку полей (is-valid / is-invalid)
    if (!contactForm.checkValidity()) {
        contactForm.classList.add("was-validated");
        return;
    }

    contactForm.reset();
    contactForm.classList.remove("was-validated");
    toast.show();
});


/* ---------- Переключатель светлой / тёмной темы ---------- */

const themeSwitch = document.getElementById("themeSwitch");

function applyTheme(dark) {
    document.documentElement.setAttribute("data-bs-theme", dark ? "dark" : "light");
    themeSwitch.checked = dark;
}

try {
    const saved = localStorage.getItem("portfolioTheme");
    if (saved) applyTheme(saved === "dark");
} catch (e) { /* localStorage может быть недоступен */ }

themeSwitch.addEventListener("change", function () {
    applyTheme(this.checked);
    try {
        localStorage.setItem("portfolioTheme", this.checked ? "dark" : "light");
    } catch (e) { /* ничего страшного */ }
});


/* ---------- Мобильное меню закрывается после выбора пункта ---------- */

const navCollapse = document.getElementById("mainNav");

document.querySelectorAll('#mainNav .nav-link:not(.dropdown-toggle), #mainNav .dropdown-item').forEach(function (link) {
    link.addEventListener("click", function (event) {
        if (!navCollapse.classList.contains("show")) return;

        const href = link.getAttribute("href");
        const collapse = bootstrap.Collapse.getOrCreateInstance(navCollapse);

        // Ссылка на другую страницу — просто закрываем меню и уходим
        if (!href.startsWith("#")) {
            collapse.hide();
            return;
        }

        // Якорь на этой странице: ждём, пока меню свернётся,
        // иначе высота шапки изменится и прокрутка «промахнётся»
        event.preventDefault();
        navCollapse.addEventListener("hidden.bs.collapse", function () {
            document.querySelector(href).scrollIntoView({ behavior: "smooth" });
            history.pushState(null, "", href);
        }, { once: true });
        collapse.hide();
    });
});
