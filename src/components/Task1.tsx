import { useEffect } from "react";

// 1. Примитивы

// Создайте функцию `sumNumbers`, которая принимает два числа и возвращает их сумму.
function sumNumbers(a: number, b: number): number {
  return a + b;
}

// Создайте функцию `concatStrings`, которая принимает две строки и возвращает их конкатенацию.
function concatStrings(a: string, b: string): string {
  return a + b;
}

// Напишите функцию `isEven`, которая принимает число и возвращает `true`, если число чётное, и `false`, если нечётное.
function isEven(number: number): boolean {
  return number % 2 === 0;
}

// Создайте переменную с union-типом `number | string` и напишите функцию, которая определяет тип значения и выводит его в консоль.
function setType(someValue: number | string): string {
  if (typeof someValue === "number") {
    return `${someValue} - is a number`;
  } else {
    return `${someValue} - is a string`;
  }
}

export const Task1: React.FC = () => {
  useEffect(() => {
    console.log("Task 1");

    console.log(sumNumbers(2, 9));
    console.log(sumNumbers(87, 23));

    console.log(concatStrings("hello", "world"));
    console.log(concatStrings("Some", "Text"));

    console.log(isEven(32));
    console.log(isEven(3));

    console.log(setType(5));
    console.log(setType("Hello"));
  }, []);

  return (
    <>
      <h1>Task 1</h1>
    </>
  );
};
