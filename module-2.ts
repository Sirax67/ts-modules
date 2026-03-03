const x: number = 67;
const y: number = 3;
console.log(x + y, x - y, x * y, x / y, x % y);

const width: number = 12;
const height: number = 8; 
console.log(width * height);   //прямоугольник

const apples: number = 47;
const people: number = 8;
const applePerson: number = Math.floor(apples / people);
const remains: number = apples % people;
console.log(`На каждого человека по ${applePerson} яблок. Останется ${remains} яблок`);

console.log(5 ** 4);

console.log((10 + 5) * 2 - 8 / 4);

let str1: string = '123';
const number: number = 100;
let number2: number = +str1;
console.log(number + number2)

let k=3
console.log(k++) // выводит сначала 3
console.log(k)   // выводит 4, т.к это постфиксный инкремент, который сначала старое знач, а уже потом увеличивает его