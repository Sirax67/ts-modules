console.log(`
Задание 1
${Math.floor(4.3)}, ${Math.ceil(4.3)}, ${Math.round(4.3)}
${Math.floor(4.8)}, ${Math.ceil(4.8)}, ${Math.round(4.8)}
${Math.floor(-2.3)}, ${Math.ceil(-2.3)}, ${Math.round(-2.3)}
${Math.floor(-2.8)}, ${Math.ceil(-2.8)}, ${Math.round(-2.8)}
`)

console.log(`
Задание 2
2 в степени 10 = ${Math.pow(2, 10)}
3 в степени 5 = ${Math.pow(3, 5)}
корень из 144 = ${Math.sqrt(144)}
корень из 50 = ${Math.sqrt(50)}
`)

console.log('Задание 3')
const numbers: number[] = [34, 67, 12, 89, 45, 23];
    const min = Math.min(...numbers)
    const max = Math.max(...numbers)
console.log(`${max} ${min}`)

console.log(`
Задание 4
${(Math.random() * 100) + 1}
${(Math.random() * 60) + 50}
${Math.random()}
`)

console.log(`
Задание 5
${Math.abs(10 - 7)}
${Math.abs(5 - 12)}
`)

console.log('Задание 6')

let cube6: number = Math.round(Math.random() * 6);
let cube20: number = Math.round(Math.random() * 20);
let cube5: number = Math.round(Math.random() * 5);
console.log(`
1 бросок 6-гранного кубика: ${cube6}, 20-гранного кубика: ${cube20}, 5-гранного кубика: ${cube5}
`)

cube6 = Math.round(Math.random() * 6);
cube20 = Math.round(Math.random() * 20);
cube5 = Math.round(Math.random() * 5);
console.log(`
2 бросок 6-гранного кубика: ${cube6}, 20-гранного кубика: ${cube20}, 5-гранного кубика: ${cube5}
`)

cube6 = Math.round(Math.random() * 6);
cube20 = Math.round(Math.random() * 20);
cube5 = Math.round(Math.random() * 5);
console.log(`
3 бросок 6-гранного кубика: ${cube6}, 20-гранного кубика: ${cube20}, 5-гранного кубика: ${cube5}
`)

cube6 = Math.round(Math.random() * 6);
cube20 = Math.round(Math.random() * 20);
cube5 = Math.round(Math.random() * 5);
console.log(`
4 бросок 6-гранного кубика: ${cube6}, 20-гранного кубика: ${cube20}, 5-гранного кубика: ${cube5}
`)

cube6 = Math.round(Math.random() * 6);
cube20 = Math.round(Math.random() * 20);
cube5 = Math.round(Math.random() * 5);
console.log(`
5 бросок 6-гранного кубика: ${cube6}, 20-гранного кубика: ${cube20}, 5-гранного кубика: ${cube5}
`)

console.log('Задание 7')
const pi:number = (Math.round(Math.PI * 100)) / 100
console.log(pi)