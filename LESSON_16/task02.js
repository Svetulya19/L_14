console.log("==============Arrays==================");

let arr = [1,2,3,4,5];
console.log(arr[0]);
console.log(arr);
arr = ["a", "b", "c", "d", 1, 2, 3];
console.log(arr[0]);
console.log(arr);

const fruits = ["apple", "banana", "orange"];
console.log(fruits[0]);
console.log(fruits);
fruits[1] = "grape";
console.log(fruits);
//fruits = ["kiwi", "mango", "pear"];// impossible, ERROR
//console.log(fruits);

//добавление данных в конец массива
fruits.push("kiwi");
console.log(fruits);
//добавление данных в начало массива
fruits.unshift("mango");
console.log(fruits);
//удаление последнего элемента массива
fruits.pop();
console.log(fruits);
//удаление первого элемента массива
fruits.shift();
console.log(fruits);
const myFruits =["tomato", "cucumber"];
//fruits.push(myFruits);
//console.log(fruits);
console.log(fruits.push(myFruits));
console.log(fruits);
console.log("===========================");
console.log(fruits.pop());// возвращает уже удаленный элемент
console.log(fruits);
console.log("===========================");
console.log(fruits.shift());// возвращает уже удаленный элемент
console.log(fruits);
console.log("===========================");
//CRUD - Create, Read, Update, Delete
console.log(fruits.splice(1, 2, "tomato", "cucmber", "carrot"));
console.log(fruits);
// (1)start index, (2)how many elements to remove, ("tomato", "cucmber", "carrot")new elements to add
console.log(fruits.length);













