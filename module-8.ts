console.log('Задание 1')
const film = {
    title: 'Очень страшное кино',
    year: 2026,
    rating: 7
} 
console.log(film.title, film.year, film.rating)

console.log('Задание 2')
film.year = 2000  ;
film.director = 'Кинен Айвори Уайанс';
console.log(film)

console.log('Задание 3')
const person = {
    name: 'Ксюша',
    age: '20',
    address: {
        city: 'Москва',
        street: 'Центральная'
    }
}
console.log(person.address.city)

console.log('Задание 4')
const woman = { name: 'Анна', age: 25, city: 'Москва' }
for (let key in woman){
    console.log(`${key}: ${woman[key]}`)
}

console.log('Задание 5')
const obj1 = {
    a: 1,
    b: 2,
    c: 3
}
const copyObj1 = {...obj1}
copyObj1.a = 4
console.log('копия', copyObj1)
console.log('оригинал', obj1)

console.log('Задание 6')

const person2 = {
    name: 'Тася',
    age: 120
}
const contact = {
    email: 'taaastts120@gmail.com',
    phone: '+79293388123'
}
const profile = {...person2, ...contact}
console.log(profile)

console.log('Задание 7')

let user = { name: 'Иван', age: 25, city: 'Москва' }
const updatedUser = {...user, city:'СПБ'};
console.log(updatedUser)

console.log('Задание 8')
const stidents = [
    {name: 'Ксюша', grade: 5},
    {name: 'Дарина', grade: 3},
    {name: 'Тася', grade: 2}
]
let studentsNames = stidents.map(student => student.name)
let betterStudents = stidents.filter(student => student.grade > 4)
console.log(studentsNames)
console.log(betterStudents)