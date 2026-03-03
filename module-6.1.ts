console.log('Задание 1')
setTimeout(() =>{
    console.log("Прошло 2 секунды")
}, 2000)
setTimeout(() =>{
    console.log("И еще одна")
}, 3000)
console.log("Старт")

setTimeout(() =>{
    console.log("Задание 2")
}, 4000)
function delayedMessage(str: string, ms: number): Promise<string>{
    return new Promise((res) => {
        setTimeout(() => {
            console.log(str)
            res(str)
        }, ms)
    })
}
async function run () {
    const result = await delayedMessage('Ксюшка кукушка', 4000);
}
run()

setTimeout(() =>{
    console.log("Задание 3")
}, 5000)

function stepA (str: string): Promise<string>{
    return new Promise ( (done) => {
        setTimeout ( () => {
            console.log(str)
            done(str)
        }, 5200)
    })
}
function stepB (str: string): Promise<string>{
    return new Promise ( (done) => {
        setTimeout ( () => {
            console.log(str)
            done(str)
        }, 1000)
    })
}
function stepC (str: string): Promise<string>{
    return new Promise ( (done) => {
        setTimeout ( () => {
            console.log(str)
            done(str)
        }, 1000)
    })
}

async function sequential() {
    console.time('Последовательно')
    let str1 = await stepA('Шаг 1');
    let str2 = await stepB('Шаг 2');
    let str3 = await stepC('Шаг 3');
    console.timeEnd('Последовательно')
}



function step1 (str: string): Promise<string>{
    return new Promise ( (done) => {
        setTimeout ( () => {
            console.log(str)
            done(str)
        }, 2000)
    })
}
function step2 (str: string): Promise<string>{
    return new Promise ( (done) => {
        setTimeout ( () => {
            console.log(str)
            done(str)
        }, 2500)
    })
}
function step3 (str: string): Promise<string>{
    return new Promise ( (done) => {
        setTimeout ( () => {
            console.log(str)
            done(str)
        }, 4000)
    })
}
async function parallel() {
    console.log("Задание 4")
    console.time('Параллельно')
    let [st1, st2, st3] = await Promise.all([
        step1('Шаг 1'),
        step2('Шаг 2'),
        step3('Шаг 3')
    ]);
    console.timeEnd('Параллельно')
}

function idUser (str: number): Promise<number>{
    return new Promise ( (done) => {
        setTimeout ( () => {
            done(str)
        }, 2000)
    })
}
function postsUser (str: string[]): Promise<string[]>{
    return new Promise ( (done) => {
        setTimeout ( () => {
            done(str)
        }, 1000)
    })
}
async function loadUserWithPosts (id: number, posts: string[]) {
    console.log('Задание 5')
    console.log('Загрузка id...')
    let userId =  await idUser(id)
    console.log('Загрузка постов...')
    let userPosts =  await postsUser(posts)
    console.log(`
ID: ${userId}, 
Посты: ${userPosts}`)
    return {userId, userPosts}
}

async function main () {
    await sequential()
    await parallel()
    await loadUserWithPosts(123, ['пост1', 'пост2'])
}
main()