/* ============================================================
   Лабораторные работы № 8–10. Дополнительное задание
   (jQuery-эффекты лаб. 10 - в файле jquery-effects.js)
   Сайт-визитка: меню навигации, бургер-меню для телефонов,
   обработчики на кнопках страницы.
   Лаб. 9: форма обратной связи → Forminit (в конце файла)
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

// Если экран стал широким (повернули планшет) - сбрасываем мобильное меню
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
            showToast("Не удалось скопировать - выделите адрес вручную");
        });
});


/* ============================================================
   Лаб. 9 - форма обратной связи, отправка в Forminit (getform)
   ============================================================ */

// Адрес формы из личного кабинета Forminit (ранее Getform)
const FORM_ENDPOINT = "https://forminit.com/f/150ahtmd4vs";

const feedbackForm = document.getElementById("feedbackForm");
const feedbackSubmit = document.getElementById("feedbackSubmit");
const feedbackStatus = document.getElementById("feedbackStatus");

const fbName = document.getElementById("fbName");
const fbEmail = document.getElementById("fbEmail");
const fbMessage = document.getElementById("fbMessage");


/* ---------- Проверка полей ---------- */

function setError(input, errorId, message) {
    document.getElementById(errorId).textContent = message;
    if (input) input.classList.toggle("invalid", message !== "");
}

function validateForm() {
    let valid = true;

    if (fbName.value.trim().length < 2) {
        setError(fbName, "fbNameError", "Введите имя (минимум 2 символа)");
        valid = false;
    } else {
        setError(fbName, "fbNameError", "");
    }

    const email = fbEmail.value.trim();
    if (email !== "" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        setError(fbEmail, "fbEmailError", "Некорректный e-mail");
        valid = false;
    } else {
        setError(fbEmail, "fbEmailError", "");
    }

    if (!feedbackForm.querySelector('input[name="fi-rating-rating"]:checked')) {
        setError(null, "fbRatingError", "Поставьте оценку");
        valid = false;
    } else {
        setError(null, "fbRatingError", "");
    }

    if (fbMessage.value.trim().length < 5) {
        setError(fbMessage, "fbMessageError", "Напишите хотя бы пару слов");
        valid = false;
    } else {
        setError(fbMessage, "fbMessageError", "");
    }

    return valid;
}

// Ошибка у поля пропадает, как только пользователь начал его исправлять
[fbName, fbEmail, fbMessage].forEach(function (input) {
    input.addEventListener("input", function () {
        input.classList.remove("invalid");
        document.getElementById(input.id + "Error").textContent = "";
    });
});

feedbackForm.querySelectorAll('input[name="fi-rating-rating"]').forEach(function (star) {
    star.addEventListener("change", function () {
        setError(null, "fbRatingError", "");
    });
});


/* ---------- Отправка (async / await + fetch) ---------- */

function setStatus(text, type) {
    feedbackStatus.textContent = text;
    feedbackStatus.className = "feedback__status" + (type ? " " + type : "");
}

async function sendFeedback(event) {
    event.preventDefault();          // не перезагружаем страницу

    if (!validateForm()) {
        setStatus("Проверьте поля формы", "error");
        return;
    }

    const formData = new FormData(feedbackForm);
    formData.append("fi-text-page", location.href);   // с какой страницы отзыв

    // Пустой e-mail не отправляем: сервис проверяет формат адреса
    if (fbEmail.value.trim() === "") {
        formData.delete("fi-sender-email");
    }

    feedbackSubmit.disabled = true;
    feedbackSubmit.textContent = "Отправка...";
    setStatus("");

    try {
        const response = await fetch(FORM_ENDPOINT, {
            method: "POST",
            body: formData,
            headers: { "Accept": "application/json" }
        });

        if (!response.ok) {
            // Сервис присылает причину ошибки в JSON: { error, message }
            let reason = "сервер ответил " + response.status;
            try {
                const data = await response.json();
                if (data.message) reason = data.message;
            } catch (e) { /* ответ не JSON */ }
            throw new Error(reason);
        }

        feedbackForm.reset();
        setStatus("Спасибо! Отзыв отправлен ✓", "ok");
        showToast("Спасибо за отзыв!");
    } catch (error) {
        console.error("Ошибка отправки отзыва:", error);
        setStatus("Не удалось отправить: " + error.message + ". Попробуйте ещё раз.", "error");
    } finally {
        feedbackSubmit.disabled = false;
        feedbackSubmit.textContent = "Отправить отзыв";
    }
}

feedbackForm.addEventListener("submit", sendFeedback);
