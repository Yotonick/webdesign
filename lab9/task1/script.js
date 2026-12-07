/* Лабораторная работа № 9. Асинхронный JavaScript */


/* ============================================================
   Задание 1. Три асинхронные функции, запуск по очереди (await)
   ============================================================ */

const tasksLog = document.getElementById("tasksLog");
const runTasksBtn = document.getElementById("runTasksBtn");

// Вспомогательная функция: промис, который выполнится через ms миллисекунд
function delay(ms) {
    return new Promise(function (resolve) {
        setTimeout(resolve, ms);
    });
}

// Вывод строки в лог на странице и в консоль
function log(text, type) {
    const li = document.createElement("li");
    li.textContent = new Date().toLocaleTimeString() + " — " + text;
    if (type) li.className = type;
    tasksLog.appendChild(li);
    console.log(text);
}

// Задача 1: «загрузка» профиля пользователя (1,5 с)
async function loadUserProfile() {
    log("Загрузка профиля пользователя...");
    await delay(1500);
    log("Профиль загружен: Владислав", "done");
    return { name: "Владислав" };
}

// Задача 2: «загрузка» настроек (1 с)
async function loadSettings() {
    log("Загрузка настроек...");
    await delay(1000);
    log("Настройки загружены: тема — тёмная", "done");
    return { theme: "dark" };
}

// Задача 3: «загрузка» уведомлений (2 с)
async function loadNotifications() {
    log("Загрузка уведомлений...");
    await delay(2000);
    log("Уведомления загружены: 3 новых", "done");
    return 3;
}

// Запускаем задачи строго друг за другом
async function runAllTasks() {
    tasksLog.innerHTML = "";
    runTasksBtn.disabled = true;
    const start = Date.now();

    try {
        const user = await loadUserProfile();
        const settings = await loadSettings();
        const count = await loadNotifications();

        const seconds = ((Date.now() - start) / 1000).toFixed(1);
        log("Все задачи выполнены за " + seconds + " с. Пользователь: " + user.name +
            ", тема: " + settings.theme + ", уведомлений: " + count, "final");
    } catch (error) {
        log("Ошибка: " + error.message, "error");
    } finally {
        runTasksBtn.disabled = false;
    }
}

runTasksBtn.addEventListener("click", runAllTasks);


/* ============================================================
   Задание 2. fetch к JSONPlaceholder — заголовки постов
   ============================================================ */

const loadPostsBtn = document.getElementById("loadPostsBtn");
const postsStatus = document.getElementById("postsStatus");
const postsList = document.getElementById("postsList");

async function loadPosts() {
    postsStatus.textContent = "Загрузка...";
    postsStatus.className = "status";
    postsList.innerHTML = "";

    try {
        const response = await fetch("https://jsonplaceholder.typicode.com/posts");

        // fetch не считает ошибкой ответы 404/500 — проверяем сами
        if (!response.ok) {
            throw new Error("HTTP " + response.status);
        }

        const posts = await response.json();

        console.log("Заголовки постов (" + posts.length + "):");
        posts.forEach(function (post) {
            console.log(post.id + ". " + post.title);

            const li = document.createElement("li");
            li.textContent = post.title;
            postsList.appendChild(li);
        });

        postsStatus.textContent = "Получено постов: " + posts.length + " (заголовки также выведены в консоль)";
        postsStatus.className = "status ok";
    } catch (error) {
        console.error("Ошибка загрузки постов:", error);
        postsStatus.textContent = "Не удалось загрузить посты: " + error.message;
        postsStatus.className = "status error";
    }
}

loadPostsBtn.addEventListener("click", loadPosts);


/* ============================================================
   Задание 3. fetch — курсы валют Беларусбанка
   https://belarusbank.by/ru/33139/forDevelopers
   ============================================================ */

const citySelect = document.getElementById("citySelect");
const loadRatesBtn = document.getElementById("loadRatesBtn");
const ratesStatus = document.getElementById("ratesStatus");
const ratesTable = document.getElementById("ratesTable");
const ratesBody = ratesTable.querySelector("tbody");

// Собираем адрес отделения из полей ответа API
function makeAddress(item) {
    const parts = [item.street_type, item.street, item.home_number]
        .filter(function (p) { return p && p.trim() !== ""; });
    return (item.filials_text ? item.filials_text + ": " : "") + parts.join(" ");
}

// Пара «покупка / продажа»
function pair(buy, sell) {
    return Number(buy).toFixed(2) + " / " + Number(sell).toFixed(2);
}

/* Сервер Беларусбанка не присылает заголовок Access-Control-Allow-Origin,
   поэтому браузер блокирует прямой запрос со страницы (политика CORS).
   Поэтому пробуем по очереди:
     1) прямой запрос к API;
     2) тот же запрос через публичный CORS-прокси;
   а если Беларусбанк недоступен — 3) официальный курс Нацбанка РБ (API с CORS). */

const BB_API = "https://belarusbank.by/api/kursExchange?city=";

const CORS_PROXIES = [
    function (url) { return "https://api.allorigins.win/raw?url=" + encodeURIComponent(url); },
    function (url) { return "https://api.codetabs.com/v1/proxy?quest=" + encodeURIComponent(url); }
];

// fetch с ограничением по времени, чтобы «зависший» прокси не держал страницу
async function fetchJson(url, timeoutMs) {
    const controller = new AbortController();
    const timer = setTimeout(function () { controller.abort(); }, timeoutMs || 8000);

    try {
        const response = await fetch(url, { signal: controller.signal });
        if (!response.ok) {
            throw new Error("HTTP " + response.status);
        }
        return await response.json();
    } finally {
        clearTimeout(timer);
    }
}

// Курсы Беларусбанка: сначала напрямую, потом через прокси
async function fetchBelarusbank(city) {
    const apiUrl = BB_API + encodeURIComponent(city);
    const attempts = [{ name: "напрямую", url: apiUrl }].concat(
        CORS_PROXIES.map(function (makeUrl, i) {
            return { name: "через CORS-прокси №" + (i + 1), url: makeUrl(apiUrl) };
        })
    );

    for (const attempt of attempts) {
        try {
            const data = await fetchJson(attempt.url);
            if (Array.isArray(data) && data.length > 0) {
                console.log("Беларусбанк: данные получены " + attempt.name);
                return { data: data, via: attempt.name };
            }
            throw new Error("пустой ответ");
        } catch (error) {
            // TypeError «Failed to fetch» — обычно это и есть блокировка CORS
            console.warn("Беларусбанк " + attempt.name + ": не удалось (" + error.message + ")");
        }
    }

    throw new Error("API Беларусбанка недоступно из браузера (CORS)");
}

// Запасной вариант: официальные курсы Нацбанка
async function fetchNbrb() {
    const codes = ["USD", "EUR", "RUB"];
    const rates = await Promise.all(codes.map(function (code) {
        return fetchJson("https://api.nbrb.by/exrates/rates/" + code + "?parammode=2");
    }));
    return rates;
}

function addRow(cells) {
    const tr = document.createElement("tr");
    cells.forEach(function (text) {
        const td = document.createElement("td");
        td.textContent = text;
        tr.appendChild(td);
    });
    ratesBody.appendChild(tr);
}

async function loadRates() {
    const city = citySelect.value;

    ratesStatus.textContent = "Загрузка курсов для города " + city + "...";
    ratesStatus.className = "status";
    ratesTable.hidden = true;
    ratesBody.innerHTML = "";
    loadRatesBtn.disabled = true;

    try {
        const result = await fetchBelarusbank(city);
        const data = result.data;

        console.log("Курсы Беларусбанка, " + city + ":", data);

        data.forEach(function (item) {
            addRow([
                makeAddress(item),
                pair(item.USD_in, item.USD_out),
                pair(item.EUR_in, item.EUR_out),
                pair(item.RUB_in, item.RUB_out)
            ]);
        });

        ratesTable.hidden = false;
        ratesStatus.textContent = city + ": отделений — " + data.length +
            ". Курсы на " + data[0].kurs_date_time + " (запрос " + result.via + ")";
        ratesStatus.className = "status ok";
    } catch (error) {
        console.error("Ошибка загрузки курсов Беларусбанка:", error);

        // Беларусбанк недоступен — показываем официальный курс НБ РБ
        try {
            const rates = await fetchNbrb();
            console.log("Официальные курсы НБ РБ:", rates);

            rates.forEach(function (r) {
                addRow([
                    r.Cur_Scale + " " + r.Cur_Abbreviation + " — " + r.Cur_Name,
                    "Официальный курс: " + r.Cur_OfficialRate + " BYN",
                    "", ""
                ]);
            });

            ratesTable.hidden = false;
            ratesStatus.textContent = error.message +
                ". Показан официальный курс Нацбанка на " + rates[0].Date.slice(0, 10) + ".";
            ratesStatus.className = "status error";
        } catch (nbrbError) {
            console.error("Ошибка загрузки курсов НБ РБ:", nbrbError);
            ratesStatus.textContent = "Не удалось получить курсы: " + error.message;
            ratesStatus.className = "status error";
        }
    } finally {
        loadRatesBtn.disabled = false;
    }
}

loadRatesBtn.addEventListener("click", loadRates);
