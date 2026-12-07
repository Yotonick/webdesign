/* ============================================================
   Лабораторная работа № 7. Простые скрипты
   Все задачи всех вариантов: 7 тем × 5 задач = 35 функций.

   Функции каждой темы лежат внутри своей функции-обёртки
   (numbersTasks, stringsTasks и т. д.). Это нужно потому, что
   в задании две разные функции называются одинаково — contains
   (строки, задача 3, и массивы, задача 2). Внутри обёрток имена
   не конфликтуют, и при этом совпадают с заданием.
   ============================================================ */


/* ---------- Числа ---------- */
function numbersTasks() {

    // 1. Сложение трёх чисел
    function sumThree(a, b, c) {
        return a + b + c;
    }

    // 2. Проверка на отрицательное число
    function isNegative(num) {
        return num < 0;
    }

    // 3. Умножение чисел
    function multiply(a, b) {
        return a * b;
    }

    // 4. Определение целого числа
    function isInteger(num) {
        return Number.isInteger(num);
    }

    // 5. Подсчёт процента
    function percentage(total, percent) {
        return total * percent / 100;
    }

    return [
        { title: "Сложение трёх чисел", fn: sumThree,
          tests: [[1, 2, 3], [10, -5, 0.5]] },
        { title: "Проверка на отрицательное число", fn: isNegative,
          tests: [[-7], [0], [12]] },
        { title: "Умножение чисел", fn: multiply,
          tests: [[4, 5], [-3, 2.5]] },
        { title: "Определение целого числа", fn: isInteger,
          tests: [[5], [5.5], [-10]] },
        { title: "Подсчёт процента", fn: percentage,
          tests: [[200, 15], [80, 50]] }
    ];
}


/* ---------- Строки ---------- */
function stringsTasks() {

    // 1. Последний символ строки
    function lastChar(str) {
        return str.charAt(str.length - 1);
    }

    // 2. Преобразование строки в нижний регистр
    function toLower(str) {
        return str.toLowerCase();
    }

    // 3. Проверка вхождения подстроки
    function contains(str, subStr) {
        return str.includes(subStr);
    }

    // 4. Удвоение строки
    function repeatTwice(str) {
        return str + str;
    }

    // 5. Удаление пробелов с начала и конца строки
    function trimSpaces(str) {
        return str.trim();
    }

    return [
        { title: "Последний символ строки", fn: lastChar,
          tests: [["JavaScript"], ["Привет!"]] },
        { title: "Преобразование строки в нижний регистр", fn: toLower,
          tests: [["HELLO World"], ["ВЕБ-Дизайн"]] },
        { title: "Проверка вхождения подстроки", fn: contains,
          tests: [["веб-разработка", "разработка"], ["HTML и CSS", "JS"]] },
        { title: "Удвоение строки", fn: repeatTwice,
          tests: [["ла"], ["Hi! "]] },
        { title: "Удаление пробелов с начала и конца строки", fn: trimSpaces,
          tests: [["   привет   "], ["  JS  — это просто "]] }
    ];
}


/* ---------- Булевы значения ---------- */
function booleansTasks() {

    // 1. Логическое «И-НЕ» (NAND): отрицание результата «И»
    function andNot(a, b) {
        return !(a && b);
    }

    // 2. Проверка значения: true только для булевого true
    function isTrue(value) {
        return value === true;
    }

    // 3. Сравнение двух логических значений
    function isSame(a, b) {
        return a === b;
    }

    // 4. Логическое исключающее «ИЛИ»: true, когда значения разные
    function xor(a, b) {
        return a !== b;
    }

    // 5. Обратное значение
    function toggle(value) {
        return !value;
    }

    return [
        { title: "Логическое «И НЕ»", fn: andNot,
          tests: [[true, true], [true, false], [false, true], [false, false]] },
        { title: "Проверка значения", fn: isTrue,
          tests: [[true], [false], ["true"], [1]] },
        { title: "Сравнение двух логических значений", fn: isSame,
          tests: [[true, true], [true, false], [false, false]] },
        { title: "Логическое исключающее «ИЛИ»", fn: xor,
          tests: [[true, true], [true, false], [false, true], [false, false]] },
        { title: "Обратное значение", fn: toggle,
          tests: [[true], [false]] }
    ];
}


/* ---------- Объекты ---------- */
function objectsTasks() {

    // 1. Проверка существования свойства
    function hasKey(obj, key) {
        return obj.hasOwnProperty(key);
    }

    // 2. Получение всех ключей объекта (строкой через запятую)
    function getKeys(obj) {
        return Object.keys(obj).join(", ");
    }

    // 3. Сравнение двух объектов: одинаковые ключи и одинаковые значения
    //    (вложенные объекты сравниваются так же, рекурсивно)
    function isEqual(obj1, obj2) {
        const keys1 = Object.keys(obj1);
        const keys2 = Object.keys(obj2);

        if (keys1.length !== keys2.length) {
            return false;
        }

        for (const key of keys1) {
            const value1 = obj1[key];
            const value2 = obj2[key];
            const isObject1 = typeof value1 === "object" && value1 !== null;
            const isObject2 = typeof value2 === "object" && value2 !== null;

            if (isObject1 && isObject2) {
                if (!isEqual(value1, value2)) {
                    return false;
                }
            } else if (value1 !== value2) {
                return false;
            }
        }

        return true;
    }

    // 4. Удаление свойства из объекта
    function removeKey(obj, key) {
        delete obj[key];
        return obj;
    }

    // 5. Проверка значения свойства
    function isValueEqual(obj, key, value) {
        return obj[key] === value;
    }

    return [
        { title: "Проверка существования свойства", fn: hasKey,
          tests: [[{ name: "Влад", age: 20 }, "age"], [{ name: "Влад" }, "city"]] },
        { title: "Получение всех ключей объекта", fn: getKeys,
          tests: [[{ name: "Влад", age: 20, city: "Минск" }], [{}]] },
        { title: "Сравнение двух объектов", fn: isEqual,
          tests: [[{ a: 1, b: { c: 2 } }, { a: 1, b: { c: 2 } }],
                  [{ a: 1, b: 2 }, { a: 1, b: 3 }],
                  [{ a: 1 }, { a: 1, b: 2 }]] },
        { title: "Удаление свойства из объекта", fn: removeKey,
          tests: [[{ name: "Влад", age: 20, city: "Минск" }, "age"]] },
        { title: "Проверка значения свойства", fn: isValueEqual,
          tests: [[{ name: "Влад", age: 20 }, "age", 20],
                  [{ name: "Влад", age: 20 }, "age", "20"]] }
    ];
}


/* ---------- Массивы ---------- */
function arraysTasks() {

    // 1. Создание массива из чисел от start до end включительно
    function createArray(start, end) {
        const result = [];
        for (let i = start; i <= end; i++) {
            result.push(i);
        }
        return result;
    }

    // 2. Проверка элемента в массиве
    function contains(array, element) {
        return array.includes(element);
    }

    // 3. Длина массива
    function getLength(array) {
        return array.length;
    }

    // 4. Добавление элемента в конец массива
    function addToEnd(array, element) {
        array.push(element);
        return array;
    }

    // 5. Получение последнего элемента массива
    function getLastElement(array) {
        return array[array.length - 1];
    }

    return [
        { title: "Создание массива из чисел", fn: createArray,
          tests: [[1, 5], [-2, 2]] },
        { title: "Проверка элемента в массиве", fn: contains,
          tests: [[[1, 2, 3], 2], [["html", "css"], "js"]] },
        { title: "Длина массива", fn: getLength,
          tests: [[[10, 20, 30, 40]], [[]]] },
        { title: "Добавление элемента в конец массива", fn: addToEnd,
          tests: [[[1, 2, 3], 4], [["html", "css"], "js"]] },
        { title: "Получение последнего элемента массива", fn: getLastElement,
          tests: [[[5, 8, 13]], [["красный", "зелёный", "синий"]]] }
    ];
}


/* ---------- Обработка массивов с помощью forEach ---------- */
function forEachTasks() {

    // 1. Вывод всех элементов массива в консоль
    function logElements(array) {
        array.forEach(function (element) {
            console.log(element);
        });
    }

    // 2. Сумма чисел массива
    function sumArray(array) {
        let sum = 0;
        array.forEach(function (number) {
            sum += number;
        });
        return sum;
    }

    // 3. Вывод строк массива в верхнем регистре (сам массив не меняется)
    function toUpperCase(array) {
        array.forEach(function (str) {
            console.log(str.toUpperCase());
        });
    }

    // 4. Подсчёт количества отрицательных чисел
    function countNegatives(array) {
        let count = 0;
        array.forEach(function (number) {
            if (number < 0) {
                count++;
            }
        });
        return count;
    }

    // 5. Вывод только чётных чисел
    function logEven(array) {
        array.forEach(function (number) {
            if (number % 2 === 0) {
                console.log(number);
            }
        });
    }

    return [
        { title: "Вывод всех элементов массива в консоль", fn: logElements,
          tests: [[["яблоко", "груша", "слива"]]] },
        { title: "Сумма чисел массива", fn: sumArray,
          tests: [[[1, 2, 3, 4, 5]], [[10, -4, 0.5]]] },
        { title: "Преобразование строк в верхний регистр", fn: toUpperCase,
          tests: [[["html", "css", "javascript"]]], showArrayAfter: true },
        { title: "Подсчёт количества отрицательных чисел", fn: countNegatives,
          tests: [[[3, -1, -7, 0, 5, -2]], [[1, 2, 3]]] },
        { title: "Проверка чётных чисел", fn: logEven,
          tests: [[[1, 2, 3, 4, 5, 6, 7, 8]]] }
    ];
}


/* ---------- Задачи на map ---------- */
function mapTasks() {

    // 1. Квадраты чисел
    function squareNumbers(array) {
        return array.map(function (number) {
            return number * number;
        });
    }

    // 2. Удвоение элементов массива
    function doubleElements(array) {
        return array.map(function (number) {
            return number * 2;
        });
    }

    // 3. Извлечение первых букв строк
    function getFirstLetters(array) {
        return array.map(function (str) {
            return str.charAt(0);
        });
    }

    // 4. Добавление префикса к строкам
    function addPrefix(array, prefix) {
        return array.map(function (str) {
            return prefix + str;
        });
    }

    // 5. Приведение чисел к строкам
    function numbersToStrings(array) {
        return array.map(function (number) {
            return String(number);
        });
    }

    return [
        { title: "Квадраты чисел", fn: squareNumbers,
          tests: [[[1, 2, 3, 4, 5]], [[-3, 0.5]]] },
        { title: "Удвоение элементов массива", fn: doubleElements,
          tests: [[[1, 2, 3]], [[-5, 10, 0.25]]] },
        { title: "Извлечение первых букв строк", fn: getFirstLetters,
          tests: [[["HTML", "CSS", "JavaScript"]], [["Минск", "Брест", "Гомель"]]] },
        { title: "Добавление префикса к строкам", fn: addPrefix,
          tests: [[["home.html", "about.html"], "pages/"], [["Иванов", "Петров"], "студент "]] },
        { title: "Приведение чисел к строкам", fn: numbersToStrings,
          tests: [[[1, 2.5, -3, 0]]] }
    ];
}


/* ============================================================
   Вывод результатов на страницу
   ============================================================ */

const topics = [
    { id: "numbers",  name: "Числа",                 tasks: numbersTasks() },
    { id: "strings",  name: "Строки",                tasks: stringsTasks() },
    { id: "booleans", name: "Булевы значения",       tasks: booleansTasks() },
    { id: "objects",  name: "Объекты",               tasks: objectsTasks() },
    { id: "arrays",   name: "Массивы",               tasks: arraysTasks() },
    { id: "foreach",  name: "Обработка массивов forEach", tasks: forEachTasks() },
    { id: "map",      name: "Задачи на map",         tasks: mapTasks() }
];

// Красивое представление любого значения: строки в кавычках, массивы и объекты как в JS
function show(value) {
    if (typeof value === "string") {
        return '"' + value + '"';
    }
    if (Array.isArray(value)) {
        return "[" + value.map(show).join(", ") + "]";
    }
    if (typeof value === "object" && value !== null) {
        const parts = Object.keys(value).map(function (key) {
            return key + ": " + show(value[key]);
        });
        return parts.length ? "{ " + parts.join(", ") + " }" : "{}";
    }
    return String(value);
}

// Копия аргументов, чтобы в строке вызова было видно исходные данные,
// даже если функция их изменила (removeKey, addToEnd)
function copy(value) {
    return JSON.parse(JSON.stringify(value));
}

// Выполняет один вызов и перехватывает то, что функция пишет в консоль
function runTest(fn, args) {
    const printed = [];
    const originalLog = console.log;

    console.log = function () {
        printed.push(Array.from(arguments).map(function (item) {
            return typeof item === "string" ? item : show(item);
        }).join(" "));
        originalLog.apply(console, arguments);   // в настоящую консоль тоже
    };

    const argsText = args.map(function (arg) { return show(copy(arg)); }).join(", ");
    let result;
    try {
        result = fn.apply(null, args);
    } finally {
        console.log = originalLog;
    }

    return { call: fn.name + "(" + argsText + ")", result: result, printed: printed, args: args };
}

// Убирает лишний отступ слева у кода функции (внутри обёртки он сдвинут на 4 пробела)
function dedent(code) {
    return code.split("\n").map(function (line, index) {
        return index === 0 ? line : line.replace(/^ {4}/, "");
    }).join("\n");
}

// Создание HTML-элемента с классом и текстом
function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
}

function render() {
    const nav = document.getElementById("nav");
    const main = document.getElementById("topics");
    let total = 0;

    topics.forEach(function (topic, topicIndex) {
        // Пункт меню
        const item = el("li");
        const link = el("a", "", topic.name);
        link.href = "#" + topic.id;
        item.appendChild(link);
        nav.appendChild(item);

        // Секция темы
        const section = el("section", "topic");
        section.id = topic.id;

        section.appendChild(el("h2", "topic__title", (topicIndex + 1) + ". " + topic.name));

        const list = el("div", "topic__tasks");

        topic.tasks.forEach(function (task, taskIndex) {
            total++;
            const card = el("article", "task");

            card.appendChild(el("h3", "task__title", "Задача " + (taskIndex + 1) + ". " + task.title));

            // Код функции
            const details = el("details", "task__code");
            details.open = true;
            details.appendChild(el("summary", "", "Код функции " + task.fn.name));
            const pre = el("pre");
            pre.appendChild(el("code", "", dedent(task.fn.toString())));
            details.appendChild(pre);
            card.appendChild(details);

            // Результаты проверки
            const results = el("div", "task__results");
            results.appendChild(el("p", "task__label", "Проверка:"));

            task.tests.forEach(function (args) {
                const test = runTest(task.fn, args);
                const row = el("div", "result");
                row.appendChild(el("code", "result__call", test.call));

                if (test.printed.length) {
                    const consoleBox = el("div", "result__console");
                    consoleBox.appendChild(el("span", "result__console-label", "консоль:"));
                    test.printed.forEach(function (line) {
                        consoleBox.appendChild(el("code", "", line));
                    });
                    row.appendChild(consoleBox);
                }

                if (test.result !== undefined || !test.printed.length) {
                    const value = el("code", "result__value", "→ " + show(test.result));
                    if (test.result === true) value.classList.add("is-true");
                    if (test.result === false) value.classList.add("is-false");
                    row.appendChild(value);
                }

                if (task.showArrayAfter) {
                    row.appendChild(el("code", "result__note",
                        "массив после вызова: " + show(test.args[0])));
                }

                results.appendChild(row);
            });

            card.appendChild(results);
            list.appendChild(card);
        });

        section.appendChild(list);
        main.appendChild(section);
    });

    document.getElementById("total").textContent = total;
}

render();
