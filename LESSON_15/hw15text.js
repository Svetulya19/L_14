//# Попытайтесь не запуская код, определить результат каждого действия.Кратко, но понятно обьясните ответ письменно. Проверьте ваш вывод запустив код.

console.log(false == 0); //true???
console.log(false === 0);// false - not all boolean

console.log("" == 0);// true
console.log("" === 0);// false - not all string

console.log(null == undefined);// true
console.log(null === undefined);// false

console.log("55" == 55);// true
console.log("55" === 55);//false

console.log("true" == true);// false???
console.log("true" === true);// false???

console.log((0.2 + 0.1 - 0.3) == true);// false
console.log((0.2 + 0.1 - 0.3) === true);// false

console.log((0.2 + 0.1 - 0.3) == false);// false???
console.log((0.2 + 0.1 - 0.3) === false);//false???


//#  Adv *** ДОПОЛНИТЕЛЬНО Можно спрашивать ИИ,но важно понять почему такой ответ и внятно и кратко обьяснить 

console.log({} == {}); //false???
console.log({} === {}); // false???

console.log({} == "[object Object]");//true???
console.log({} === "[object Object]");//false???

console.log({} == true);// false???
console.log({} == false);//false???

console.log({} == 0);// false???
console.log({} == NaN);// false???

console.log("A"+(+{})+"A"+"S");
