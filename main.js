//           тема 1
// console.log("успішно"); 
// console.info("інформація");
// console.error("помилка");
// console.warn("обережно");

// var storona = prompt("Введіть сторону квадрата: ");
// var perumetr = storona*4;
// alert("Периметр квадрата = "+perumetr);
// console.log(perumetr);

// var a =  prompt("Введіть 1 : ");
// var b =  prompt("Введіть 2 : ");
// alert(a+b);

// var year = 2025;
// var mouth = 11;
// var day = 27;

// var yearHe = prompt("Введіть рік: "); //2009
// var mouthHe = prompt("Введіть місяць : "); //3
// var dayHe = prompt("Введіть день: "); //10

// alert("Тобі точно є : " + (year - yearHe)+ "років " + (mouth-mouthHe) + "місяців " + (day-dayHe) + "дні");


//           тема 2
// var numb = 5;   // number
// var numb2 = "48754398493"; // string

// var numb = Number(prompt("введіть номер")); // метод Number - приведення до числа

// var bob = Number.parseInt(prompt("введіть номер")); //parseInt - виведе ціле число (15)
// console.log(bob);
// var bob1 = Number.parseFloat(prompt("введіть номер")); //parseFloat - виведе число з плавачую комою (15.6)
// console.log(bob1);

// var num = Math.abs(-5); //модуль числа
// alert(num);

// var num2 = prompt("Введи число: "); // округлення.
// alert(Math.round(num2));

// var num3 = Math.sqrt(121); // корінь числа
// alert(num3);

// var num4 = Math.pow(3, 2); // степінь
// alert(num4);

// var num5 = Math.cbrt(121); // кубічний корінь
// alert(num5);

// var num6 = Math.max(3, 4, 5, 6, 7); // максимальне
// alert(num6);

// var num7 = Math.min(3, 4, 5, 6, 7); // мінімальне
// alert(num7);

// var num8 = Number.parseInt(Math.random()*100); //рандом
// alert(num8); 

// var gg = Math.PI()


//.          тема 3
// let age = prompt("введи свій вік");

// if(age == 16 || age <= 20 ){ // || - or
//     alert("ти підліток");
// }

// else if(age < 18){
//     alert("ти дитина!");
// }

// else if(age >= 60){
//     alert("ти пенсіонер!");
// }

// else if(age < 0){
//     alert("тебе не існує!");
// }

// else if(age > 200){
//     alert("не вірю! ти оззі");
// }

// else{
//     alert("error");
// }

// var bob = prompt("введіть улюблене число 1-10");

// if(bob == 1 && bob == 3 && bob == 5){
//     alert("це непарні числа");
// }

// else if(bob !== 2 && bob !== 4 && bob !== 6){
//     alert("це парні числа");
// }

// var bob = 0;
// var sula = 0;

// var n1 = prompt("2+2");

// if(n1 === "4"){
//     bob +=10;
//     alert("good");
// }

// else if(n1 === "чотири"){
//     bob +=1;
//     alert(" good");
// }

// else if(n1 === "four"){
//     bob +=1;
//     alert("no good");
// }

// else{
//     alert("error");
// }

// var n2 = prompt("питання2 : 1)hjhiu. 2)uiiouhn. 3)uihn");

// if(n2 === "kmlkm"){
//     bob +=1;
//     alert("good");
// }

// else if(n2 === "nolnm"){
//     bob -=1;
//     alert("no good");
// }

// else if(n2 === "mpiom"){
//     bob -=1;
//     alert("no good");
// }

// if(sula>5){

// }

// else if(sula<5)

// alert(sula);

//.          тема 4
// var n1 = Number(prompt("Введи число від 1 до 12 щоб дізнатися місяць?"));

// switch(n1){
//     case 1: 
//         alert("січень!");
//         break;
//     case 2: 
//         alert("лютий!");
//         break;
//     case 3: 
//         alert("березень");
//         break;
//     case 4: 
//         alert("березень");
//         break;
//     case 5: 
//         alert("березень");
//         break;
//     case 6: 
//         alert("березень");
//         break;
//     case 7: 
//         alert("березень");
//         break;
//     case 8: 
//         alert("березень");
//         break;
//     case 9: 
//         alert("березень");
//         break;
//     case 10: 
//         alert("березень");
//         break;
//     case 11: 
//         alert("березень");
//         break;
//     case 12: 
//         alert("березень");
//         break;

//     default:
//         alert("error!");
// }

// var bob = true;

// while (bob) {
//     var n1 = Number(prompt("Введи число від 1 до 12 щоб дізнатися місяць?"));

//     switch (n1) {
//         case 1:
//             alert("січень!");
//             break;
//         case 2:
//             alert("лютий!");
//             break;
//         case 3:
//             alert("березень");
//             break;
//         case 4:
//             alert("березень");
//             break;
//         case 5:
//             alert("березень");
//             break;
//         case 6:
//             alert("березень");
//             break;
//         case 7:
//             alert("березень");
//             break;
//         case 8:
//             alert("березень");
//             break;
//         case 9:
//             alert("березень");
//             break;
//         case 10:
//             alert("березень");
//             break;
//         case 11:
//             alert("березень");
//             break;
//         case 12:
//             alert("березень");
//             break;

//         default:
//             alert("error!");
//             bob = false
//     }
// }


//.          тема 5
// for(старт, кінець, крок)
// i++ === +1


// for(let i = 1; i <= 10; i++){
//     console.log(i);
// }

// var game = true;

// while(game){
//     var n1 = prompt("Ти хочеш продовжити гру?");

//     if(n1 === "yes"){
//         alert("гра продовжується");
//     }
//     else{
//         game = false;
//     }
// }

// var i = 2;

// while (i <= 10) {
//     if (i % 2 === 0){
//         console.log(i);
//     }
// }


//.          тема 6
// // Масиви
// var mass = [1, 4, 55, 34, 2, 6];
// //            0         1    
// var bob = ["banana", "apple"];

// var clients = ["Олег", "Сашко", "Назар", "Матвій", "Олег", "Віктор", "Сашко", "Назар", "Матвій", "Олег", "Віктор", "Сашко", "Назар", "Матвій", "Олег", "Віктор", "Сашко", "Назар", "Матвій","Олег", "Віктор", "Сашко", "Назар", "Матвій", "foefkpokjpo"];

// console.log(mass[3]); //виведення елементу масиву

// console.log(clients.length); // довжина масиву

// for(let i=0; i <= clients.length; i++){ // виведення всіх елементів масиву
//     console.log(clients[i]);
// }

// let i = 0;
// while(i <= clients.length){  // виведення всіх елементів масиву
//     i++;
//     console.log(clients[i]);
// }

// //.  і - елемент масиву.    clients - масив
// for(let i of clients){
//     console.log(i);
// }

//.          тема 7
// var clients = ['Oddi', 'Lukas', 'Will', 'Hoper'];
// console.log(clients[1]);
// console.log(clients[3]);

// var clients = ['Odi', 'Lukas', 'Will', 'Hoper', 'Ronaldo'];
// console.log(clients); // виведення всього масиву

// var bob = clients.join(', '); // об'єднання елементів масиву в рядок
// console.log(bob);

// var bob2 = bob.split(', '); // розділення рядка на масив
// console.log(bob2);

// var bob3 = clients.indexOf('Will'); // пошук індексу елемента в масиві
// console.log(bob3);

// var bob4 = clients.includes('Oddi'); // перевірка чи є елемент в масиві
// console.log(bob4);

// console.log(clients);
// clients.push('Bober'); // додавання елемента в кінець масиву
// console.log(clients);

// clients.pop(); // видалення останнього елемента з масиву
// console.log(clients);

// clients.shift(); // видалення першого елемента з масиву
// console.log(clients);

// clients.unshift('Anna'); // додавання елемента в початок масиву
// console.log(clients);

// clients.splice(2, 2); // видалення елемента за індексом (1 - індекс, 1 - кількість елементів для видалення)
// console.log(clients);

// clients.slice(0, 2); // створення нового масиву з частини існуючого (0 - початковий індекс, 2 - кінцевий індекс)
// console.log(clients);


//.          тема 8
// let arr1 = [1, 2, 3];
// let arr2 = [9, 9, 6];

// console.log(arr1);
// console.log(arr2);

// let arr3 = arr1.concat(arr2);
// console.log(arr3); // об'єднання двох масивів


//.          тема 9
// // масив      0         1        2          3        4        5       6          7             8
// var bob = ["Ronaldo", "Messi", "Neymar", "Mbappe", "Salah", "Kane", "Modric", "De Bruyne", "Lewandowski", "Haaland", "Benzema", "Sterling", "Son", "Vardy", "Coutinho", "Griezmann", "Dybala", "Insigne", "Zlatan", "Rashford", "Sancho"];
// console.log(bob); // виведення всього масиву
// console.log(bob[1]);  // виведення елемента за індексом


// var bob1 = [12, 10, 9, 10, 12, 11]; // масив з числами
// console.log(bob1); // виведення всього масиву з числами
// console.log(bob1[3]); // виведення елемента за індексом

// console.log(bob.length); // довжина масиву
// console.log(bob1.length); // довжина масиву з числами


//.          тема 10
// //.    початок,   кінець,     крок i++ +1
// for(let i = 0; i < bob.length; i++){ // виведення всіх елементів масиву
//     console.log("Сьогодні грає: " + bob[i]);
// }
// //.  і - елемент масиву.    bob - масив
// let i = 0;
// while(i < bob1.length){  // виведення всіх елементів масиву з числами
//     console.log("Оцінка: " + bob1[i]);
//     i++;
// }
// function bob(){
//     console.log("hello world");
// }
// bob();

// function bob1(name, age){
//     console.log("Привіт " + name + ", тобі " + age + " років");
// }

// bob1("Олег", 16);
// bob1("Сашко", 18);
// bob1("Назар", 20);

// function sum(a, b){
//     return a + b;
// }

// console.log(sum(5, 10));
// console.log(sum(20, 30));
// console.log(sum(100, 200));

// function sayHello() {
//     console.log("Hello");
// }
// sayHello();


// function sum(a, b) {
//     return a + b;
// }
// sum(9908909, 10897878989);


// function bob(num) {
//     if (num % 2 === 0) {
//         console.log("Positive");
//     }
//     else if (num % 2 !== 0) {
//         console.log("Negative");
//     }
// }
// var num = prompt("Введіть число: ");
// bob(num);

// function printRange(n) {
//     for (let i = 1; i <= n; i++) {
//         console.log(i);
//         var sum;
//         sum += i;
//     }
// }
// var n = Number(prompt("Введіть число: "));
// printRange(n);

// function checkNumber(num) {
//     if (num > 0) {
//         console.log("Positive");
//     }
//     else if (num < 0) {
//         console.log("Negative");
//     }
//     else {
//         console.log("Zero");
//     }
// }

// var num = Number(prompt("Введіть число: "));
// checkNumber(num);

// function bob() { // звичайна функція
//     console.log("hello bob");
// }

// const bob2 = () => console.log("hello bob2"); // стрілочна функція


//.          тема 11

// function suma(a, b) { // звичайна функція
//     return a + b;
// }

// const suma2 = (a, b) => a + b; // стрілочна функція

// function perevirka(number) {
//     if (number > 0) {
//         console.log("positive");
//     }
//     else if (number < 0) {
//         console.log("negative");
//     }
//     else {
//         console.log("zero");
//     }
// }

// const perevirka2 = (number) => {
//     if (number > 0) {
//         console.log("positive");
//     }
//     else if (number < 0) {
//         console.log("negative");
//     }
//     else {
//         console.log("zero");
//     }
// }

// function mass(arr) {
//     for (let i of arr) {
//         console.log(i);
//     }
// }

// const mass2 = (arr) => {
//     for (let i of arr) {
//         console.log(i);
//     }
// }

// var bob = 1;

// if (bob === 1) {
//     bob();
// }
// else if (bob === 2) {
//     console.log(suma(5, 10));
// }

//.          тема 12
// for (let i = 0; i < 5; i++) {
//     perevirka(i - 2);
// }

// while (bob <= 3) {
//     mass([1, 2, 3, 4, 5]);
//     bob++;
// }
// var arr = [10, 20, 30, 40, 50];
// mass(arr);
// function factorial(n) {
//     if (n === 0) {
//         return 1;
//     }
//     else {
//         return n * factorial(n - 1);
//     }
// }   

// const factorial2 = (n) => {
//     if (n === 0) {
//         return 1;
//     }
//     else {
//         return n * factorial2(n - 1);
//     }
// }

// //1
// function yarik (){
//     console.log("hello yarik");
// }

// //2
// function ronaldo (a,b){
//     return a*b;
// }

// //3
// function messi (num){
//     if(num % 2 ===0){
//         console.log("парне");
//     }
//     else{
//         console.log("непарне");
//     }
// }
// const user = {
//     name: "Роналдо",
//     age: 40,

//     sayHello() {
//         console.log("Привіт, мене звати " + this.name + ", мені " + this.age + " років.");
//     },

//     ageUp() {
//         this.age = 43;
//     },

//     sayHello() {
//         console.log("Привіт, мене звати " + this.name + ", мені " + this.age + " років.");
//     }
// };


//.          тема 13

// var probig = 120000;

// Об'єкти

// const Car = {
//     color: "black",
//     motor: 2.2,
//     nomer: "AX0001AA",
//     marka: "BMW",
//     model: "M5 F90",
//     cash: 5000000,
//     probig: probig,
//     kolesa: 4,
//     tuting: "carbon turbina",
//     tonirovka: true,
//     dtp: true,
//     inshe: ["було дтп", "2 власника", "опис салону"]
// }

// delete Car.dtp;

// probig = 120300;


// for(const bob in Car){console.log(Car[bob]);}


// const cocacola = {
//     name: "CocaCola",
//     sostav: ["f13", "sugar", "surop", "water", "gaz", "sol", "inshe"],
//     tup: "gazirovka",
//     vmistL: 2,
//     cashEvro: 2,
//     vik: "6+"
// }

// for(const key in cocacola){
//     console.log(key);
// }

// for(const value in cocacola){
//     console.log(cocacola[value]);
// }





//.          тема 14

// const cocacola = {
//     name: "CocaCola",
//     sostav: ["f13", "sugar", "surop", "water", "gaz", "sol", "inshe"],
//     tup: "gaz",
//     vmistL: 2,
//     cashEvro: 2,
//     vik: "6+"
// }

// for(const key in cocacola){ //1
//     console.log(key);
// }

// const key = Object.keys(cocacola); //2
// const values = Object.values(cocacola);
// const bob = Object.entries(cocacola);
// console.log(bob);



//.          тема 15
// const product = {
//     name: "Coca-Cola",
//     pricedollar: 40,
//     volume: "0.5L"
// };

// for (let key in product) {
//     console.log(key);  // 1+
// }

// for (let key in product) {
//     console.log(product[key]); // 2 +
// }

// const keysArray = Object.keys(product);
// console.log(keysArray.length); // 3 +

// const valuesArray = Object.values(product);
// for(let i=0; i<=3; i++){
//     console.log(valuesArray[i]); // 4 +-
// }

// const entries = Object.entries(product);
// for(let i=0; i<=3; i++){
//     console.log(entries[i]); // 5 +-
// }

// const prices = {
//     cola: 40,
//     fanta: 38,
//     sprite: 39
// };

// const allPrices = Object.values(prices);
// let totalSum = 0;
// for(let i=0; i<=3; i++){
//     totalSum += allPrices[i]; // 6 +-
// }
// console.log("Total:", totalSum);

// const stock = {
//     cola: 10,
//     fanta: 5,
//     sprite: 0
// };

// for (let key in stock) {
//     stock[key] = stock[key] + 1;
// }
// console.log(stock); // 7+


//.          тема 16

// 1) Копія масиву
// Створи копію через spread і додай 4 у копію.
// Переконайся, що оригінал не змінився.

// ... - операція spread

// var arr = [1, 2, 3]; //1 2 3

// var arr2 = [...arr, 4]; // 1 2 3 4 

// var arr3 = [5, ...arr, 4]; // 5 1 2 3 4 


// 2) Об’єднання масивів
// Є два масиви:
// Зроби result = ["a","b","c","d"] через spread.

// var a = ["a", "b"];
// var b = ["c", "d"];

// var result = [...a, ...b, "v", "n"]; // ["a","b","c","d", "v", "n"]

//Об'єкти
// // 1) Копія Об'єкт
// const product = {
//     name: "Coca-Cola",
//     pricedollar: 40,
//     volume: "0.5L"
// };

// const product2 = {
//     ...product,
//     sostav: ["trtdr", "dfdfff"],
//     sale: "1+1=2"
// };


// // 2) Об’єднання Об'єкт
// const a = { x: 1 };
// const b = { y: 2 };

// const c = {...a, ...b, z:4}; // { x: 1, y: 2 }


// const user = {
//   name: 'Mango',
//   age: 20,
//   hobby: 'html',
//   premium: true,
// };

// const { name, age, hobby = 'skydiving', premium = false, mood = 'happy' } = user;

// const bob = Object.keys(user); // отримуємо масив ключів об'єкта user ['name', 'age', 'hobby', 'premium']
// bob.length;

// for (const key of bob) {
//   console.log(key + ': ' + user[key]);
// }






//.          тема 17
// Деструктуризація об'єкта
// const user = {
//   name: 'Ronaldo',
//   age: 20,
//   hobby: 'html',
//   premium: true,
// };

// const name1 = user.name;
// const age2 = user.age;          //  =>    const { name, age, hobby, premium } = user; - деструктуризація об'єкта
// const hobby3 = user.hobby;
// const premium4 = user.premium;


// const {name, age, hobby, premium, mood} = user; // undefined - якщо такого ключа немає в об'єкті, то буде undefined

// const { name: userName, age: userAge, hobby: userHobby, premium: userPremium} = user;  // деструктуризація об'єкта з новими іменами змінних

// const {name3, ...rest} = user; // оператор rest - збирає всі інші ключі в об'єкт rest


// // Деструктуризація масиву
// const mass = [1, 2, 3, 4, 5];

// const aa = mass[0];
// const bb = mass[1];
// const cc = mass[2];          // => const [a, b, c, d, e] = mass; - деструктуризація масиву
// const dd = mass[3];
// const ee = mass[4];

// const [an, bn, cn, dn, en, r = 6] = mass; // деструктуризація масиву

// const [a: a1, b: b1, c: c1, d: d1, e: e1] = mass; // деструктуризація масиву з новими іменами змінних

// const [a3, b4, ...rest2] = mass; // оператор rest - збирає всі інші елементи в масив rest




//.          тема 18
// const numbers = [1, 2, 3, 4, 5];
// let arr = [];

// for (i = 0; i < numbers.length; i++) {
//   console.log(numbers[i]);
//   console.log(numbers[i] * 2);
//   arr.push(numbers[i] * 2);
// }

// console.log(arr);

// // ------------------

// const numbers2 = [1, 2, 3, 4, 5];
// const resultat2 = numbers2.map(bob => bob * 2);
// console.log(resultat2);



//.          тема 19

// const nums = [1, 2, 3, 4,];

// const evennums = [];

// for (let i = 0; i < nums.length; i++) {
//   if (nums[i] % 2 === 0) {
//     evennums.push(nums[i]);
//   }
// }
// console.log(evennums);

// // --------------------

// const nums2 = [1, 2, 3, 4,];
// const evennums2 = nums2.filter(num => num % 2 === 0);
// console.log(evennums2);



// знайти першого користувача, якому більше 25 років

// записати його у змінну user


// const users = [
//   { name: "A", age: 20 },
//   { name: "B", age: 30 }
// ];

// let user = null;

// for (let i = 0; i < users.length; i++) {
//   if (users[i].age > 25) {
//     user = users[i];
//     break;
//   }
// }
// console.log(user);

// // ---------------------

// const users2 = [
//   { name: "A", age: 20 },
//   { name: "B", age: 30 }
// ];

// const user2 = users2.find(user => user.age > 25);
// console.log(user2);






//.          тема 20

// const nums = [1, 2, 3, 4];

// for (i = 0; i < nums.length; i++) {
//   console.log(nums[i]);
// }


// nums.forEach(num => console.log(num)); // forEach - метод масиву, який виконує функцію для кожного елемента масиву


// // const nums2 = [3, 7, 12, 5, 15, 67, 18];

// // let bob = false;

// // for (i = 0; i < nums2.length; i++) {
// //   if (nums2[i] > 10) {
// //     bob = true;
// //     break;
// //   }
// // }

// // const bob2 = nums2.some(num => num > 10); // some - метод масиву, який перевіряє, чи хоча б один елемент масиву задовольняє умову


// // const nums3 = [1, 2, 3, 4];

// // var answer = true;
// // for (i = 0; i < nums3.length; i++) {
// //   if (nums3[i] < 0) {
// //     answer = false;
// //   }
// // }

// // const bob3 = nums3.every(num => num >= 0); // every - метод масиву, який перевіряє, чи всі елементи масиву задовольняють умову









//.          тема 21
// // var total = 0;

// // function add(num) {
// //   total += Number(num);  // не чиста функція, тому що вона змінює зовнішню змінну total
// // }

// // //-------------------

// // function add(a, b) {
// //   return a + b;       // чиста функція, тому що вона не змінює зовнішні змінні, а повертає нове значення
// // }





// // Завдання:
// // Дано масив чисел:
// // const numbers = [1, 2, 3, 4, 5];
// // Потрібно:
// // Пройтися по кожному елементу  масиву. for
// // Помножити кожне число на 2.                     => map
// // Записати результат у новий масив.
// // Вивести новий масив у консоль.




// const numbers = [1, 2, 3, 4, 5];
// const bob = [];

// for (let i = 0; i < numbers.length; i++) {
//   bob.push(numbers[i] * 2);
// }
// console.log(bob); //[2, 4, 6, 8, 10];

// //------------------

// const bob2 = numbers.map(num => num * 2); // map - метод масиву, який створює новий масив з результатами виклику функції для кожного елемента масиву
// console.log(bob2); //[2, 4, 6, 8, 10];




// const nums = [1, 2, 3, 4];
// const evenNumbers = [];

// for (const num of nums) {
//     if (num % 2 === 0) {
//         evenNumbers.push(num);
//     }
// }
// console.log(evenNumbers); //[2, 4]

// // ------------------
// const evenNumbers2 = nums.filter(num => num % 2 === 0); // filter - метод масиву, який створює новий масив з усіма елементами, які проходять перевірку, що реалізована у наданій функції
// console.log(evenNumbers2); //[2, 4]




// const users = [{ name: "A", age: 20 }, { name: "B", age: 30 } , { name: "C", age: 40 }];

// for (let i =0; i < users.length; i++){
//     if(users[i].age > 25){
//       console.log(users[i]);
//       break;
//     }
// }

// // ---------------------

// const user = users.find(user => user.age > 25); // find - метод масиву, який повертає перший елемент масиву, який задовольняє умову, що реалізована у наданій функції
// console.log(user); // { name: "B", age: 30 } - перший користувач, якому більше 25 років

// const user1 = users.some(user => user.age > 25); // some - метод масиву, який перевіряє, чи хоча б один елемент масиву задовольняє умову, що реалізована у наданій функції
// console.log(user1); // true - тому що є користувач, якому більше 25 років

// const user2 = users.every(user => user.age > 25); // every - метод масиву, який перевіряє, чи всі елементи масиву задовольняють умову, що реалізована у наданій функції
// console.log(user2); // false - тому що не всі користувачі мають більше 25 років

//.          тема 22

// Деструктуризація об'єкта
// const user = {
//   name: 'Ronaldo',
//   age: 20,
//   hobby: 'html',
//   premium: true,
// };

// const name1 = user.name;
// const age2 = user.age;          //  =>    const { name, age, hobby, premium } = user; - деструктуризація об'єкта
// const hobby3 = user.hobby;
// const premium4 = user.premium;


// const {name, age, hobby, premium, mood} = user; // undefined - якщо такого ключа немає в об'єкті, то буде undefined

// const { name: userName, age: userAge, hobby: userHobby, premium: userPremium} = user;  // деструктуризація об'єкта з новими іменами змінних

// const {name3, ...rest} = user; // оператор rest - збирає всі інші ключі в об'єкт rest


// Деструктуризація об'єкта
// const user = {
//   name: 'Ronaldo',
//   age: 20,
//   hobby: 'html',
//   premium: true,
// };

// const name1 = user.name;
// const age2 = user.age;          //  =>    const { name, age, hobby, premium } = user; - деструктуризація об'єкта
// const hobby3 = user.hobby;
// const premium4 = user.premium;


// const {name, age, hobby, premium, mood} = user; // undefined - якщо такого ключа немає в об'єкті, то буде undefined

// const { name: userName, age: userAge, hobby: userHobby, premium: userPremium} = user;  // деструктуризація об'єкта з новими іменами змінних

// const {name3, ...rest} = user; // оператор rest - збирає всі інші ключі в об'єкт rest


// // Деструктуризація масиву
// const mass = [1, 2, 3, 4, 5];

// const aa = mass[0];
// const bb = mass[1];
// const cc = mass[2];          // => const [a, b, c, d, e] = mass; - деструктуризація масиву
// const dd = mass[3];
// const ee = mass[4];

// const [an, bn, cn, dn, en, r = 6] = mass; // деструктуризація масиву

// const [a: a1, b: b1, c: c1, d: d1, e: e1] = mass; // деструктуризація масиву з новими іменами змінних

// const [a3, b4, ...rest2] = mass; // оператор rest - збирає всі інші елементи в масив rest


// const products = [
//     { name: "Радар", price: 1300, quantity: 4 },
//     { name: "Сканер", price: 2700, quantity: 3 },
//     { name: "Дроїд", price: 400, quantity: 7 },
//     { name: "Захоплення", price: 1200, quantity: 2 },
// ];


// const getAllPropValues = function (arr, prop) {
//     const result = [];
//     for (let i = 0; i <= arr.length; i++) {
//         if (prop == arr[i]) {
//             result.push(arr[i].name);
//         }
//     }
// }

// getAllPropValues(products, 'name');





// const numbers = [1, 2, 3, 4];
// let bob = 0
// for (let i = 0; i < 4; i++) {
//   bob += numbers[i];
// }
// console.log(bob); // 10

// // ------------------

// const bob2 = numbers.reduce((sum, num) => sum + num, 0); // reduce - метод масиву, який виконує функцію для кожного елемента масиву (зліва направо), зберігаючи при цьому проміжний результат, який передається як аргумент наступного виклику функції
// console.log(bob2); // 10



// const arr = [10, 20, 30, 40];
// let bib = 0;
// for (let i = 0; i < arr.length; i++) {
//   bib++;
// }
// console.log(bib); // 4

// // ------------------

// const bib2 = arr.reduce(bib3 => bib3+1, 0); // reduce - метод масиву, який виконує функцію для кожного елемента масиву (зліва направо), зберігаючи при цьому проміжний результат, який передається як аргумент наступного виклику функції
// console.log(bib2); // 4



// const numbers = [5, 10, 15];
// let dota2 = 0;
// for(let i=0; i<numbers.length; i++){
// if(numbers[i]>7){
// dota2+=numbers[i];
// }
// }
// console.log(dota2);


// const chicenhub = numbers.reduce((num, viktorhub)=>{
//     if(num>7){
//         return viktorhub+num;
//     }
//     return viktorhub;
// },0 
// )
// console.log(chicenhub);








// //           0  1. 2  3. 4
// const mass = [5, 2, 6, 1, 4];

// // [1, 2, 4, 5, 6]

// for (let i = 0; i < mass.length; i++) {
//     for (let j = 0; j < mass.length - 1; j++) {
//         if (mass[j] > mass[j + 1]) {
//             // bob = 5
//             let bob = mass[j];
//             mass[j] = mass[j + 1];
//             mass[j + 1] = bob;
//         }
//     }
// }
// console.log(mass);



// const mass2 = ['a', 'n', 't', 'm', 'e', 'w'];

// mass2.sort();

// const mass3 = ["apple", "bob", "nin"];

// mass3.sort();



// const mass4 = [1, 6, 7, 3, 5, 9];

// mass4.sort((a , b) => a - b);  // 1, 3, 5, 6, 7, 9
8
// mass4.sort((a , b) => b - a);  // 9, 7, 6, 5, 3, 1


// const bob = [
//     { name: "cocacola", price: 800 },
//     { name: "Pepsi", price: 900 },
//     { name: "fanta", price: 1200 }
// ];

// bob.sort((a , b) => a.price - b.price);
// bob.sort((a , b) => b.price - a.price);

// bob.sort((a , b) => a.name.localeCompare(b.name));



// const numbers1 = [3, 5, 1, 8];

// for (let i = 0; i < numbers1.length; i++) {
//   for (let j = 0; j < numbers1.length - 1; j++) {
//     if (numbers1[j] > numbers1[j + 1]) {
//       let temp = numbers1[j];
//       numbers1[j] = numbers1[j + 1];
//       numbers1[j + 1] = temp;
//     }
//   }
// }
// console.log(numbers1); // 1 3 5 8



// numbers1.sort((a, b) => a - b); // 1 3 5 8 sort - метод масиву, який сортує елементи масиву за допомогою функції порівняння, яка визначає порядок сортування. Якщо функція порівняння повертає від'ємне число, то перший аргумент буде розміщений перед другим. Якщо функція порівняння повертає додатне число, то другий аргумент буде розміщений перед першим. Якщо функція порівняння повертає 0, то порядок не змінюється.

// //------------------

// const numbers2 = [8, 5, 3, 1];

// for (let i = 0; i < numbers2.length; i++) {
//   for (let j = 0; j < numbers2.length - 1; j++) {
//     if (numbers2[j] < numbers2[j + 1]) {
//       let temp = numbers2[j];
//       numbers2[j] = numbers2[j + 1];
//       numbers2[j + 1] = temp;
//     }
//   }
// }

// console.log(numbers2); // 8 5 3 1

// numbers2.sort((a, b) => b - a); // 8 5 3 1 sort - метод масиву, який сортує елементи масиву за допомогою функції порівняння, яка визначає порядок сортування. Якщо функція порівняння повертає від'ємне число, то перший аргумент буде розміщений перед другим. Якщо функція порівняння повертає додатне число, то другий аргумент буде розміщений перед першим. Якщо функція порівняння повертає 0, то порядок не змінюється.