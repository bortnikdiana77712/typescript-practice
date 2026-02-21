import { useEffect } from "react";

// 4. Функции

// Напишите функцию `multiply`, которая принимает два числа и возвращает их произведение. Укажите типы параметров и возвращаемого значения.
function multiply(a: number, b: number): number {
  return a * b;
}

// Создайте функцию `greet` с опциональным параметром `name?: string`. Если имя не передано, возвращать «Привет, гость!», иначе «Привет, {name}!».
function greet(name?: string): string {
  if (name) {
    return `Привет, ${name}!`;
  } else {
    return "Привет, гость!";
  }
}

// Напишите функцию `calculate`, которая принимает два числа и строку-оператор (`'+' | '-' | '*' | '/'`) и возвращает результат операции.
function calculate(
  a: number,
  b: number,
  operator: "+" | "-" | "*" | "/",
): string {
  switch (operator) {
    case "+":
      return (a + b).toString();
    case "-":
      return (a - b).toString();
    case "*":
      return (a * b).toString();
    case "/":
      return (a / b).toString();
    default:
      return "Invalid operator";
  }
}

// Создайте тип для функции-колбэка `(value: number) => void` и используйте его в функции `forEachNumber`.
type Callback = (value: number) => void;

function forEachNumber(numbers: number[], callback: Callback): void {
  for (let i = 0; i < numbers.length; i++) {
    callback(numbers[i]);
  }
}

export const Task4: React.FC = () => {
  useEffect(() => {
    console.log("Task 4");

    console.log(multiply(5, 7));

    console.log(greet());
    console.log(greet("John"));

    console.log(calculate(9, 2, "+"));
    console.log(calculate(9, 2, "/"));

    console.log(forEachNumber([1, 2, 3, 4, 5], (value) => console.log(value)));
  }, []);

  return (
    <>
      <h1>Task 4</h1>
    </>
  );
};
