/*let age = 70

if (age < 12) {
    console.log("Дитина")
} else if (age >= 12 && age <= 17) {
    console.log("Підліток")
} else if (age >=18 && age <=64) {
    console.log("Дорослий")
} else
    console.log("Пенсіонер");*/






/*let score = 90

switch(true) {
    case (score >= 90):
        console.log("A");
        break;
    case (score >= 70):
        console.log("B");
        break
    case (score >=50):
        console.log("C");
        break
    case (score >=0):
        console.log("F");
        break
};*/






/*let month = 4;

switch(month) {
    case 12:
    case 1:
    case 2:
        console.log("Зима");
        break;
    case 3:
    case 4:
    case 5:
        console.log("Весна");
        break;
    case 6:
    case 7:
    case 8:
        console.log("Літо");
        break    ;
    case 9:
    case 10:
    case 11:
        console.log("Осінь");
        break;
    
    default:
        console.log("Невірний місяць");
}*/






/*for (let i = 1; i <= 30; i++) {
  if (i % 3 === 0 && i % 5 === 0) {
    console.log("FizzBuzz");
  } else if (i % 3 === 0) {
    console.log("Fizz");
  } else if (i % 5 === 0) {
    console.log("Buzz");
  } else {
    console.log(i);
  }
}*/






/*let n = 91;
let i = 2;

while (i <= n) {
  if (n % i === 0) {
    console.log("Найменший дільник: " + i);
    break;
  }
  i++;
}*/






/*for (let i = 1; i <= 100; i++) {
  if (String(i).includes('3') || String(i).includes('7')) {
    continue;
  }
  console.log(i);
}*/






/*function greet(name = 'Гість', greeting = 'Привіт') {
  return `${greeting}, ${name}!`
}

console.log(greet('Аня', 'Вітаю тебе'));*/






/*let operation = "divide";
let calculate;

switch (operation) {
  case "add":
    calculate = function (a, b) {
      return a + b;
    };
    break;
    case "subtract":
    calculate = function (a, b) {
      return a - b;
    };
    break;
    case "multiply":
    calculate = function (a, b) {
      return a * b;
    };
    break;
    case "divide":
    calculate = function (a, b) {
        if (b === 0) {
            return "Помилка";}
        return a / b;
    };
    break;
}

console.log(calculate(3, 0)); // "Помилка"*/






/*function repeatAction(n, callback) {
  for (let i = 1; i <= n; i++) {
    callback(i);
  }
}

repeatAction(5, function(i){
    console.log("Крок " + i + " з 5");
});*/






/*function generatePassword(length = 8) {
  let chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
  let password = "";

  for (let i = 0; i < length; i++) {
    let randomIndex = Math.floor(Math.random() * chars.length);
    password += chars[randomIndex];
  }
  return password;
}

console.log(generatePassword());*/




