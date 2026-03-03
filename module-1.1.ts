console.log('Задание 1')
const str: string = 'Ну тупо Ксюша, печнько, кофе' 
console.log(`
Длина строки: ${str.length}
В верхнем регистре: ${str.toLocaleUpperCase()}
В нижнем регистре: ${str.toLocaleLowerCase()}
`)

console.log('Задание 2')

const text:string = "JavaScript — это круто! Я учу JavaScript."
console.log(`
Есть ли "JavaScript": ${text.includes('JavaScript')}
Индекс первого вхождения: ${text.indexOf("JavaScript")}
Индекс последнего вхождения: ${text.lastIndexOf("JavaScript")}
`)

console.log('Задание 3')

const photo:string = 'photo.jpg'

console.log(photo.endsWith('.jpg'))
console.log(photo.endsWith('.png'))

console.log('Задание 4')

const tipe: string = 'TypeScript'
console.log(tipe.slice(4))
const date: string = '2024-03-15'
console.log(date.split('-'))

console.log('Задание 5')

const applesGood: string = 'я люблю яблоки, яблоки вкусные'
console.log(applesGood.replace('яблоки', 'бананы'))

console.log('Задание 6')
const admin: string = ' admin '
console.log(admin.trim())

console.log('Задание 7')
console.log('apple' < 'banana', 'apple' > 'banana')

console.log('Задание 8')
console.log('*'.repeat(10));

console.log('Задание 9')
let typescript = 'typescript'
let upper = typescript[0].toUpperCase()
console.log(upper)