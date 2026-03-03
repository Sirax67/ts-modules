const secretNumber: number = 7;
const guess: number = 7;
console.log(secretNumber === guess ? "Ты победил!" : "Попробуй еще раз");

const purchaseAmount: number = 6000;
const discount: number = purchaseAmount * 0.1;
console.log(purchaseAmount > 5000 ? `Скидка 10%! Итоговая сумма: ${discount}` : "Без скидки");

const age: number = 13;
if (age <= 12){
    console.log("Ребенок")
} else if (age > 12 && age <= 17){
    console.log("Подросток")
} else if (age > 17 && age <= 60){
    console.log("Взрослый")
} else{
    console.log("Пенсионер")
}

const login:string = "nyasha123";
const password: number = 1234;
const userLogin:string = "nyasha123";
const userPassword: number = 1234;
if(userLogin !== login){
    console.log("Пользователь не найден")
} else if(userPassword !== password){
    console.log("Неверный пароль")
} else {
    console.log("Добро пожаловать!")
}

const parity: number = 17;
console.log(parity % 2 === 0 ? "четное" : "нечетное");

let dayNumber: number = 6;
switch (dayNumber){
    case 1: 
        console.log('Понедельник(');
        break;
    case 2: 
        console.log('Вторник');
        break;
    case 3: 
        console.log('Среда');
        break;
    case 4: 
        console.log('Четверг');
        break;
    case 5: 
        console.log('Пятница');
        break;
    case 6: 
        console.log('Суббота, ура выходной!');
        break;
    case 7: 
        console.log('Воскресенье, ура выходной!');
        break;
}