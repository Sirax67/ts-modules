console.log('Задание 1');

const num: number[] = [4, 17, 8, 22, 9, 35, 12, 6];

let summ: number = 0;
let arithmetic: number = 0;
let min: number = num[0];
let max: number = num[0];
let moreFifteen: number = 0;


for(let number of num){
    summ += number;;
    arithmetic = summ / num.length;
    if (min > number){
        min = number;
    }
    if (max < number){
        max = number;
    }
};
console.log(`Сумма: ${summ}, Среднее арифмитическое: ${arithmetic}`);
console.log(`Минимальное число: ${min}`);
console.log(`Максимальное число: ${max}`);


for(let number of num){
    if (number < 15){
       moreFifteen += 1;
    } 
};
console.log(`${moreFifteen} чисел из массива меньше 15`);



console.log('Задание 2');

const animals: string[] = ['кот', 'собака', 'хомяк', 'попугай', 'рыбка', 'крыса'];

let maxLength = 0;
let longerWord: string = '';
for(let animal of animals){
    if(animal.length > maxLength){
        longerWord = animal;
        maxLength = animal.length;
    }
};
console.log(`Самое длинное слово из массива: ${longerWord}`);

let wordCounter: number = 0;
for(let animal of animals){
    if(animal.length > 5){
        wordCounter += 1;
    }
};
console.log(`Из массива ${wordCounter} слова длиной больше 5`);

const animalsUpper: string[] = [animals.join(',').toUpperCase()];
console.log(animalsUpper);

const animalsK: string[] = [];
for (let animal of animals){
    if(animal[0] === 'к'){
        animalsK.push(animal)
    }
}
console.log('Слова на "К":')
console.log(animalsK)



console.log('Задание 3');
let prices: number[] = [350, 1200, 85, 430, 2100, 560, 75];
let filterPrice: number[] = [];
for (let price of prices){
    if(price < 500){
        filterPrice.push(price)
    }
}
console.log(`Цены меньше 500: ${filterPrice}`)
let priceRubles: string[] = [];
for (let i = 0; i < prices.length; i++){
    priceRubles.push(`Цена ${prices[i]} руб.`)
}
console.log(priceRubles)



console.log('Задание 4');

const students: string[] = ['Анна', 'Иван', 'Мария', 'Петр'];
const grades: number[] = [5, 4, 3, 5];

let grade: string[] = [];
for (let i = 0; i < students.length; i++){
    grade.push(`Студент ${students[i]} получил оценку ${grades[i]}`)
}
console.log(grade)

let sumGrade: number = 0;
for(let i = 0; i < grade.length; i++){
    sumGrade += grades[i];
}
const averageGrade: number = sumGrade / grades.length
console.log(averageGrade)



console.log('Задание 5');

let fruits: string = "яблоко,груша,банан,апельсин,киви"
let splitFruits: string[] = fruits.split(',')

console.log(splitFruits)

let excitedFruits: string[] = [];
for (let fruit of splitFruits){
    excitedFruits.push(fruit + '!')
    excitedFruits.join('')
}
console.log(excitedFruits)

let joinFruits: string = excitedFruits.join(' | ');
console.log(joinFruits);
