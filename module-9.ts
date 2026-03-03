console.log('Задание 1')
type ID = string | number
let idStr: ID = 'id123'
let idNum: ID = 123
console.log(idStr, idNum)

console.log('Задание 2')
type DayOfWeek = 'пн'| 'вт'| 'ср' | 'чт' | 'пт' | 'сб' | 'вс'
let monday: DayOfWeek = 'пн'
console.log(monday)

console.log('Задание 3')
type Person = {
    name: string,
    age: number,
    city: string
}

let obj1: Person = {
    name: 'Ксюша',
    age: 12,
    city: 'Москва'
}
console.log(obj1)

console.log('Задание 4')
type Car = {
    brand: string,
    model: string,
    year?: number
}
let obj2: Car = {
    brand: 'Toyota',
    model: 'Toyota Mark X',
    year: 2019
}
let obj3: Car = {
    brand: 'Toyota',
    model: 'Toyota Camry'
}
console.log(obj2, obj3)

console.log('Задание 5')
let settings = {
    theme: 'Sistem',
    fontSize: 14,
    language: 'Russion'
}
type SettingType = typeof settings
let setting: SettingType = {
    theme: 'Sistem',
    fontSize: 13,
    language: 'English'
}
console.log(setting)

console.log('Задание 6')
type Union = keyof Person
let key1: Union = 'age'
console.log(key1)

console.log('Задание 7')
let directions = ['Север', 'Юг', 'Запад', 'Восток'] as const;
type Directions = typeof directions[number];
function move (dir: Directions) {
    return `Двигайтесь в направлении: ${dir}а`
}
console.log(move('Север'))

console.log('Задание 8')
type Color = string | { r: number; g: number; b: number }
let pink: Color = {
    r: 255,
    g: 59,
    b: 212 
} satisfies Color
console.log(pink)

console.log('Задание 9')
type Config = {
    readonly name: 'Ксюша' | 'Тася',
    readonly age: 12 | 120
}

// Ошибка
// let person: Config = {
//     name: 'Дарина',
//     age: 12         
// }

let truePerson: Config = {
    name: 'Ксюша',
    age: 12
}
console.log(truePerson)

console.log('Задание 10')
function reverseArray <T> (array: T[]): T[]{
    return array.reverse()
}
console.log(reverseArray([1, 2, 3, 4]))

type Pair <T, U> = {
    name: T,
    age: U
}
let person2: Pair <string, number> = {
    name: 'Ксюша',
    age: 23
}
console.log(person2)