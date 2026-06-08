// ЗАДАНИЯ ПО ТИПАМ ДАННЫХ В JAVASCRIPT (27.03.2026)

// Задача 1. let x; Выведите typeof x.
// Ответ: "undefined"
let x;
console.log(typeof x); 


// Задача 2. Выведите typeof 10 и typeof "10".
// Ответ: "number" и "string"
console.log(typeof 10);   // "number"
console.log(typeof "10"); // "string"


// Задача 3. Выведите typeof true и typeof false.
// Ответ: "boolean" и "boolean"
console.log(typeof true);  // "boolean"
console.log(typeof false); // "boolean"


// Задача 4. Что выведет typeof null? (ответ словом | текстом)
// Ответ: "object" (Это старая и известная ошибка в самом языке JavaScript)
console.log(typeof null); 


// Задача 5. Что выведет: "15" + 1?
// Ответ: "151" (Прибавлении числа к строке превращает число в строку и склеивает их)
console.log("15" + 1); 


// Задача 6. Что выведет: "12" - 1?
// Ответ: 11 (Математическое вычитание автоматически переводит строку "12" в число 12)
console.log("12" - 1); 


// Задача 7. Что выведет: Boolean("")?
// Ответ: false (Абсолютно пустая строка всегда превращается в false)
console.log(Boolean("")); 


// Задача 8. Что выведет: Boolean(" ")?
// Ответ: true (Строка с пробелом уже не пустая, поэтому она превращается в true)
console.log(Boolean(" ")); 


// Задача 9. Преобразуйте " 13 " в число (одной строкой).
// Решение (самый простой способ — поставить плюс перед строкой):
let result9 = +" 13 ";
console.log(result9); // Выведет число 13 (уже без пробелов и кавычек)


// Задача 10. Напишите функцию isNumber(v), чтобы возвращало true только для чисел и false для NaN.
function isNumber(v) {
    return typeof v === 'number' && !isNaN(v);
}

// Примеры проверки работы функции для задачи 10:
console.log(isNumber(10));      // true (это обычное число)
console.log(isNumber(NaN));     // false (NaN отсекается, как просили в условии)
console.log(isNumber("10"));    // false (это строка)
console.log(isNumber(true));    // false (это булевое значение)
