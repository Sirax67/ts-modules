console.log('Задание 1');

for (let i: number = 1; i <= 30; i++){                //Задание 1
    if (i % 3 === 0){
        console.log(i)                   
    }
}

console.log('Задание 2' );


let i: number = 1;                                    //Задание 2
let multiplication: number = 1;
while (i <= 10){
    multiplication *= i
    i++
}
console.log(multiplication)

console.log('Задание 3');

let result: number = 0;                               //Задание 3
do {
    result = Math.floor(Math.random() * 10) + 1;
} while (result === 7);
console.log(result)

console.log('Задание 4');

let result2: number = 0;                              //Задание 4
for (let i = 0; i <= 50; i++){
    if(result2 + i > 100){
        break
    }
    result2 += i
}
console.log(result2)

console.log('Задание 5');

for (let i = 1; i <= 20; i++){                       //Задание 5
    if(i % 3 === 0){
        continue;
    }
    console.log(i)
}

console.log('Задание 6');

for (let i = 3; i <= 6; i++){                         //Задание 6
    for (let j = 1; j <= 5; j++){
        console.log(`${i} * ${j} = ${i * j}`)
    }
}

console.log('Задание 7');

for (let i = 5; i >= 0; i--){                         //Задание 7
    let line: string = '';
    for (let j = 1; j <= i; j++){
        line += '* '
    }
    console.log(line)
}