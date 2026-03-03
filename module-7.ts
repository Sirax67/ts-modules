console.log('Задание 1');
let numbers: number[] = [2, 5, 8, 11, 14];
let num3 = numbers.map(num => num * 3);
console.log(num3);

let hiWorld: string[] = ['привет', 'мир', 'typescript'];
let hiWorldUpper = hiWorld.map(word => word.toUpperCase());
console.log(hiWorldUpper);

console.log('Задание 2');

let numbers2: number[] = [15, 22, 8, 31, 12, 47, 19];
let evenNumbers = numbers2.filter(num => num % 2 === 0);
console.log(evenNumbers);

let animals: string[] = ['кот', 'собака', 'хомяк', 'слон', 'тигр'];
let longWords = animals.filter(word => word.length > 3);
console.log(longWords);

let fruits: string[] = ['яблоко', 'банан', 'апельсин', 'киви', 'груша'];
let fruitsA = fruits.filter(word => word.includes('а'));
console.log(fruitsA);

console.log('Задание 3');
let numbers3: number[] = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
let filterNombers = numbers
    .filter(num => num % 2 === 0)
    .map(num => num * 2);
console.log(filterNombers)

let fruitsEng: string[] = ['apple', 'banana', 'cherry', 'date', 'elderberry'];
let fruitsFilter = fruitsEng
    .filter(word => word.length > 5)
    .map(word => word.toUpperCase());
console.log(fruitsFilter)


console.log('Задание 4');
let numbers4: number[] = [42, 17, 85, 23, 91, 36]
console.log('Сумма чисел: ', [23, 45, 12, 67, 34].reduce((acc, num) => acc + num, 0 ));
console.log('Произведение чисел: ', [1, 2, 3, 4, 5].reduce((acc, num) => acc * num ));
console.log('Максимальное число: ', numbers4.reduce((acc, num) => acc < num ? num : acc));
console.log('Минимальное число: ', numbers4.reduce((acc, num) => acc > num ? num : acc));

let count = numbers4.reduce((acc, num) =>{
    if (num % 2 === 0){
        acc.even++
    } else{
        acc.odd++
    }
    return acc
}, {even: 0, odd: 0});
console.log(count)

console.log('Задание 5');

let numbers5: number[] =  [5, 12, 8, 130, 44, 67, 23, 9];
let numberFilter = numbers5
    .filter(num => num > 10)
    .map(num => num * 2)
    .filter(num => num > 50)
    .map(num => 'Результат: ' + num)
console.log(numberFilter)

console.log('Задание 6');

let numbers6: number[] =  [10, 20, 30, 40, 50, 60, 70, 80, 90, 100];
let arifm: number = numbers6.reduce((acc, num) =>{
    return acc + num / numbers6.length
})
console.log(arifm)

console.log('Задание 7');

let animals2: string[] = ['кот', 'собака', 'хомяк', 'попугай', 'рыбка'];
let countLetters = animals2.reduce((acc, num) => acc + num.length, 0)
console.log('Сумма: ',countLetters)
let longWord = animals2.reduce((acc, num) => acc.length < num.length ? num : acc)
console.log(longWord)
let animalsLength = animals2.map(word => `${word} (${word.length})`)
console.log(animalsLength)