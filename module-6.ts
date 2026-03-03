console.log('Задание 1')
const sum = (a: number, b: number) => a + b;
const isPositive = (a: number) => a > 0 ? true : false;
const getLength = (str: string) => str.length;
console.log(`${sum(61, 6)}, ${isPositive(8)}, ${getLength('печенько')}`)

console.log('Задание 2')
const Max = (a: number, b: number) => (a > b ? a : b) && (a < b ? b : a);
console.log(Max(3, 9))

const canVote = (age: number) => age >= 18 ? true : false;
console.log(canVote(20))

console.log('Задание 3')
function sumArray (arr: number[]) {
    let sum: number = 0;
    for(let num of arr){
        sum += num
    }
    return sum
}
console.log(sumArray([1, 2, 3]))

function getLongWords  (arr: string[]) {
    let result: string[] = [];
    for(let word of arr){
        if(word.length > 5){
            result.push(word)
        }
    }
    return result
}
console.log(getLongWords(['ксюша', 'апельсин', 'помидор', 'тася']))

function doubleNumbers   (arr: number[]) {
    let result: number[] = [];
    for(let num of arr){
        result.push(num * 2)
    }
    return result
}
console.log(doubleNumbers([1, 2, 3, 4]))


console.log('Задание 4')

function greet (name: string, title?: string){
    if (title && title === 'госпожа' || title === 'господин'){
        return `Привет, ${title} ${name}!`
    } else{
        return `Привет, ${name}!`
    }
}
console.log(greet('Ксюша','госпожа'));

console.log('Задание 5')
function calculatePrice  (discount: number, price: number = 0){
    if(price){
        let newDiscount = discount * price / 100;
        return `Цена со скидкой: ${newDiscount}`;
    } else{
        return `Цена без скидки: ${discount}`
    }
}
console.log(calculatePrice(350))

console.log('Задание 6')

const numbers: number[] = [1, 2, 3, 4, 5]
numbers.forEach(num => console.log( num));
const multiplied: number[] = [];
numbers.forEach(num => {
    multiplied.push(num * 3)
});
console.log(multiplied)


console.log('Задание 7')

const analyzeArray = (numbers: number[]) => {
    let summ = 0;
    let min = numbers[0];
    let max = numbers[0];
    for(let num of numbers){
        summ += num 

        if (min > num){
            min = num
        }

        if (max < num){
            max = num
        }

        
    }
    const arifm = summ / numbers.length
    return `
        Сумма: ${summ}, 
        Среднее арифмитическое: ${arifm}, 
        Минимальное${min}, 
        Максимальное ${max}`
}
console.log(analyzeArray([1, 2, 3, 4]))











