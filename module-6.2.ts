console.log('Задание 1')
function parseJSON (str: string ) {
    try {
        let parse = JSON.parse(str);
        console.log('Успех', parse)
        return parse
    } catch (error) {
        console.log('Ошибка: ', error);
        return null
    }
}
let valid = parseJSON('{"name":"Alex","age":20}');
let invalid = parseJSON('{не json}')


console.log('Задание 2')
function checkAge (age: number) {
    try{
        if(age === 0){
            throw new Error ('Возраст не может быть отрицательным')
        } else if (age > 150){
            throw new Error ('Некорректный возраст')
        } else {
            return true
        }
    } catch (error) {
        console.log('Ошибка: ', error)
        return 'Ошибка обработана'
    }
}
console.log(checkAge(0))
console.log(checkAge(170))
console.log('Все ок ', checkAge(30))

console.log('Задание 3')
function divideWithLog (num1: number, num2: number) {
    try{
        console.log(`${num1} делить на ${num2}: `, num1 / num2)
        if (num2 === 0){
            throw new Error ('Деление на 0')
        }
    } catch (error) {
        console.log(error)
    }
    finally{
        return('Операция завершена')
    }
}
console.log(divideWithLog(1, 0))
console.log( divideWithLog(4, 2))


console.log('Задание 4')
function randomSuccess (): Promise<string>{
    return new Promise ((resolve, reject) =>{
        const chance: number = Math.random()
        if (chance < 0.7){
           resolve('Успех')
        } else {
            reject('Неудача')
        }
    })
}


async function random() {
    for (let i = 1; i <= 5; i++){
        try{
            const result = await randomSuccess()
            console.log('Попытка ', i, result)
        } catch (error){
            console.log('Попытка ', i, error)
        }
    }
}


function step1 (num: number): Promise<number>{
    return new Promise ( (done) => {
        setTimeout ( () => {
            done(num)
        }, 1000)
    })
}
function step2 (num: number): Promise<number>{
    return new Promise ( (done) => {
        setTimeout ( () => {
            done(num * 2)
        }, 1000)
    })
}
function step3 (num: number): Promise<number> {
  return new Promise((resolve, reject) => {
    if (num > 10) {
      resolve(num)
    } else {
      reject(new Error('Слишком мало'))
    }
  })
}

async function steps (num: number) {
    try{
        const result1 = await step1(num)
        console.log(result1)

        const result2 = await step2(result1)
        console.log(result2)

        const result3 = await step3(result2)
        console.log(result3)

        
    } catch(error){
        console.log('Ошибка: ', error)
    }
} 
async function run () {
    await steps(5)
    await steps(8)
}

function Step1 (num: number): Promise<number>{
    return new Promise ( (done) => {
        setTimeout ( () => {
            done(num)
        }, 2000)
    })
}
function Step2 (num: number): Promise<number>{
    return new Promise ( (done) => {
        setTimeout ( () => {
            done(num * 2)
        }, 1000)
    })
}
function Step3 (num: number): Promise<number> {
  return new Promise((resolve, reject) => {
    if (num > 10) {
      resolve(num)
    } else {
      reject(new Error('Слишком мало'))
    }
  })
}

async function steps2 (num: number) {
    let result1: number | null = null
    let result2: number | null = null
    try{
        result1 = await Step1(num)
        console.log(result1)
    } catch(error){
        console.log('Ошибка на первом шаге: ', error)
        return null
    }

    try{
        result2 = await Step2(result1)
        console.log(result2)
    } catch(error){
        console.log('Ошибка на втором шаге: ', error)
        return result1
    }

    try{
        let result3 = await Step3(result2)
        console.log(result3)
    } catch(error){
        console.log('Ошибка на третьем шаге: ', error)
        return 2
    }
} 
async function run2 () {
    await steps(5)
    await steps(8)
}

async function main() {
    console.log('Задание 4')
    await random()

    console.log('Задание 5')
    await run()

    console.log('Задание 6')
    await run2()
}

main()