const astronaut = {
  name: "John",
  age: 34,
  isCommander: true,
  planet: "moon",
  missiionDuration: 30,
};
console.log(astronaut.age + 10);
console.log(astronaut.missiionDuration + 30);
console.log(astronaut.name, astronaut.planet, astronaut.isCommander);

astronaut.missiionDuration = 45;
astronaut.isCommander = false;
console.log(astronaut.missiionDuration, astronaut.isCommander);
