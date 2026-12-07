/* ============================================================
   Лабораторная работа № 8. DOM — дополнительное задание
   Сайт-визитка: меню навигации, бургер-меню для телефонов,
   обработчики на кнопках страницы
   ============================================================ */

const header = document.getElementById("siteHeader");
const burger = document.getElementById("burger");
const menu = document.getElementById("menu");
const menuLinks = document.querySelectorAll(".menu__link");
const toTopBtn = document.getElementById("toTopBtn");
const copyEmailBtn = document.getElementById("copyEmailBtn");
const toast = document.getElementById("toast");


/* ---------- Бургер-меню ---------- */

function openMenu() {
    menu.classList.add("open");
    burger.classList.add("open");
    document.body.classList.add("menu-open");
    burger.setAttribute("aria-expanded", "true");
    burger.setAttribute("aria-label", "Закрыть меню");
}

function closeMenu() {
    menu.classList.remove("open");
    burger.classList.remove("open");
    document.body.classList.remove("menu-open");
    burger.setAttribute("aria-expanded", "false");
    burger.setAttribute("aria-label", "Открыть меню");
}

// Клик по бургеру переключает вид меню: открыто ↔ закрыто
burger.addEventListener("click", function () {
    if (menu.classList.contains("open")) {
        closeMenu();
    } else {
        openMenu();
    }
});

// После выбора пункта меню закрываем его
menuLinks.forEach(function (link) {
    link.addEventListener("click", closeMenu);
});

// Закрытие по клавише Esc
document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
        closeMenu();
    }
});

// Если экран стал широким (повернули планшет) — сбрасываем мобильное меню
window.addEventListener("resize", function () {
    if (window.innerWidth > 768) {
        closeMenu();
    }
});


/* ---------- Подсветка текущего раздела в меню ---------- */

const sections = document.querySelectorAll("section[id]");

function highlightMenu() {
    let currentId = sections[0].id;

    sections.forEach(function (section) {
        // Раздел считается текущим, если его верх выше середины экрана
        if (section.getBoundingClientRect().top <= window.innerHeight / 2) {
            currentId = section.id;
        }
    });

    menuLinks.forEach(function (link) {
        link.classList.toggle("active", link.getAttribute("href") === "#" + currentId);
    });
}


/* ---------- Прокрутка: тень у шапки и кнопка «Наверх» ---------- */

function onScroll() {
    header.classList.toggle("scrolled", window.scrollY > 10);
    toTopBtn.classList.toggle("visible", window.scrollY > 400);
    highlightMenu();
}

window.addEventListener("scroll", onScroll);
onScroll();

toTopBtn.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
});


/* ---------- Кнопка «Скопировать e-mail» ---------- */

let toastTimer;

function showToast(message) {
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
        toast.classList.remove("show");
    }, 2000);
}

copyEmailBtn.addEventListener("click", function () {
    const email = document.getElementById("email").textContent;

    navigator.clipboard.writeText(email)
        .then(function () {
            showToast("E-mail скопирован: " + email);
            copyEmailBtn.textContent = "Скопировано ✓";
            setTimeout(function () {
                copyEmailBtn.textContent = "Скопировать e-mail";
            }, 2000);
        })
        .catch(function () {
            showToast("Не удалось скопировать — выделите адрес вручную");
        });
});
