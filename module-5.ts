console.log('Задание 1');
const cities: string[] = ['Мытищи', 'Санкт-Петербург', 'Токио', 'Воронеж', 'Старый оскол'];
console.log(cities);

console.log('Задание 2');
console.log(`Певый город: ${cities[0]}. Третий город: ${cities[2]}. Последний город: ${cities[cities.length - 1]}`);


console.log('Задание 3');
cities[1] = 'Москва';
console.log(cities);

console.log('Задание 4')
cities.push('Сеул')
cities.unshift('Тайвань')
console.log(cities)

console.log('Задание 5');
cities.pop();
cities.shift();
console.log(cities);

console.log('Задание 6');
let hasMoscow: boolean = cities.includes('Москва');
let indexMoscow: number = cities.indexOf('Москва');
console.log(`Есть ли Москва в списке? - ${hasMoscow}, Индекс: ${indexMoscow}`);

console.log('Задание 7');
let sum: number = 0;
const numbers: number[] = [10, 20, 30, 40, 50];
for (let number of numbers){
    sum += number
}
console.log(`Сумма: ${sum}`);

console.log('Задание 8');
const original: number[] = [1, 2, 3];
const copy: number[] = [...original, 4];
console.log(`Оригинальный массив: ${original}, Копия + 4: ${copy}`);